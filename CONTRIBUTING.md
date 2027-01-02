# Development

You need Node 22.18 or newer, [pnpm](https://pnpm.io), and the `claude` command. Run this in the root of the repository:

```bash
pnpm install
pnpm run types
pnpm run verify
```

`pnpm run types` downloads the types of the mod API for your version of Claude Code, for every mod and for `packages/mod-testing`. Run it again after you update Claude Code.

`pnpm run verify` checks, builds and tests every mod. To run only a part, use `pnpm run check` or `pnpm run test`.

## Work on one mod

Each mod has a folder in `plugins/`. Its `CONTRIBUTING.md` says which file does what, and what else you can run there. These commands work in the folder of every mod:

| Command | What it does |
| --- | --- |
| `pnpm run verify` | Checks, builds and tests this mod |
| `pnpm exec vp run build` | Builds it |
| `pnpm exec vp run types` | Downloads the types of the mod API, for this mod only |
| `pnpm exec vp run icon` | Draws its icon again |

To try your copy, start a session with it. The session loads the mod again each time you build it:

```bash
claude --plugin-dir plugin
```

## Test a mod in a real session

`claude plugin test` runs a mod without Claude Code around it. To see what a mod does in a real session, in a terminal and behind an app, use [`packages/mod-testing`](packages/mod-testing/README.md). The tests of What's next are a small example, and those of the timeline a large one.

The package also takes pictures of a mod in a terminal, in the desktop app and in VS Code. [Its page about pictures](packages/mod-testing/PICTURES.md) says how.

And it has the answers that most mods need in `claude plugin test`. Its README says [how to use them](packages/mod-testing/README.md#share-answers-between-tests-of-claude-plugin-test).

## See whether a test catches a bug

A test that has never failed may check nothing. To see whether one catches a bug that was fixed, put the bug back in a copy of the repository:

```bash
git worktree add --detach ../with-bug
cd ../with-bug
pnpm install
git show 033726e -- plugins/call-timeline/src ':!*.test.*' | git apply --reverse
cd plugins/call-timeline
pnpm run test
```

A test has to fail, and its message has to be about the bug. If the mod has other tests, such as pictures or sessions, run those where the bug shows. When Git can't take the fix out, change the lines back by hand. For a new test, break the line in `src` that it's about.

Then remove the copy with `git worktree remove --force ../with-bug`.

## Find the shared settings

| File | What it does |
| --- | --- |
| `vite.config.ts` | Holds the rules of the linter and the formatter. A rule for one mod goes under `overrides` |
| `tooling/pack.ts` | Says how a mod is built |
| `tooling/library.ts` | Splits the packages of a mod into files that Claude Code can load, and collects their licenses |
| `tooling/tasks.ts` | Holds the commands that every mod has |
| `tooling/release-tree.sh` | Puts together what a release of a mod publishes |
| `tooling/tsconfig/node.json` | Has the TypeScript settings for code that runs in Node. The other two extend it |
| `tooling/tsconfig/mod.json` | Has those for the code of a mod |
| `tooling/tsconfig/browser.json` | Has those for tests that also run code in a browser |
| `pnpm-workspace.yaml` | Has the version of every package, under `catalog` |
| `.claude-plugin/marketplace.json` | Lists the mods that people can install |

A `package.json` has no versions, only `catalog:`. To add a package, run `pnpm add` in the folder of the mod. pnpm then adds its version to the catalog, and refuses one that differs from the version there.

## Change an icon

Edit `src/icon.svg` in the folder of the mod, then draw the PNG from it again, and commit both. This needs [resvg](https://github.com/linebender/resvg), for example from `brew install resvg`:

```bash
pnpm exec vp run icon
```

The plugin directory keeps the icon from the first time the plugin is saved or submitted there. A later change doesn't reach the listing.

## Release a version

Each mod has its own version, so you release one at a time.

1. Raise `version` in the mod's `plugin/.claude-plugin/plugin.json`, commit it, and push `main`. People get an update only when this number changes.
2. Build the mod: run `pnpm exec vp run build` in its folder. The command in the next step checks the built files, and refuses to tag a mod without them.
3. In the root of the repository, tag the commit, and push the tag. For What's next, that's:

   ```bash
   claude plugin tag plugins/whats-next/plugin --push
   ```

   The tag has the name and the version of the mod, such as `whats-next--v0.5.0`.

GitHub Actions then builds the mod, tests it, and puts it on its own branch, such as `release/whats-next`. People install from that branch, because `main` doesn't contain the built files.

To see what a release would change for people before you tag it, commit your work, build the mod, and compare it with that branch:

```bash
git fetch origin release/whats-next
git diff --stat FETCH_HEAD "$(tooling/release-tree.sh whats-next)"
```
