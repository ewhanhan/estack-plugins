import path from "node:path";

import type { Scenario, ToolAnswer } from "@estack/mod-testing";

import { PICTURE } from "../../../plugin/test/pictures.ts";
import { answerWith } from "./answers.ts";
import type { Planned } from "./answers.ts";
import { createCalls, SERVER } from "./calls.ts";
import { PROJECT } from "./project.ts";

const image = { data: PICTURE, mimeType: "image/png", type: "image" } as const;

const write = (text: string) => ({ text, type: "text" }) as const;

const TOOLS = {
  app_screenshot: { content: [image] },
  batch: {
    content: [
      write(
        '{"ok":true,"ids":["9f8e7d6c-5b4a-4c3d-8e2f-1a0b9c8d7e6f"],"count":1284,"next":null}'
      ),
    ],
  },
  nothing: { content: [] },
  refuse: {
    content: [
      write(
        "403 Forbidden: https://api.example.com/v2/workspaces/9f8e7d6c-5b4a-4c3d-8e2f-1a0b9c8d7e6f/calendars/bartholomew.fitzgerald%40northwind-industries-holdings.example.com/events"
      ),
    ],
    isError: true,
  },
  search_docs: {
    content: [
      write(
        "## 割引コードとギフトカード\n\nPrüfe die Benachrichtigungseinstellungen."
      ),
      image,
    ],
  },
} satisfies Readonly<Record<string, ToolAnswer>>;

/**
 * The session of the tests: Claude makes the calls in `calls.ts`, turn by turn. Each tool of
 * the connected server gives an answer that has a form of its own. A Mac has no PowerShell,
 * so the tool is turned on, and a stand-in runs its commands.
 */
export const CALLS: Scenario<Planned> = {
  allowedTools: [
    "Agent",
    "Bash",
    "Edit",
    "NotebookEdit",
    "PowerShell",
    "Read",
    "ToolSearch",
    "Write",
  ],
  answer: ({ blocks, project }) => answerWith(createCalls(project), blocks),
  env: { CLAUDE_CODE_USE_POWERSHELL_TOOL: "1" },
  files: PROJECT,
  programs: { pwsh: path.join(import.meta.dirname, "powershell.ts") },
  servers: { [SERVER]: TOOLS },
};
