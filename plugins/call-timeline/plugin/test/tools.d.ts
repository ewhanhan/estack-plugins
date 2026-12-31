import "claude-code";

declare module "claude-code" {
  /** The tools that the cases call, of servers that don't exist. */
  // oxlint-disable-next-line typescript/consistent-type-definitions -- Only an interface can add to that of Claude Code.
  interface McpToolInputs {
    mcp__github__list_teams: { user?: string };
    mcp__github__search_issues: { query: string };
    mcp__plugin_atlassian_atlassian__searchJiraIssuesUsingJql: {
      cloudId: string;
      jql: string;
    };
  }
}
