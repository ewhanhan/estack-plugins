import { memberOf, read } from "claude-code";
import type { EngineInterface, Register, RenderViewport } from "claude-code";

import { copiedButton, copy } from "./copy.ts";
import {
  Card,
  CARD_COLUMNS,
  CARD_ROWS,
  CopiedMark,
  CopyButton,
  FREE_COLUMNS,
  PictureDiagram,
  TextDiagram,
  WithTest,
} from "./diagram-card.tsx";
import type { WithElements } from "./diagram-card.tsx";
import { findListDiagrams, splitMessage } from "./fences.ts";
import type { Room } from "./picture-size.ts";
import { runPictureTests } from "./picture-support.ts";
import { drawPictures } from "./pictures.ts";
import { readSettings } from "./settings.ts";
import { readColorMode, setColorMode } from "./terminal.ts";
import { viewDiagram } from "./view.ts";
import type { Diagram, View } from "./view.ts";

type Place = {
  readonly elements: WithElements["elements"];
  readonly index: number;
  readonly requestId: string;
  readonly viewport: RenderViewport | undefined;
};

const REPLY_INDENT = 2;

const PROMPT_ROWS = 8;
const FEWEST_ROWS = 10;
const USUAL_VIEWPORT = { columns: 80, rows: 40 };

const hasCard = (viewport: RenderViewport | undefined) =>
  viewport?.isFullscreen !== false;

const findRoom = (viewport: RenderViewport | undefined, indent: number) => {
  const { columns, rows } = viewport ?? USUAL_VIEWPORT;
  const isCard = hasCard(viewport);
  const used = REPLY_INDENT + indent + FREE_COLUMNS;

  return {
    columns: Math.max(1, columns - used - (isCard ? CARD_COLUMNS : 0)),
    rows: Math.max(FEWEST_ROWS, rows - PROMPT_ROWS - (isCard ? CARD_ROWS : 0)),
  } satisfies Room;
};

const keepFirstTest = (views: readonly View[]) => {
  const first = views.findIndex((view) => view.kind === "text" && view.isTest);

  return views.map((view, index) =>
    view.kind === "text"
      ? ({ ...view, isTest: index === first } satisfies View)
      : view
  );
};

const drawDiagram = async (
  $: EngineInterface,
  { source, view }: { readonly source: string; readonly view: Diagram },
  { elements, index, requestId, viewport }: Place
) => {
  const drawing =
    view.kind === "text" ? (
      <TextDiagram
        elements={elements}
        isTest={view.isTest}
        mode={view.mode}
        rows={view.rows}
      />
    ) : (
      <PictureDiagram
        alt={view.alt}
        elements={elements}
        picture={view.picture}
      />
    );

  if (!hasCard(viewport)) {
    return drawing;
  }

  const id = `copy-${index}`;
  const copied = await read($, memberOf(copiedButton, { requestId }));

  return (
    <Card
      action={
        copied === id ? (
          <CopiedMark elements={elements} />
        ) : (
          <CopyButton
            elements={elements}
            id={id}
            onPress={async ({ surface }) => {
              await copy(
                $,
                { id, place: requestId },
                { surface, text: source }
              );
            }}
          />
        )
      }
      elements={elements}
      id={id}
    >
      {drawing}
    </Card>
  );
};

/**
 * Draws the Mermaid blocks of a reply as diagrams: as text at once, and as a picture a
 * moment later where the terminal can show one. A picture fits between the top of the
 * screen and the prompt box.
 *
 * Outside fullscreen, Claude Code takes no clicks, so a diagram has no card with a button.
 *
 * What can't be drawn stays with the other mods and Claude Code, so Code card can still put
 * a copy button on it.
 *
 * Claude Code offers a block in a list to no mod. There, the message is drawn in parts
 * around its diagrams, each part with `next`. So the other mods still get the other blocks.
 * Claude Code leaves a line free above each of those parts, but not above a diagram. One
 * test picture is enough for a message, and it can have no more, because of its key.
 */
export const register: Register = (on, options) => {
  const { showPictures } = readSettings(options);

  on("session.start", async ($, e, next) => {
    void drawPictures($);
    void runPictureTests($);
    await readColorMode($);

    return await next(e);
  });

  on("config.set", { key: "theme" }, async ($, e, next) => {
    const result = await next(e);

    if (result.deny === undefined) {
      await setColorMode($, result.value);
    }

    return result;
  });

  const diagramBlock = {
    component: "CodeBlock",
    props: { isClosed: true, language: "mermaid" },
  } as const;

  on("ui.render", diagramBlock, async ($, e, next) => {
    const { requestId, viewport } = e;
    const { source } = e.props;
    const elements = $.ui.resolve(e);

    const view = await viewDiagram($, {
      count: 1,
      index: 0,
      place: requestId,
      room: findRoom(viewport, 0),
      showPictures,
      source,
    });

    if (view.kind !== "source") {
      return await drawDiagram(
        $,
        { source, view },
        { elements, requestId, viewport, index: 0 }
      );
    }

    const drawn = await next(e);

    return view.isTest ? (
      <WithTest elements={elements}>{drawn}</WithTest>
    ) : (
      drawn
    );
  });

  const message = {
    component: "AssistantMessage",
    surface: "terminal",
  } as const;

  on("ui.render", message, async ($, e, next) => {
    const { requestId, viewport } = e;
    const { isFirstOfReply, isSummary = false, text } = e.props;
    const fences = isSummary ? [] : findListDiagrams(text);

    if (fences.length === 0) {
      return await next(e);
    }

    const found = await Promise.all(
      fences.map(
        async ({ indent, source }, part) =>
          await viewDiagram($, {
            count: fences.length,
            index: part,
            place: requestId,
            room: findRoom(viewport, indent),
            showPictures,
            source,
          })
      )
    );

    const views = keepFirstTest(found);
    const elements = $.ui.resolve(e);
    const { Box } = elements;

    const drawable = fences.flatMap((fence, index) => {
      const view = views[index];

      return view === undefined || view.kind === "source"
        ? []
        : [{ ...fence, view }];
    });

    if (drawable.length === 0) {
      const drawn = await next(e);

      const isTest = views.some(
        (view) => view.kind === "source" && view.isTest
      );

      return isTest ? <WithTest elements={elements}>{drawn}</WithTest> : drawn;
    }

    return (
      <Box flexDirection="column">
        {await Promise.all(
          splitMessage(text, drawable).map(async (part, place) => (
            <Box
              flexDirection="column"
              marginTop={part.kind === "diagram" ? 1 : 0}
              paddingLeft={
                place > 0 && isFirstOfReply
                  ? REPLY_INDENT + part.indent
                  : part.indent
              }
            >
              {part.kind === "markdown"
                ? await next({
                    ...e,
                    props: {
                      ...e.props,
                      isFirstOfReply: isFirstOfReply && place === 0,
                      text: part.text,
                    },
                  })
                : await drawDiagram($, part.fence, {
                    elements,
                    requestId,
                    viewport,
                    index: part.index,
                  })}
            </Box>
          ))
        )}
      </Box>
    );
  });
};
