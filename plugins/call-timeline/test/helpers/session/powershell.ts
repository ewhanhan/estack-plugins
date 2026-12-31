import { setTimeout as wait } from "node:timers/promises";

const VERSION = "PowerShell 7.5.4";
const SECOND = 1000;

const KNOWN =
  /^(?:\$null|1\.\.(?<last>\d+)|exit (?<code>\d+)|Start-Sleep (?<seconds>\d+)|Write-Output '(?<text>[^']*)')$/u;

const print = (lines: readonly string[]) => {
  process.stdout.write(lines.map((line) => `${line}\n`).join(""));
};

const run = async (statement: string) => {
  const found = KNOWN.exec(statement);

  if (found === null) {
    console.error(`powershell.ts doesn't know "${statement}".`);
    process.exitCode = 1;

    return;
  }

  const { code, last = 0, seconds = 0, text } = found.groups ?? {};
  const numbers = Array.from({ length: Number(last) }, (_, i) => String(i + 1));
  print(text === undefined ? numbers : [text]);
  await wait(Number(seconds) * SECOND);
  process.exitCode = Number(code ?? process.exitCode ?? 0);
};

const words = process.argv.slice(2);

if (words[0] === "--version") {
  print([VERSION]);
}

if (words.includes("-Command")) {
  const [beginning = ""] = (words.at(-1) ?? "").split("\n; $_ec = ");
  const command = beginning.split("} }; ").at(-1) ?? "";

  // oxlint-disable no-await-in-loop -- A command does one thing after the other.
  for (const statement of command.split("; ")) {
    await run(statement);
  }
  // oxlint-enable no-await-in-loop
}
