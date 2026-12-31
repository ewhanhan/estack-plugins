import path from "node:path";
import { pathToFileURL } from "node:url";
import { parseArgs } from "node:util";

import * as z from "zod/mini";

import { countSchema, requestSuggestions } from "../src/suggestions.ts";
import { compare, OUTCOMES } from "./compare.ts";
import { requestSuggestions as requestControl } from "./control.ts";
import { conversations } from "./conversations.ts";
import { judge, matchNext } from "./judge.ts";
import type { Rating } from "./judge.ts";
import { play } from "./play.ts";
import type { Turn } from "./play.ts";
import { readReplies } from "./replies.ts";
import { saveResults } from "./results.ts";
import type { LeftOut, Position, TurnResult } from "./results.ts";

const JUDGES = ["opus", "sonnet"];
const SESSIONS_AT_ONCE = 9;

type QuoteFields = {
  [
    Field in keyof Rating as Rating[Field] extends readonly string[]
      ? Field
      : never
  ]: { readonly field: Field; readonly label: string };
};

const PROBLEMS = Object.values({
  wrong: { field: "wrong", label: "Wrong or already done" },
  extra: { field: "extra", label: "Not asked for" },
  unclear: { field: "unclear", label: "Unclear" },
} satisfies QuoteFields);

const { values: options } = parseArgs({
  options: {
    against: { type: "string" },
    count: { default: "3", type: "string" },
    runs: { default: "1", type: "string" },
  },
});

const count = countSchema.parse(options.count);

const functionSchema = z.function();

const versionSchema = z.object({
  requestSuggestions: z.custom<typeof requestSuggestions>(
    (value) => functionSchema.safeParse(value).success,
    "The file has to export this function"
  ),
});

const loadRequest = async (file: string) => {
  const { href } = pathToFileURL(path.resolve(file));
  const version = versionSchema.parse(await import(href));

  return version.requestSuggestions(count);
};

const versions = [{ name: "now", request: requestSuggestions(count) }];

if (options.against !== undefined) {
  versions.push({
    name: "against",
    request: await loadRequest(options.against),
  });
}

versions.push({ name: "control", request: requestControl(count) });

const leftOut: LeftOut[] = [];
const turns: TurnResult[] = [];

const rate = async (
  { isClosing, next, replies, talk }: Turn,
  position: Position
) => {
  const { failures, sets } = readReplies(replies, count);
  const shown = sets.map((set) => set ?? []);
  const judges = isClosing || failures.length > 0 ? [] : JUDGES;

  const verdicts = await Promise.allSettled(
    judges.map(async (model, seat) => {
      const isReversed = (position.message + position.repeat + seat) % 2 === 1;

      const ratings = await judge(talk, shown, { isReversed, model });

      const matches =
        next === null
          ? null
          : await matchNext({ next, talk }, shown, { isReversed, model });

      return { judge: model, isReversed, matches, ratings };
    })
  );

  const reasons = [
    ...failures.map(
      ({ reason, version }) => `${versions[version]?.name}: ${reason}`
    ),
    ...verdicts.flatMap((verdict, seat) =>
      verdict.status === "rejected"
        ? [`judge ${JUDGES[seat]}: ${String(verdict.reason)}`]
        : []
    ),
  ];

  if (reasons.length > 0) {
    leftOut.push({ ...position, reason: reasons.join(", ") });
  }

  return {
    ...position,
    answers: replies.map((reply, version) => ({
      reply,
      suggestions: sets[version] ?? null,
    })),
    isClosing,
    isLeftOut: reasons.length > 0,
    next,
    talk,
    verdicts: verdicts.flatMap((verdict) =>
      verdict.status === "fulfilled" ? [verdict.value] : []
    ),
  };
};

const nameOf = ({ conversation, message, repeat }: LeftOut | Position) => {
  const name = `${conversation}, repeat ${repeat}`;

  return message === null ? name : `${name}, message ${message}`;
};

const resultsOf = (version: number) =>
  turns
    .filter(({ isLeftOut }) => !isLeftOut)
    .flatMap(({ answers, isClosing, verdicts, ...position }) =>
      answers.slice(version, version + 1).map(({ reply, suggestions }) => ({
        matches: verdicts.flatMap(({ matches }) => matches?.[version] ?? []),
        ms: reply.ms,
        name: nameOf(position),
        ratings: verdicts.flatMap(({ ratings }) => ratings[version] ?? []),
        isClosing,
        suggestions,
      }))
    );

type Result = ReturnType<typeof resultsOf>[number];

const middle = (numbers: readonly number[]) =>
  numbers.toSorted((a, b) => a - b)[Math.floor(numbers.length / 2)] ?? 0;

const isAgreed = ({ ratings }: Result, field: keyof QuoteFields) =>
  ratings.every((rating) => rating[field].length > 0);

const summarize = (results: readonly Result[]) => {
  const open = results.filter(({ isClosing }) => !isClosing);
  const closing = results.filter(({ isClosing }) => isClosing);
  const followed = open.filter(({ matches }) => matches.length > 0);

  const countOf = (
    group: readonly Result[],
    matches: (result: Result) => boolean
  ) => `${group.filter(matches).length} of ${group.length}`;

  const lengths = open.flatMap(({ suggestions }) =>
    (suggestions ?? []).map(({ prompt }) => prompt.length)
  );

  return {
    "Readable reply": countOf(results, ({ suggestions }) => !!suggestions),
    "Something to pick": countOf(open, ({ suggestions }) => !!suggestions?.[0]),
    "Nothing after a goodbye": countOf(
      closing,
      ({ suggestions }) => suggestions?.length === 0
    ),
    "Right first step": countOf(open, ({ ratings }) =>
      ratings.every(({ isFirstStepRight }) => isFirstStepRight)
    ),
    "Offers what they sent next": countOf(followed, ({ matches }) =>
      matches.every(Boolean)
    ),
    ...Object.fromEntries(
      PROBLEMS.map(({ field, label }) => [
        label,
        countOf(open, (result) => isAgreed(result, field)),
      ])
    ),
    "Characters in a prompt": String(middle(lengths)),
    "Seconds to wait": (middle(results.map(({ ms }) => ms)) / 1000).toFixed(1),
  };
};

const queue = Array.from({ length: Number(options.runs) }, (_, run) =>
  Object.entries(conversations).map(([name, conversation]) => ({
    conversation,
    name,
    repeat: run + 1,
  }))
)
  .flat()
  .values();

const playNext = async (): Promise<void> => {
  const { value } = queue.next();

  if (value === undefined) {
    return;
  }

  const { conversation, name, repeat } = value;

  try {
    const played = await play(
      conversation,
      versions.map(({ request }) => request)
    );

    const rated = await Promise.all(
      played.map(
        async (turn, index) =>
          await rate(turn, { conversation: name, message: index + 1, repeat })
      )
    );

    turns.push(...rated);
    console.log(`Played "${name}".`);
  } catch (error) {
    const reason = error instanceof Error ? error.message : String(error);
    leftOut.push({ conversation: name, message: null, reason, repeat });
    console.error(`Couldn't play "${name}".`);
  }

  await playNext();
};

await Promise.all(Array.from({ length: SESSIONS_AT_ONCE }, playNext));

const file = await saveResults({
  count,
  leftOut,
  turns,
  versions: versions.map(({ name, request }) => ({
    name,
    prompt: request.prompt,
  })),
});

const summaries = versions.map(({ name }, version) => ({
  name,
  results: resultsOf(version),
}));

for (const { name, results } of summaries) {
  for (const result of results) {
    console.log(`\n${name}: ${result.name}`);

    for (const suggestion of result.suggestions ?? []) {
      console.log(`  [${suggestion.name}] ${suggestion.prompt}`);
    }

    for (const { field } of PROBLEMS) {
      for (const [seat, rating] of result.ratings.entries()) {
        for (const quote of rating[field]) {
          console.log(`  ${field}, says ${JUDGES[seat]}: ${quote}`);
        }
      }
    }
  }
}

for (const { name, results } of summaries) {
  console.log(`\n${name} (setting: ${count})`);
  console.table(summarize(results));
}

const [now, ...others] = summaries;

for (const { name, results } of others) {
  const outcomes = results.flatMap(({ isClosing, ratings }, turn) =>
    isClosing ? [] : [compare(now?.results[turn]?.ratings ?? [], ratings)]
  );

  const tally = OUTCOMES.map(
    (outcome) =>
      `${outcome} ${outcomes.filter((other) => other === outcome).length}`
  );

  console.log(
    `\nnow vs ${name}, on ${outcomes.length} open turns: ${tally.join(", ")}`
  );
}

if (leftOut.length > 0) {
  console.error("\nLeft out for every version:");

  for (const item of leftOut) {
    console.error(`  ${nameOf(item)} (${item.reason})`);
  }

  process.exitCode = 1;
}

console.log(`\nSaved in ${file}`);
