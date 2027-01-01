import { mkdir, readFile, rm, writeFile } from "node:fs/promises";
import path from "node:path";
import { pathToFileURL } from "node:url";
import { stripVTControlCharacters } from "node:util";

import type { Mod } from "@estack/mod-testing";
import { chromium } from "@playwright/test";
import type { Locator, Page } from "@playwright/test";
import type {
  FullConfig,
  Reporter,
  Suite,
  TestCase,
} from "@playwright/test/reporter";

import {
  CHANGE,
  NEARLY_THE_SAME,
  PICTURE,
} from "../helpers/pictures/compare.ts";
import { writeChanges } from "./changes.ts";

const TERMINAL_SCALE = 0.75;
const APP_SCALE = 0.5;

const MOST_HEIGHT = 2500;
const MOST_PIXELS = 3_600_000;
const OVERLAP = 80;

const STYLE = `
  body { background: #777; color: #fff; font: 14px system-ui; margin: 24px; }
  section { padding: 12px; width: max-content; }
  section > div { align-items: start; display: flex; gap: 16px; }
  figure { margin: 0; }
  figcaption { background: #777; contain: inline-size; padding: 4px 0; position: sticky; top: 0; }
  img { display: block; }
  hr { border: 0; border-top: 4px solid #ff2d95; margin: 4px 0; }
  pre { background: #000; margin: 0; max-width: 480px; padding: 12px; white-space: pre-wrap; }
  nav { background: #ddd; border-radius: 9px; bottom: 16px; display: flex; font-size: 13px; left: 50%; padding: 2px; position: fixed; translate: -50%; white-space: nowrap; }
  nav a { border-radius: 7px; color: #222; padding: 5px 10px; text-decoration: none; }
  nav a[aria-current="true"] { background: #fff; }
  .broken, .changed, .new { outline: 4px solid #ff2d95; outline-offset: 4px; }
`;

const SHEET_STYLE = `
  nav { display: none; }
  section { box-sizing: border-box; overflow-y: auto; }
  figcaption { top: -12px; }
`;

const SWITCH = `
  const show = () => {
    for (const link of document.querySelectorAll("nav a")) {
      link.setAttribute("aria-current", link.hash === (location.hash || "#all"));
    }

    for (const section of document.querySelectorAll("section")) {
      section.hidden = !["", "#all", "#" + section.dataset.case].includes(location.hash);
    }
  };

  addEventListener("hashchange", show);
  show();
`;

const escapeHtml = (text: string) =>
  text.replaceAll("&", "&amp;").replaceAll("<", "&lt;");

type State = "broken" | "changed" | "new" | "same";

type Result = {
  readonly change: string;
  readonly errors: readonly string[];
  readonly images: readonly string[];
  readonly state: State;
};

type Attachments = TestCase["results"][number]["attachments"];

const readImage = async (attachments: Attachments, ending: string) => {
  const { body, path: file } =
    attachments.find(({ name }) => name.endsWith(ending)) ?? {};

  const bytes = file === undefined ? body : await readFile(file);

  return bytes === undefined
    ? []
    : [`data:image/png;base64,${bytes.toString("base64")}`];
};

const NOT_APPROVED = /toHaveScreenshot|snapshot doesn't exist/u;
const NEVER_STILL = /two consecutive stable screenshots/u;

const isAboutApproval = (error: string) =>
  error.includes(NEARLY_THE_SAME) ||
  (NOT_APPROVED.test(error) && !NEVER_STILL.test(error));

type TestStatus = TestCase["results"][number]["status"];

type Outcome = {
  readonly errors: readonly string[];
  readonly hasApproved: boolean;
  readonly status: TestStatus;
};

const readState = ({ errors, hasApproved, status }: Outcome) => {
  if (status === "passed") {
    return "same";
  }

  if (status !== "failed" || errors.some((error) => !isAboutApproval(error))) {
    return "broken";
  }

  return hasApproved ? "changed" : "new";
};

const readResult = async (test: TestCase) => {
  const {
    annotations = [],
    attachments = [],
    errors: found = [{ message: "This picture wasn't drawn." }],
    status = "skipped",
  } = test.results.at(-1) ?? {};

  const errors = found.map(({ message = "" }) =>
    stripVTControlCharacters(message)
  );

  const [before, now, difference] = await Promise.all([
    readImage(attachments, "-expected.png"),
    readImage(attachments, PICTURE),
    readImage(attachments, "-diff.png"),
  ]);

  const { description: change = "" } =
    annotations.find(({ type }) => type === CHANGE) ?? {};

  const state = readState({
    errors,
    status,
    hasApproved: before.length > 0,
  });

  return {
    change,
    state,
    errors: errors.filter((error) => !isAboutApproval(error)),
    images: state === "changed" ? [...before, ...now, ...difference] : now,
  } satisfies Result;
};

type Drawn = {
  readonly app: string;
  readonly result: Result;
  readonly share: string;
  readonly subject: string;
  readonly width: string;
};

const captionPictures = ({ change, images, state }: Result) => {
  if (state !== "changed") {
    return [state === "same" ? "" : ` (${state})`];
  }

  const compared = ["before", "now", change || "difference"];

  return images.map((_, index) => ` (changed: ${compared[index]})`);
};

const nameColumn = ({ share, width }: Drawn) =>
  [width, share].filter(Boolean).join(", ");

const writeColumn = (one: Drawn) => {
  const { errors, images, state } = one.result;
  const scale = readScale(one);

  const figures = captionPictures(one.result).map((caption, index) => {
    const source = images[index];

    return `<figure>
    <figcaption>${nameColumn(one)}${caption}</figcaption>
    ${source === undefined ? "" : `<img src="${source}" style="zoom: ${scale}">`}
  </figure>`;
  });

  return `<div class="${state}">
  ${figures.join("")}
  ${errors.map((error) => `<pre>${escapeHtml(error)}</pre>`).join("")}
</div>`;
};

const readScale = ({ app }: Drawn) =>
  app === "terminal" ? TERMINAL_SCALE : APP_SCALE;

const writeChange = async (page: Page, one: Drawn) => {
  const { change, images } = one.result;
  const [before = "", now = ""] = images;
  const changes = await writeChanges(page, { before, now });

  return `<figure>
  <figcaption>${nameColumn(one)}${change && ` (${change})`}</figcaption>
  <div style="zoom: ${readScale(one)}">${changes}</div>
</figure>`;
};

const readRow = ({ app, subject }: Drawn) => `${subject}, ${app}`;

const nameFile = (row: string) => row.replaceAll(/[ ,]+/gu, "-");

const readCase = ({ subject }: Drawn) => subject.split(",", 1).join("");

const writeLink = (name: string) =>
  `<a href="#${nameFile(name)}">${escapeHtml(name)}</a>`;

type Look = {
  readonly drawn: readonly Drawn[];
  readonly name: string;
  readonly write: (one: Drawn) => string;
};

const writePage = ({ drawn, name, write }: Look) => `<!doctype html>
<meta charset="utf-8">
<title>How ${name} looks</title>
<style>${STYLE}</style>
${[...Map.groupBy(drawn, readRow)]
  .map(
    ([
      row,
      columns,
    ]) => `<section data-case="${nameFile(columns.map(readCase)[0] ?? "")}" id="${nameFile(row)}">
  <h2>${escapeHtml(row)}</h2>
  <div>${columns.map(write).join("")}</div>
</section>`
  )
  .join("")}
<nav>${["all", ...new Set(drawn.map(readCase))].map(writeLink).join("")}</nav>
<script>${SWITCH}</script>`;

const readTest = async (test: TestCase) => {
  const [subject = "", app = "", width = ""] = test.titlePath().slice(-3);

  return {
    app,
    subject,
    width,
    share: "",
    result: await readResult(test),
  } satisfies Drawn;
};

const nameDrawn = (drawn: Drawn) => `${readRow(drawn)} ${drawn.width}`;

const countOutcomes = (repeats: readonly Drawn[]) => {
  const outcomes = Map.groupBy(repeats, ({ result }) => JSON.stringify(result));

  return [...outcomes.values()].flatMap((alike) =>
    alike.slice(0, 1).map((drawn) => ({
      ...drawn,
      share:
        alike.length === repeats.length
          ? ""
          : `${alike.length} of ${repeats.length} times`,
    }))
  );
};

const listFacts = (
  title: string,
  drawn: readonly Drawn[],
  read: (drawn: Drawn) => string
) => {
  const facts = drawn.flatMap((each) => {
    const fact = read(each);

    return fact === "" ? [] : [`  ${nameDrawn(each)}: ${fact}`];
  });

  return facts.length === 0 ? [] : [title, ...facts];
};

const takeSheets = async (
  section: Locator,
  { folder, name }: { readonly folder: string; readonly name: string }
) => {
  const { height, visible } = await section.evaluate(
    (element, { mostHeight, mostPixels }) => {
      const room = Math.floor(mostPixels / element.clientWidth);
      element.style.maxHeight = `${Math.min(mostHeight, room)}px`;

      return { height: element.scrollHeight, visible: element.clientHeight };
    },
    { mostHeight: MOST_HEIGHT, mostPixels: MOST_PIXELS }
  );

  const step = visible - OVERLAP;
  const count = Math.ceil((height - OVERLAP) / step);

  const files = Array.from({ length: count }, (_, index) =>
    path.join(
      folder,
      count === 1 ? `${name}.png` : `${name}-${index + 1}-of-${count}.png`
    )
  );

  // oxlint-disable no-await-in-loop -- A page takes one picture at a time.
  for (const [index, file] of files.entries()) {
    await section.evaluate((element, top) => {
      element.scrollTop = top;
    }, index * step);

    await section.screenshot({ path: file });
  }
  // oxlint-enable no-await-in-loop

  return files;
};

type Place = { readonly file: string; readonly folder: string };

const takePage = async (page: Page, { file, folder }: Place) => {
  await rm(folder, { force: true, recursive: true });
  await mkdir(folder, { recursive: true });
  await page.goto(pathToFileURL(file).href);
  await page.addStyleTag({ content: SHEET_STYLE });
  const sheets = new Map<string, readonly string[]>();

  // oxlint-disable no-await-in-loop -- A page takes one picture at a time.
  for (const section of await page.locator("section").all()) {
    const name = (await section.getAttribute("id")) ?? "";
    sheets.set(name, await takeSheets(section, { folder, name }));
  }
  // oxlint-enable no-await-in-loop

  return sheets;
};

/**
 * Shows all pictures on one page, with a row for each case and app. The switch at the
 * bottom shows a single case, and the address keeps which. It also makes a picture of
 * each row, for who can look at a picture and not at a page. A high row becomes several
 * pictures, because Claude gets one that is higher than 2576 pixels, or has more than about
 * 3.7 million of them, in a smaller size, in which small text is hard to read. Each begins
 * with the end of the one before it, so that a line that is cut in one is whole in the
 * other.
 *
 * With `--repeat-each`, a picture that comes out the same each time is there once. One that
 * doesn't is there once for each way in which it came out, with how often.
 *
 * A second page has only the parts that changed. It helps to find out what a change did,
 * but not whether a picture is right, because what is around those parts is missing.
 */
export default class Overview implements Reporter {
  readonly #mod: Mod;
  #tests: readonly TestCase[] = [];

  constructor({ mod }: { readonly mod: Mod }) {
    this.#mod = mod;
  }

  onBegin(_config: FullConfig, suite: Suite) {
    this.#tests = suite
      .allTests()
      .filter(({ annotations }) =>
        annotations.some(({ type }) => type === PICTURE)
      );
  }

  async onEnd() {
    if (this.#tests.every(({ results }) => results.length === 0)) {
      return;
    }

    const { name, root } = this.#mod;
    const out = path.join(root, "test/out/visual");
    const overview = path.join(out, "overview.html");
    const onlyChanges = path.join(out, "changes.html");
    const changesFolder = path.join(out, "changes");
    const repeats = await Promise.all(this.#tests.map(readTest));

    const drawn = [...Map.groupBy(repeats, nameDrawn).values()].flatMap(
      countOutcomes
    );

    const changed = drawn.filter(({ result }) => result.state === "changed");
    const browser = await chromium.launch();
    const page = await browser.newPage();

    const changes = new Map<Drawn, string>();

    // oxlint-disable no-await-in-loop -- The pixels of all pictures at once are too many.
    for (const one of changed) {
      changes.set(one, await writeChange(page, one));
    }
    // oxlint-enable no-await-in-loop

    await writeFile(overview, writePage({ drawn, name, write: writeColumn }));

    await writeFile(
      onlyChanges,
      writePage({
        drawn: changed,
        write: (one) => changes.get(one) ?? "",
        name,
      })
    );

    const sheets = await takePage(page, {
      file: overview,
      folder: path.join(out, "sheets"),
    });

    await takePage(page, { file: onlyChanges, folder: changesFolder });
    await browser.close();

    const toLookAt = [...Map.groupBy(drawn, readRow)].flatMap(
      ([row, columns]) =>
        columns.some(({ result }) => result.state !== "same")
          ? (sheets.get(nameFile(row)) ?? [])
          : []
    );

    const states = Map.groupBy(drawn, ({ result }) => result.state);

    const counts = [...states].map(
      ([state, { length }]) => `${length} ${state}`
    );

    const lines = [
      `${counts.join(", ")}. See ${overview}`,
      ...toLookAt.map((file) => `  ${file}`),
      ...(changed.length > 0 ? [`Only what changed: ${changesFolder}`] : []),
      ...listFacts("How much changed:", drawn, ({ result }) => result.change),
      ...listFacts("Not the same each time:", drawn, ({ share }) => share),
    ];

    console.log(`\n${lines.join("\n")}`);
  }
}
