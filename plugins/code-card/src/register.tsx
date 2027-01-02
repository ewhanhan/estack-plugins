import { memberOf, read } from "claude-code";
import type { Register } from "claude-code";

import { getsCard } from "./card-rules.ts";
import { Card, Command, Note, Source } from "./code-card.tsx";
import { CopiedMark, CopyButton } from "./copy-button.tsx";
import { copiedButton, copy } from "./copy.ts";
import { findName, isHighlighted } from "./languages.ts";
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
 *
 * The card has such a drawing in it, so that the code keeps its colors. But Claude Code
 * starts it with a line for the language when it has no colors for that, when more comes
 * after the language, as in `ts title="a.ts"`, and when a person turned colors off. The
 * card has the language in its edge already. A changed `language` takes the place of the
 * whole opening line, and the space changes it without another effect. In the other two
 * cases, the code is drawn with `Code`, which has no such line.
 *
 * Claude Code asks for a block when it opens, and again when it closes. Until it
 * closes there is no code to copy.
 */
export const register: Register = (on, options) => {
  const { enabled: isEnabled, showLabels, useNerdFont } = readSettings(options);

  if (!isEnabled) {
    return;
  }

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
    const copied = await read($, memberOf(copiedButton, e));
    const lines = splitCommands(language, source);
    const name = findName(language);

    const isOwn =
      language === "" ||
      (isHighlighted(name) &&
        (await $.settings.read({ key: "syntaxHighlightingDisabled" })) !==
          true);

    const drawCode = async (text: string) =>
      isOwn ? (
        await next({
          ...e,
          props: { ...e.props, language: `${name} `, source: text },
        })
      ) : (
        <Source elements={elements} language={name} source={text} />
      );

    const drawAction = ({ id, label, text }: Action) =>
      copied === id ? (
        <CopiedMark elements={elements} showLabels={showLabels} />
      ) : (
        <CopyButton
          elements={elements}
          id={id}
          label={label}
          onPress={async ({ surface }) => {
            await copy($, { id, block: e.requestId }, { surface, text });
          }}
          showLabels={showLabels}
          useNerdFont={useNerdFont}
        />
      );

    const drawLine = async ({ kind, text }: Line, index: number) =>
      kind === "note" ? (
        <Note elements={elements} text={text} />
      ) : (
        <Command
          action={drawAction({ id: `copy-${index}`, label: "copy", text })}
          elements={elements}
          id={`command-${index}`}
        >
          {await drawCode(text)}
        </Command>
      );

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
          ? await drawCode(source)
          : await Promise.all(lines.map(drawLine))}
      </Card>
    );
  });
};
