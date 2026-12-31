import path from "node:path";

import { FILES } from "./project.ts";

/** What the person writes, so that Claude makes the calls of the next turn. */
export const NEXT_TURN = "Make the next calls.";

/** What the subagent gets to do. */
export const SUBAGENT_PROMPT = "Make your own calls.";

/** The name of the connected server. Those of claude.ai have an ID for one. */
export const SERVER = "9f8e7d6c-5b4a-4c3d-8e2f-1a0b9c8d7e6f";

const SUBAGENT_FILE = "subagent.ts";
const PRINT_MUCH = "seq 1 20000";
const PRINT_SLOWLY = "echo early; sleep 4";

type Value =
  | boolean
  | null
  | number
  | string
  | readonly Value[]
  | { readonly [name: string]: Value };

type Input = {
  readonly [name: string]: Value | undefined;
  readonly command?: string;
  readonly description?: string;
  readonly file_path?: string;
  readonly notebook_path?: string;
  readonly query?: string;
};

/** A call that the stand-in for Claude makes. */
export type Call = {
  /** The ID that Claude Code and the pane know it by. */
  readonly id: string;
  readonly input: Input;
  readonly tool: string;
};

type NewCall = Omit<Call, "id">;

const useTool = (tool: string, input: Input) =>
  ({ input, tool }) satisfies NewCall;

const useServer = (name: string, input: Input) =>
  useTool(`mcp__${SERVER}__${name}`, input);

const runCommand = (command: string, options?: Input) =>
  useTool("Bash", { command, ...options });

const runInPowerShell = (command: string, options?: Input) =>
  useTool("PowerShell", { command, ...options });

/** Gives each call the ID that the pane will know it by. */
export const addIds = (caller: string, calls: readonly NewCall[]) =>
  calls.map(
    (call, index) =>
      ({ ...call, id: `toolu_${caller}_${index + 1}` }) satisfies Call
  );

/**
 * The calls of a session, which real tools answer. Each is here because its result has a
 * form of its own: no output, too much of it, colors, a progress line, a part of a file,
 * a picture. Claude describes most commands but doesn't have to, so some here have no
 * description. The subagent makes some of them again, because Claude Code saves less of its
 * results. It gets a turn of its own, so that the calls are in the same order each time.
 * `powershell.ts` answers the commands for PowerShell, and has to know them.
 */
export const createCalls = (project: string) => {
  const read = (name: string, lines?: Input) =>
    useTool("Read", { file_path: path.join(project, name), ...lines });

  const write = (name: string, content: string) =>
    useTool("Write", { content, file_path: path.join(project, name) });

  const edit = (name: string, before: string, after: string) =>
    useTool("Edit", {
      file_path: path.join(project, name),
      new_string: after,
      old_string: before,
    });

  const editNotebook = (source: string) =>
    useTool("NotebookEdit", {
      cell_id: "sum",
      new_source: source,
      notebook_path: path.join(project, FILES.notebook),
    });

  const commands = [
    runCommand(
      String.raw`printf '\033[32mok\033[0m \033[1m1,284 tests\033[0m\n'; echo 'warning: slow' >&2`,
      { description: "Print how many tests passed, in color" }
    ),
    runCommand("true", { description: "Do nothing" }),
    runCommand(PRINT_MUCH),
    runCommand(
      String.raw`for i in $(seq 0 20 100); do printf '\r%s%%' $i; done; echo`,
      { description: "Count to 100% on one line" }
    ),
    runCommand(PRINT_SLOWLY, { timeout: 1000 }),
    runCommand("sleep 0.2; echo later", { run_in_background: true }),
    runCommand("echo 'AssertionError: expected 90, received 110' >&2; exit 3"),
    runCommand(String.raw`printf 'NAME\tSIZE\n割引コード\t1\nJo\t12345678\n'`, {
      description: "割引コードの表を表示する",
    }),
    runCommand(
      `echo "data:image/png;base64,$(base64 < ${FILES.chart} | tr -d '\\n')"`,
      { description: "Print the chart as a picture" }
    ),
  ];

  const readings = [
    read(FILES.short),
    read(FILES.long, { limit: 3, offset: 1284 }),
    read(FILES.empty),
    read(FILES.picture),
    read(FILES.panorama),
    read(FILES.phone),
    read(FILES.photo),
    read(FILES.notebook),
    read("missing.ts"),
    read(FILES.short),
  ];

  const changes = [
    write("new.ts", "export const one = 1;\nexport const two = 2;\n"),
    read("new.ts"),
    write("new.ts", "export const one = 11;\nexport const two = 2;\n"),
    edit("new.ts", "two = 2", "two = 22 /* 割引 */"),
    edit("new.ts", "not there", "x"),
    write("empty.txt", ""),
    editNotebook("df.sum()  # 東京"),
    read(FILES.pdf),
  ];

  const others = [
    useServer("batch", {
      batch: [],
      container: { id: SERVER, kind: "project" },
    }),
    useServer("app_screenshot", { app: "com.example.Shop" }),
    useServer("nothing", {}),
    useServer("refuse", { summary: "🎉 Đặng Thị Ngọc Hân" }),
    useServer("search_docs", { query: "1-hour TTL" }),
    useTool("ToolSearch", { query: "select:WebSearch" }),
    useTool("Monitor", {
      command: "echo watched",
      description: "Changes in the log of the shop",
      timeout_ms: 20_000,
    }),
    runInPowerShell("Write-Output '1,284 割引'", {
      description: "Count the discounts",
    }),
  ];

  const task = [
    useTool("Agent", {
      description: "Prüfe die Benachrichtigungseinstellungen",
      prompt: SUBAGENT_PROMPT,
      subagent_type: "general-purpose",
    }),
  ];

  return {
    subagent: addIds("subagent", [
      runCommand("echo from-the-subagent", {
        description: "Say hello from the subagent",
      }),
      read(FILES.short),
      read(FILES.long, { limit: 3, offset: 1284 }),
      read(FILES.picture),
      read(FILES.photo),
      runCommand(PRINT_MUCH),
      write(SUBAGENT_FILE, "export const a = 1;\nexport const b = 2;\n"),
      edit(SUBAGENT_FILE, "b = 2", "b = 22"),
      edit(SUBAGENT_FILE, "not there", "x"),
      useServer("app_screenshot", { app: "com.example.Shop" }),
      read(FILES.notebook),
      editNotebook("df.sum()  # by the subagent"),
      useTool("ToolSearch", { query: "select:WebSearch" }),
      runCommand(`${PRINT_MUCH}; exit 3`),
      read("empty.txt"),
      runInPowerShell("1..20000; exit 3"),
      runInPowerShell("$null", { description: "Do nothing in PowerShell" }),
    ]),
    turns: [commands, readings, changes, others, task].map((turn, index) =>
      addIds(`turn${index + 1}`, turn)
    ),
  };
};

/** All that Claude and the subagent do in a session. */
export type Calls = ReturnType<typeof createCalls>;

/** Finds the call that takes so long that its line always says how long. */
export const findSlowCall = (calls: readonly Call[]) => {
  const slow = calls.find(({ input }) => input.command === PRINT_SLOWLY);

  if (slow === undefined) {
    throw new Error(`None of the calls runs "${PRINT_SLOWLY}".`);
  }

  return slow;
};

const LONGEST_SUBJECT = 60;

/** Names a call by its ID, its tool and what it is about. */
export const nameCall = ({ id, input, tool }: Call) => {
  const subject = [
    input.command,
    input.file_path,
    input.notebook_path,
    input.description,
    input.query,
  ].find((value) => value !== undefined);

  const words = path.basename(subject ?? "");

  const shortened =
    words.length > LONGEST_SUBJECT
      ? `${words.slice(0, LONGEST_SUBJECT)}…`
      : words;

  return [id, tool.replace(`mcp__${SERVER}__`, ""), shortened]
    .filter(Boolean)
    .join(" · ");
};

/** Reads what each call shows, one after the other, and writes all of it down. */
export const describeCalls = async (
  calls: readonly Call[],
  read: (call: Call) => Promise<string>
) => {
  const texts: string[] = [];

  // oxlint-disable no-await-in-loop -- Only one call is expanded at a time.
  for (const call of calls) {
    texts.push(`## ${nameCall(call)}\n\n${await read(call)}\n`);
  }
  // oxlint-enable no-await-in-loop

  return texts;
};
