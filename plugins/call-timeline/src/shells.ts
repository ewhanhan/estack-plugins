/**
 * The tools that run a command and answer with what it printed, each with the language of
 * its commands. Claude Code stores what they answer in the same way.
 */
export const SHELLS: ReadonlyMap<string, string> = new Map([
  ["Bash", "bash"],
  ["PowerShell", "powershell"],
]);
