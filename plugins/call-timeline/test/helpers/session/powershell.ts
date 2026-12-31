const VERSION = "PowerShell 7.5.4";
const WRITTEN = /Write-Output '(?<text>[^']*)'/u;
const RANGE = /\b1\.\.(?<last>\d+)/u;
const EXIT = /; exit (?<code>\d+)\n/u;

const words = process.argv.slice(2);
const script = words.join(" ");

const find = (pattern: RegExp, name: string) =>
  pattern.exec(script)?.groups?.[name];

const text = words[0] === "--version" ? VERSION : find(WRITTEN, "text");
const last = Number(find(RANGE, "last") ?? 0);
const numbers = Array.from({ length: last }, (_, index) => String(index + 1));
const lines = text === undefined ? numbers : [text, ...numbers];

process.stdout.write(lines.map((line) => `${line}\n`).join(""));

process.exitCode = Number(find(EXIT, "code") ?? 0);
