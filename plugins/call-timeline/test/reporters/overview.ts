import { mkdir, readFile, rm, writeFile } from "node:fs/promises";
import path from "node:path";
import { pathToFileURL } from "node:url";
import { stripVTControlCharacters } from "node:util";

import { chromium } from "@playwright/test";
import type {
  FullConfig,
  Reporter,
  Suite,
  TestCase,
} from "@playwright/test/reporter";

import { NEARLY_THE_SAME, PICTURE } from "../helpers/pictures/compare.ts";

const PICTURES = "visual/cases.test.ts";
const OUT = path.join(import.meta.dirname, "../out/visual");
const PAGE = path.join(OUT, "overview.html");
const SHEETS = path.join(OUT, "sheets");

const TERMINAL_SCALE = 0.75;
const APP_SCALE = 0.5;

const STYLE = `
  body { background: #777; color: #fff; font: 14px system-ui; margin: 24px; }
  section { padding: 12px; width: max-content; }
  section > div { align-items: start; display: flex; gap: 16px; }
  figure { margin: 0; }
  figcaption { padding: 4px 0; }
  figure > div { display: grid; gap: 4px; justify-items: start; }
  img { display: block; }
  pre { background: #000; margin: 0; max-width: 480px; padding: 12px; white-space: pre-wrap; }
  nav { background: #ddd; border-radius: 9px; bottom: 16px; display: flex; font-size: 13px; left: 50%; padding: 2px; position: fixed; translate: -50%; white-space: nowrap; }
  nav a { border-radius: 7px; color: #222; padding: 5px 10px; text-decoration: none; }
  nav a[aria-current="true"] { background: #fff; }
  .broken, .changed, .new { outline: 4px solid #ff2d95; outline-offset: 4px; }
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

  const state = readState({
    errors,
    status,
    hasApproved: before.length > 0,
  });

  return {
    errors: errors.filter((error) => !isAboutApproval(error)),
    images: state === "changed" ? [...before, ...now, ...difference] : now,
    state,
  } satisfies Result;
};

type Drawn = {
  readonly app: string;
  readonly result: Result;
  readonly subject: string;
  readonly width: string;
};

const WITH_DIFFERENCE = 3;

const describeState = ({ images, state }: Result) => {
  if (state !== "changed") {
    return state;
  }

  return images.length === WITH_DIFFERENCE
    ? "changed: before, now, difference"
    : "changed in a few pixels: before, now";
};

const writeFigure = ({ app, result, width }: Drawn) => {
  const { errors, images, state } = result;
  const scale = app === "terminal" ? TERMINAL_SCALE : APP_SCALE;

  const note = describeState(result);

  return `<figure class="${state}">
  <figcaption>${width}${state === "same" ? "" : ` (${note})`}</figcaption>
  <div>${images
    .map((source) => `<img src="${source}" style="zoom: ${scale}">`)
    .join("")}</div>
  ${errors.map((error) => `<pre>${escapeHtml(error)}</pre>`).join("")}
</figure>`;
};

const readRow = ({ app, subject }: Drawn) => `${subject}, ${app}`;

const nameFile = (row: string) => row.replaceAll(/[ ,]+/gu, "-");

const nameSheet = (row: string) => path.join(SHEETS, `${nameFile(row)}.png`);

const readCase = ({ subject }: Drawn) => subject.split(",", 1).join("");

const writeLink = (name: string) =>
  `<a href="#${nameFile(name)}">${escapeHtml(name)}</a>`;

const writePage = (drawn: readonly Drawn[]) => `<!doctype html>
<meta charset="utf-8">
<title>How the timeline looks</title>
<style>${STYLE}</style>
${[...Map.groupBy(drawn, readRow)]
  .map(
    ([
      row,
      figures,
    ]) => `<section data-case="${nameFile(figures.map(readCase)[0] ?? "")}" id="${nameFile(row)}">
  <h2>${escapeHtml(row)}</h2>
  <div>${figures.map(writeFigure).join("")}</div>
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
    result: await readResult(test),
  } satisfies Drawn;
};

/**
 * Shows all pictures on one page, with a row for each case and app. The switch at the
 * bottom shows a single case, and the address keeps which. It also makes a picture of
 * each row, for who can look at a picture and not at a page.
 */
export default class Overview implements Reporter {
  #tests: readonly TestCase[] = [];

  onBegin(_config: FullConfig, suite: Suite) {
    this.#tests = suite
      .allTests()
      .filter(({ location }) => location.file.endsWith(PICTURES));
  }

  async onEnd() {
    if (this.#tests.every(({ results }) => results.length === 0)) {
      return;
    }

    const drawn = await Promise.all(this.#tests.map(readTest));
    await rm(SHEETS, { force: true, recursive: true });
    await mkdir(SHEETS, { recursive: true });
    await writeFile(PAGE, writePage(drawn));

    const browser = await chromium.launch();
    const page = await browser.newPage();
    await page.goto(pathToFileURL(PAGE).href);

    // oxlint-disable no-await-in-loop -- A page takes one picture at a time.
    for (const row of await page.locator("section").all()) {
      const name = await row.getAttribute("id");
      await row.screenshot({
        path: path.join(SHEETS, `${name}.png`),
        style: "nav { display: none }",
      });
    }

    // oxlint-enable no-await-in-loop

    await browser.close();
    const states = Map.groupBy(drawn, ({ result }) => result.state);

    const counts = [...states].map(
      ([state, { length }]) => `${length} ${state}`
    );

    const sheets = [...Map.groupBy(drawn, readRow)].flatMap(([row, figures]) =>
      figures.every(({ result }) => result.state === "same")
        ? []
        : `\n  ${nameSheet(row)}`
    );

    console.log(`\n${counts.join(", ")}. See ${PAGE}${sheets.join("")}`);
  }
}
