import { describe, expect, it } from "vite-plus/test";

import { splitCommands } from "./split-commands.ts";

const toCommands = (...texts: readonly string[]) =>
  texts.map((text) => ({ kind: "command", text }));

describe(splitCommands, () => {
  it("gives each command, and keeps the comments between them", () => {
    const source = "# Update\ngit fetch\n\ngit rebase origin/main";

    expect(splitCommands("bash", source)).toStrictEqual([
      { kind: "note", text: "# Update" },
      { kind: "command", text: "git fetch" },
      { kind: "note", text: "" },
      { kind: "command", text: "git rebase origin/main" },
    ]);
  });

  it.each([
    ["a backslash", "curl -s \\\n  https://example.com"],
    ["a pipe", "git log |\n  head"],
    ["&&", "pnpm install &&\n  pnpm test"],
    ["an open quote", "git commit -m 'One\n\n# Two'"],
    ["an escaped quote", 'echo "a \\" b\nc"'],
    ["|&", "make |&\n  tee build.log"],
    ["a comment after &&", "test -f dump.sql && # A backup\n  dropdb app"],
    [
      "a comment line after &&",
      "test -f dump.sql &&\n  # A backup\n  dropdb app",
    ],
    ["a loop", 'for file in *; do\n  echo "$file"\ndone'],
    ["a loop after a command", "cd logs; for f in *; do\n  rm $f\ndone"],
    ["a condition", "if true\nthen\n  ls\nfi"],
    ["a test", "[[ -f a\n  && -f b ]] && rm c"],
    ["a subshell", "test -d dist && (cd dist\n  rm -rf *)"],
    ["a substitution", 'echo "$(printf "a\nb")"'],
    ["a heredoc", "cat <<EOF > a.txt\nhi\n\n# there\nEOF"],
    ["two heredocs", "cat <<A - <<-B | sort\none\nA\n\ttwo\n\tB"],
    [
      "a heredoc in quotes",
      "git commit -m \"$(cat <<'EOF'\nIt's one\nEOF\n)\"",
    ],
    ["an apostrophe in a comment", "git add . # Don't forget"],
    ["code in quotes", "git commit -m 'fix: (a; if b'"],
    ["a placeholder", "npm install <name>"],
    ["a placeholder with a path", "npx skills use <owner/repo@skill>"],
  ])("keeps a command with %s in one piece", (_name, command) => {
    expect(splitCommands("bash", `${command}\nls`)).toStrictEqual(
      toCommands(command, "ls")
    );
  });

  it.each([
    ["one command", "git status"],
    ["a function", "greet() {\n  echo hi\n}\ngreet"],
    ["a script", "#!/bin/bash\nls\npwd"],
    ["a variable", 'DIR=./build\nrm -rf "$DIR"/*'],
    ["a variable from read", 'read -r DIR\nrm -rf "$DIR"/*'],
    ["an array", "files=(a\n  b)\nls"],
    ["an exported variable", "export NODE_ENV=production\nnpm run build"],
    ["a shell option", "set -e\npg_dump app > app.sql\ndropdb app"],
    ["the status of a command", "make\necho $?"],
    ["prompts with output", "$ ls\nREADME.md"],
    ["longer prompts with output", "me@mac:~$ ls\nREADME.md"],
    ["a quote that never closes", "ls\necho 'hi"],
    ["a heredoc that never closes", "ls\ncat <<EOF\nhi"],
    ["a loop that never closes", "ls\nfor f in *; do"],
  ])("keeps a block whole that has %s", (_name, source) => {
    expect(splitCommands("bash", source)).toBeNull();
  });

  it.each(["ts", "fish", ""])('keeps a block in "%s" whole', (language) => {
    expect(splitCommands(language, "first\nsecond")).toBeNull();
  });
});
