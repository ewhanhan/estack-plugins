import { read } from "claude-code";
import type { Register } from "claude-code";

import { getsCard } from "./card-rules.ts";
import { Card, Command, Note } from "./code-card.tsx";
import { CopyButton } from "./copy-button.tsx";
import { clearCopied, copiedButton, copy } from "./copy.ts";
import { isHighlighted } from "./languages.ts";
import { readSettings } from "./settings.ts";
import { splitCommands } from "./split-commands.ts";
import type { Line } from "./split-commands.ts";

type Action = {
  readonly id: string;
  readonly label: string;
  readonly text: string;
};

/**
 * Draws the code blocks of a reply as cards with a copy button. A shell block
 * with several commands also gets a button for each of them.
 *
 * Another mod may draw a block as something else, such as a diagram in place of its
 * source. That drawing stays as it is. One of the type `engine` is Claude Code's own.
 * It goes into the card, so that the code keeps its colors. Where it would start with the
 * name of the language, which the card has in its edge, the code is drawn as plain text.
 *
 * Claude Code asks for a block when it opens, and again when it closes. Until it
 * closes there is no code to copy.
 *
 * When Claude Code loads the mod again, the timer that takes "copied" away stops,
 * but the state stays. So the start of a session clears it.
 */
export const register: Register = (on, options) => {
  const { enabled: isEnabled, showLabels, useNerdFont } = readSettings(options);

  if (!isEnabled) {
    return;
  }

  on("session.start", async ($, e, next) => {
    await clearCopied($);

    return await next(e);
  });

  const closedBlock = {
    component: "CodeBlock",
    props: { isClosed: true },
  } as const;

  on("ui.render", closedBlock, async ($, e, next) => {
    if (!getsCard(e.props, e.viewport)) {
      return await next(e);
    }

    const drawn = await next(e);

    if (drawn.type !== "engine") {
      return drawn;
    }

    const { language, source } = e.props;
    const elements = $.ui.resolve(e);
    const copied = await read($, copiedButton);
    const lines = splitCommands(language, source);

    const drawAction = ({ id, label, text }: Action) => {
      const button = `${e.requestId}:${id}`;

      return (
        <CopyButton
          elements={elements}
          id={id}
          isCopied={copied === button}
          label={label}
          onPress={async ({ surface }) => {
            await copy($, button, { surface, text });
          }}
          showLabels={showLabels}
          useNerdFont={useNerdFont}
        />
      );
    };

    const drawLine = async ({ kind, text }: Line, index: number) =>
      kind === "note" ? (
        <Note elements={elements} text={text} />
      ) : (
        <Command
          action={drawAction({ id: `copy-${index}`, label: "copy", text })}
          elements={elements}
          id={`command-${index}`}
        >
          {await next({ ...e, props: { ...e.props, source: text } })}
        </Command>
      );

    const drawBlock = async () =>
      language === "" || isHighlighted(language)
        ? drawn
        : await next({ ...e, props: { ...e.props, language: "text" } });

    return (
      <Card
        action={drawAction({
          id: "copy",
          label: lines === null ? "copy" : "copy all",
          text: source,
        })}
        elements={elements}
        language={language}
      >
        {lines === null
          ? await drawBlock()
          : await Promise.all(lines.map(drawLine))}
      </Card>
    );
  });
};
