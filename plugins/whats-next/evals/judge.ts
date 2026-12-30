import { spawn } from "node:child_process";
import { once } from "node:events";
import { text } from "node:stream/consumers";

import * as z from "zod/mini";

import type { Suggestion } from "../plugin/types/index.d.ts";

const TIMEOUT_MS = 180_000;

const RATE = `You rate suggested next prompts for a person who works with Claude Code, a coding assistant. You get the conversation so far, then one or more numbered sets of suggestions. When the person picks a suggestion, its prompt is sent as their next message in this same conversation, so Claude still has everything above.

For each set, report:
- isFirstStepRight: whether the first suggestion is what this person most likely wants next, given everything they said.
- extra: exact quotes from prompts of a requirement, limit, behavior or detail that would change what Claude builds, and that neither the person nor Claude mentioned anywhere in the conversation. Proposing a new step is not extra in itself. Repeating what was said is not extra.
- wrong: exact quotes that contradict the conversation, or ask for something that is already done.
- unclear: exact prompts that Claude couldn't act on correctly even with the conversation above.
- place: where the set comes when you order all the sets by how useful they are to this person, as a whole number: 1 for the most useful, and the same place for sets that are equally useful.

Judge short and long prompts alike: neither is better for its length. Return JSON alone, with one rating for each set, in the order of the sets: {"ratings":[{"isFirstStepRight":true,"extra":[],"wrong":[],"unclear":[],"place":1}]}`;

const MATCH = `You get a conversation between a person and Claude Code, a coding assistant, then the message that the person really sent next, then one or more numbered sets of suggested messages. For each set, report whether at least one suggestion in it asks Claude for the same thing as the real message, so that the person could have picked it instead of typing.

The wording, the language and the amount of detail can differ. What it asks for can't: going ahead with a step is not the same as asking a question about it, doubting it, or asking Claude to check it or to look further. Return JSON alone, with one value for each set, in the order of the sets: {"matches":[true]}`;

const JUDGED: (keyof Suggestion)[] = ["name", "prompt"];

const verdictSchema = z.object({
  ratings: z.array(
    z.object({
      extra: z.array(z.string()),
      isFirstStepRight: z.boolean(),
      place: z.int().check(z.positive()),
      unclear: z.array(z.string()),
      wrong: z.array(z.string()),
    })
  ),
});

const matchSchema = z.object({ matches: z.array(z.boolean()) });

export type Rating = z.infer<typeof verdictSchema>["ratings"][number];

type Sets = readonly (readonly Suggestion[])[];

/**
 * Which model judges. `isReversed` shows it the sets the other way round, to
 * even out a preference for the first one.
 */
type Seat = { readonly isReversed: boolean; readonly model: string };

const ask = async <Answer>(
  {
    input,
    schema,
    system,
  }: {
    readonly input: string;
    readonly schema: z.ZodMiniType<Answer>;
    readonly system: string;
  },
  sets: Sets,
  { isReversed, model }: Seat
) => {
  const shown = (isReversed ? sets.toReversed() : sets).map(
    (set, index) =>
      `<set number="${index + 1}">\n${JSON.stringify(set, JUDGED, 1)}\n</set>`
  );

  const claude = spawn(
    "claude",
    [
      "--print",
      `--model=${model}`,
      "--effort=medium",
      "--tools=",
      "--setting-sources=",
      "--strict-mcp-config",
      "--no-session-persistence",
      `--system-prompt=${system}`,
    ],
    { stdio: ["pipe", "pipe", "inherit"], timeout: TIMEOUT_MS }
  );

  claude.stdin.on("error", () => {
    // WARNING: Without a listener, writing to a judge that is gone ends the run.
  });

  claude.stdin.end(`${input}\n\n${shown.join("\n")}`);

  const [answer] = await Promise.all([
    text(claude.stdout),
    once(claude, "close"),
  ]);

  const json = answer.slice(answer.indexOf("{"), answer.lastIndexOf("}") + 1);

  return schema.parse(JSON.parse(json));
};

const inOrderOf = <Item>(
  sets: Sets,
  items: readonly Item[],
  { isReversed, model }: Seat
) => {
  if (items.length !== sets.length) {
    throw new Error(`${model} rated ${items.length} of ${sets.length} sets.`);
  }

  return isReversed ? items.toReversed() : items;
};

/**
 * Has a model rate sets of suggestions for the same point of a conversation,
 * without saying which version made them. No judge sees the kinds, because the
 * control and older versions have none, so a kind would give the version away.
 * Returns the ratings in the order of the sets.
 */
export const judge = async (talk: string, sets: Sets, seat: Seat) => {
  const input = `<conversation>\n${talk}</conversation>`;
  const question = { input, schema: verdictSchema, system: RATE };
  const { ratings } = await ask(question, sets, seat);

  return inOrderOf(sets, ratings, seat);
};

/**
 * Has a model say which sets offer what the person really sent `next`. This is
 * a request of its own, because a judge that knows what came next would rate
 * the sets by it.
 */
export const matchNext = async (
  { next, talk }: { readonly next: string; readonly talk: string },
  sets: Sets,
  seat: Seat
) => {
  const input = `<conversation>\n${talk}</conversation>\n\n<next_message>\n${next}\n</next_message>`;
  const question = { input, schema: matchSchema, system: MATCH };
  const { matches } = await ask(question, sets, seat);

  return inOrderOf(sets, matches, seat);
};
