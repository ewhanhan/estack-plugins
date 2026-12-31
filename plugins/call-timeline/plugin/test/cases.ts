import type { Engine } from "claude-code/testing";

import type { Layout } from "../../src/layout.ts";
import { PHONE_SCREENSHOT, PICTURE } from "./pictures.ts";
import {
  EDIT,
  EDITED,
  LONG_RUN,
  ROOT,
  SECOND,
  TEST,
  TESTED,
  TEST_FAILED,
  TOTAL,
  endTurn,
  fail,
  startCall,
  succeed,
} from "./world.ts";
import type { World } from "./world.ts";

const NAMED = { cards: true, rows: true } satisfies Record<Layout, true>;

/**
 * The layouts. A test of a mod can't import them from `src`, so they are named here. The
 * type makes sure that none is missing.
 */
export const LAYOUTS = Object.keys(NAMED);

const DAYS = 5 * 24 * 3600;

const PNPM_PATH = `${ROOT}/node_modules/.pnpm/vite-plus@1.11.1_@types+node@26.6.12_@vitest+ui@5.1.2_playwright@1.64.1_typescript@7.1.2_vite@8.1.0_@types+node@26.6.12_jiti@2.6.1_yaml@2.9.0_/node_modules/vite-plus/dist/client/components/index.d.ts`;

const UPLOAD = [
  "for file in reports/*.csv; do",
  `  curl --fail --silent --show-error --header "Authorization: Bearer $SHOP_TOKEN" --upload-file "$file" "https://api.example.com/v2/workspaces/9f8e7d6c-5b4a-4c3d-8e2f-1a0b9c8d7e6f/reports?notify=bartholomew.fitzgerald%40northwind-industries-holdings.example.com&overwrite=true"`,
  "done",
].join("\n");

const UPLOAD_ERROR = [
  "Exit code 22",
  "",
  "reports/2026-12.csv\t200\t1.2 MB",
  "reports/2026-11.csv\t413\t184.7 MB",
  "curl: (22) The requested URL returned error: 413 https://api.example.com/v2/workspaces/9f8e7d6c-5b4a-4c3d-8e2f-1a0b9c8d7e6f/reports?notify=bartholomew.fitzgerald%40northwind-industries-holdings.example.com",
].join("\n");

const REWRITTEN = [
  ...Array.from({ length: 967 }, (_, index) => `-\told line ${index + 1}`),
  ...Array.from(
    { length: 1284 },
    (_, index) =>
      `+\t| ${index + 1} | Gutscheincode für Geschäftskunden | 割引コードとギフトカード | $12,345,678.90 | approved by bartholomew.fitzgerald@northwind-industries-holdings.example.com |`
  ),
];

const LONG_ADDRESS =
  "https://example.com/workspaces/acme/projects/q3-launch/docs/9f8e7d6c5b4a?tab=comments&filter=unresolved";

const CONTAINERS = [
  "\u001B[1mCONTAINER ID   IMAGE                                                    COMMAND                  CREATED        STATUS                       PORTS                                       NAMES\u001B[0m",
  '9f8e7d6c5b4a   ghcr.io/northwind-industries/shop-api:2026-12-31-a1b2c3d   "docker-entrypoint.s…"   3 years ago    \u001B[32mUp 11 months (healthy)\u001B[0m       0.0.0.0:5432->5432/tcp, :::5432->5432/tcp   shop-api-1',
  '1a0b9c8d7e6f   postgres:18-alpine                                       "docker-entrypoint.s…"   3 years ago    \u001B[31mExited (137) 1 second ago\u001B[0m                                                データベース',
].join("\n");

const SOURCE_MAP = `{"version":3,"file":"index-B7xQ9d2k.js","mappings":"${"AAAA;SACgBA,EAAYC,GAC1B,OAAOA,EAAKC,".repeat(600)}"}`;

const PAGE = `# Gift cards API

> **Beta.** Prüfe die \`Benachrichtigungseinstellungen\`, before you call <b>this</b> &amp; that.

| Field | Type | Meaning | Example |
| --- | --- | --- | --- |
| \`redeemed_by_customer_email_address\` | string | Who redeemed it | bartholomew.fitzgerald@northwind-industries-holdings.example.com |
| \`amount\` | integer | In cents | -4250 |

1. Create a card
   - with \`POST /v2/workspaces/9f8e7d6c-5b4a-4c3d-8e2f-1a0b9c8d7e6f/gift-cards?notify=true\`
   - [Reference](${LONG_ADDRESS})
2. Redeem it

\`\`\`bash
curl --fail --silent --show-error --header "Authorization: Bearer $SHOP_TOKEN" https://api.example.com/v2/gift-cards
\`\`\`
`;

const FOUND = [
  {
    title:
      "How gift cards work in the EU: VAT, expiry and refunds, explained for merchants (2026 edition)",
    url: `${LONG_ADDRESS}&utm_source=newsletter&utm_campaign=q3`,
  },
  {
    title: "ギフトカードの会計処理について",
    url: "https://example.org/%E3%82%AE%E3%83%95%E3%83%88",
  },
  {
    title: "بطاقات الهدايا في المتاجر الإلكترونية",
    url: "https://example.org/ar/gift-cards",
  },
  { title: "J", url: "https://a.test" },
  {
    title: "<script>alert(1)</script> &amp; **bold**",
    url: "https://example.com/?q=<b>",
  },
];

type Play = ($: Engine, world: World) => Promise<void>;

/** What happens in a session before the pane is drawn. */
export type Case = {
  readonly name: string;
  /** How many calls the pane lists. */
  readonly calls: number;
  /** The call that is expanded. */
  readonly expandedId?: string;
  readonly play: Play;
  /** What `pnpm run test:visual` draws it in too, besides the main layout in dark mode. */
  readonly alsoIn?: "light mode" | "other layouts";
};

const playMixed: Play = async ($, world) => {
  world.tasks.set("a", "Fix the cart total").set("b", "Check the tests");

  await startCall($, world, "edit", EDIT, { sends: EDITED });
  await startCall(
    $,
    world,
    "picture",
    { file_path: `${ROOT}/docs/checkout.png`, tool: "Read" },
    {
      sends: succeed({
        file: {
          base64: PICTURE,
          dimensions: { originalHeight: 90, originalWidth: 160 },
          originalSize: 205,
          type: "image/png",
        },
        type: "image",
      }),
    }
  );
  await startCall(
    $,
    world,
    "failure",
    { ...TEST, agentId: "a" },
    { runSeconds: 3, sends: TEST_FAILED }
  );
  await world.clock.advance(3 * SECOND);
  await startCall($, world, "refusal", TEST, {
    refusal: "Not on this branch.",
    sends: TESTED,
  });
  await startCall(
    $,
    world,
    "search",
    { agentId: "b", query: "cart", tool: "mcp__github__search_issues" },
    { sends: { result: "3 issues", text: "3 issues" } }
  );
  await startCall(
    $,
    world,
    "run",
    {
      agentId: "b",
      command: "npm test",
      description: "Run the tests",
      tool: "Bash",
    },
    { runSeconds: LONG_RUN, sends: TESTED }
  );
  await world.clock.advance(2 * SECOND);
};

const playWorst: Play = async ($, world) => {
  world.tasks
    .set(
      "a",
      "Prüfe die Benachrichtigungseinstellungen für bartholomew.fitzgerald@northwind-industries.example.com"
    )
    .set("b", "Go");

  const startRead = async (id: string, path: string, content: string) => {
    const input = { file_path: path };
    const sends = succeed({ file: { content, startLine: 1 }, type: "text" });

    await startCall($, world, id, { ...input, tool: "Read" }, { sends });
    world.conversation.push({ input, tool: "Read", tool_use_id: id, ...sends });
  };

  await startRead("path", PNPM_PATH, "export type { Cart } from './cart';\n");
  await startRead(
    "icons",
    `${ROOT}/packages/icons/src/components/index.ts`,
    "export * from './cart-icon';\n".repeat(12_345)
  );
  await startRead("cart", `${ROOT}/packages/cart/src/components/index.ts`, "");
  await startCall(
    $,
    world,
    "change",
    {
      file_path: `${ROOT}/docs/Q3 Board Deck — FINAL (revised) v12 [approved by legal].md`,
      new_string: "",
      old_string: "",
      tool: "Edit",
    },
    {
      sends: succeed({
        structuredPatch: [{ lines: REWRITTEN, newStart: 1, oldStart: 1 }],
      }),
    }
  );
  await startCall(
    $,
    world,
    "command",
    {
      agentId: "a",
      command: UPLOAD,
      description:
        "Upload each report to the workspace, and notify bartholomew.fitzgerald@northwind-industries-holdings.example.com",
      tool: "Bash",
    },
    { sends: fail(UPLOAD_ERROR) }
  );
  await startCall(
    $,
    world,
    "plugin",
    {
      agentId: "a",
      cloudId: "9f8e7d6c-5b4a-4c3d-8e2f-1a0b9c8d7e6f",
      jql: 'project = SHOP AND text ~ "سلة المشتريات"',
      tool: "mcp__plugin_atlassian_atlassian__searchJiraIssuesUsingJql",
    },
    { sends: { result: "[]", text: "[]" } }
  );
  await startCall(
    $,
    world,
    "server",
    { agentId: "b", command: "pnpm run dev", tool: "Bash" },
    { runSeconds: DAYS + LONG_RUN, sends: TESTED }
  );
  await world.clock.advance(DAYS * SECOND);
  await startCall(
    $,
    world,
    "stopped",
    { command: "w", tool: "Bash" },
    { runSeconds: LONG_RUN, sends: TESTED }
  );
  await endTurn($);
  await startCall(
    $,
    world,
    "silent",
    { tool: "mcp__github__list_teams" },
    { sends: { result: "[]", text: "[]" } }
  );
  await startCall(
    $,
    world,
    "refusal",
    { command: "git push --force origin main", tool: "Bash" },
    {
      refusal:
        "Permission to use Bash with command git push --force origin main has been denied, because .claude/settings.json of this project doesn't allow it.",
      sends: TESTED,
    }
  );
  await startCall(
    $,
    world,
    "waiting",
    {
      command:
        "git commit -m '🎉 Add gift cards 👩🏽‍💻 <b>beta</b> &amp; **discounts**'",
      tool: "Bash",
    },
    { sends: TESTED, waitSeconds: LONG_RUN }
  );
};

const playReads: Play = async ($, world) => {
  await startCall(
    $,
    world,
    "part",
    { file_path: TOTAL, limit: 3, offset: 1284, tool: "Read" },
    {
      sends: succeed({
        file: {
          content: "const sum = 1;\nconst off = 2;\nreturn sum - off;",
          startLine: 1284,
        },
        type: "text",
      }),
    }
  );
  await startCall(
    $,
    world,
    "phone",
    { file_path: `${ROOT}/docs/phone.png`, tool: "Read" },
    {
      sends: succeed({
        file: {
          base64: PHONE_SCREENSHOT,
          dimensions: { originalHeight: 2556, originalWidth: 1179 },
          originalSize: 1438,
          type: "image/png",
        },
        type: "image",
      }),
    }
  );
};

const SEARCH = {
  mode: "standard",
  query:
    'gift card accounting "割引コード" OR "بطاقة هدية" site:example.org after:2026-01-01',
  tool: "WebSearch",
} as const;

const playOutputs: Play = async ($, world) => {
  const run = async (id: string, command: string, stdout: string) => {
    await startCall(
      $,
      world,
      id,
      { command, tool: "Bash" },
      { sends: succeed({ stderr: "", stdout }) }
    );
  };

  await run("table", "docker ps --all", CONTAINERS);
  await run("minified", "cat dist/assets/index-B7xQ9d2k.js.map", SOURCE_MAP);
  await startCall(
    $,
    world,
    "chart",
    { command: "node scripts/chart.js --format data-url", tool: "Bash" },
    {
      sends: succeed({
        isImage: true,
        stderr: "",
        stdout: `data:image/png;base64,${PHONE_SCREENSHOT}`,
      }),
    }
  );
  await startCall(
    $,
    world,
    "page",
    { prompt: "What changed?", tool: "WebFetch", url: LONG_ADDRESS },
    { sends: succeed({ code: 200, result: PAGE }) }
  );
  await startCall($, world, "found", SEARCH, {
    sends: succeed({
      results: [{ content: FOUND }, "Here are the results."],
    }),
  });
};

const playOne: Play = async ($, world) => {
  await startCall(
    $,
    world,
    "one",
    { file_path: `${ROOT}/a.md`, tool: "Read" },
    { sends: succeed({ file: { content: "a", startLine: 1 }, type: "text" }) }
  );
};

const playNothing: Play = async (_$, { clock }) => {
  await clock.settle();
};

const MANY = 240;
const MOST_LISTED = 200;

const playMany: Play = async ($, world) => {
  await Promise.all(
    Array.from({ length: MANY }, async (_, index) => {
      await startCall($, world, `call-${index}`, TEST, {
        sends: index % 7 === 0 ? TEST_FAILED : TESTED,
      });
    })
  );
};

/**
 * What the pane has to cope with, by name. To add a case, add it here: the tests check
 * the drawings of all of them, and `pnpm run test:visual` makes their pictures.
 *
 * The worst case has values that people really have, each of which is hard to draw: a
 * path of pnpm, files with the same name, addresses without a space, other scripts, a
 * tool that a plugin brings, a call that says nothing about itself, a server that has
 * run for days, and a call in every phase. Keep to such values. A pane that can't draw
 * 300 times the letter x is no problem for anybody.
 */
export const CASES: readonly Case[] = [
  { alsoIn: "other layouts", calls: 6, name: "a session", play: playMixed },
  {
    alsoIn: "light mode",
    calls: 6,
    expandedId: "edit",
    name: "a change",
    play: playMixed,
  },
  { calls: 6, expandedId: "failure", name: "a failure", play: playMixed },
  { calls: 6, expandedId: "picture", name: "a picture", play: playMixed },
  {
    alsoIn: "other layouts",
    calls: 11,
    name: "the worst case",
    play: playWorst,
  },
  { calls: 11, expandedId: "path", name: "a long path", play: playWorst },
  { calls: 11, expandedId: "command", name: "a long command", play: playWorst },
  { calls: 11, expandedId: "change", name: "a long change", play: playWorst },
  { calls: 11, expandedId: "plugin", name: "a plugin tool", play: playWorst },
  { calls: 2, expandedId: "part", name: "a part of a file", play: playReads },
  { calls: 2, expandedId: "phone", name: "a tall picture", play: playReads },
  { calls: 5, expandedId: "table", name: "a wide table", play: playOutputs },
  {
    calls: 5,
    expandedId: "minified",
    name: "a minified file",
    play: playOutputs,
  },
  {
    calls: 5,
    expandedId: "chart",
    name: "a printed picture",
    play: playOutputs,
  },
  { calls: 5, expandedId: "page", name: "a web page", play: playOutputs },
  { calls: 5, expandedId: "found", name: "a web search", play: playOutputs },
  { calls: 1, name: "one call", play: playOne },
  { calls: MOST_LISTED, name: "many calls", play: playMany },
  { calls: 0, name: "no calls", play: playNothing },
];
