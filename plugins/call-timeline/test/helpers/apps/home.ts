import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";

import type { Mode } from "../../../plugin/test/views.ts";

const NO_API = "http://127.0.0.1:9";
const NO_KEY = "sk-ant-this-is-not-a-key-but-Claude-Code-wants-one";
const KEY_END = -20;

type HomeOptions = {
  /** The tools that Claude may use without asking. */
  readonly allowedTools?: readonly string[];
  /** Where the API is. Without it, nothing answers. */
  readonly api?: string;
  readonly folder: string;
  readonly mode: Mode;
};

/** Where a Claude Code runs that has nothing to do with the person's own. */
export type Home = {
  /** All the variables that it gets. */
  readonly env: Readonly<Record<string, string>>;
  /** The folder of its project. */
  readonly project: string;
};

/**
 * Makes a home folder for a Claude Code, with the settings of somebody who used it
 * before. With it, the settings and the sessions of the person play no role, and stay as
 * they are. It gets something that isn't a key, because nobody talks to Claude there.
 *
 * Each start is somebody's first one. Without the two switches for that, Claude Code
 * would tell macOS to open links with it, and download its list of plugins, every time.
 */
export const createHome = async ({
  allowedTools = [],
  api = NO_API,
  folder,
  mode,
}: HomeOptions) => {
  const settings = path.join(folder, "settings");
  const project = path.join(folder, "project");
  const temporary = path.join(folder, "temporary");
  await mkdir(settings, { recursive: true });
  await mkdir(project, { recursive: true });
  await mkdir(temporary, { recursive: true });

  await writeFile(
    path.join(settings, ".claude.json"),
    JSON.stringify({
      customApiKeyResponses: { approved: [NO_KEY.slice(KEY_END)] },
      hasCompletedOnboarding: true,
      projects: {
        [project]: {
          hasCompletedProjectOnboarding: true,
          hasTrustDialogAccepted: true,
        },
      },
      theme: mode,
    })
  );
  await writeFile(
    path.join(settings, "settings.json"),
    JSON.stringify({
      disableDeepLinkRegistration: "disable",
      permissions: { allow: allowedTools },
      spinnerTipsEnabled: false,
      theme: mode,
      tui: "fullscreen",
    })
  );

  return {
    env: {
      ANTHROPIC_API_KEY: NO_KEY,
      ANTHROPIC_BASE_URL: api,
      CLAUDE_CODE_DISABLE_NONESSENTIAL_TRAFFIC: "1",
      CLAUDE_CODE_DISABLE_OFFICIAL_MARKETPLACE_AUTOINSTALL: "1",
      CLAUDE_CODE_TMPDIR: temporary,
      CLAUDE_CONFIG_DIR: settings,
      DISABLE_AUTOUPDATER: "1",
      HOME: folder,
      LANG: "en_US.UTF-8",
      PATH: process.env["PATH"] ?? "",
    },
    project,
  } satisfies Home;
};
