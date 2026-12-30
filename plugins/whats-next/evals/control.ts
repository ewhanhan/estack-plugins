import type { Count } from "../src/suggestions.ts";

/**
 * The control: a request with none of the real prompt's rules, which every run
 * plays too. A case or a metric that this prompt also passes says nothing about
 * those rules.
 */
export const requestSuggestions = (count: Count) => ({
  from: {},
  prompt: `Suggest up to ${count} prompts that the person could send next. Return JSON alone: {"suggestions":[{"name":"short button label","prompt":"the full prompt"}]}, or {"suggestions":[]} if there is nothing to suggest.`,
  timeoutMs: 20_000,
});
