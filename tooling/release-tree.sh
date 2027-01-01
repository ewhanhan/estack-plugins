#!/usr/bin/env bash
# Puts together what a release of a mod publishes, and prints the Git tree that has it:
# the folder `plugin` of the last commit without its tests, with the license, the README
# and the built files. Build the mod first. Nothing in the checkout changes, because this
# works in an index of its own.
#
#   tooling/release-tree.sh whats-next
set -euo pipefail

mod=plugins/${1:?Name a mod, such as whats-next}
cd "$(dirname "$0")/.."

folder=$(mktemp -d)
trap 'rm -rf "$folder"' EXIT
export GIT_INDEX_FILE=$folder/index

git read-tree HEAD
git rm -r --cached --quiet --ignore-unmatch "$mod/plugin/test" "$mod/plugin/tsconfig.json"
git add --force "$mod"/plugin/hooks/*.js

for file in LICENSE README.md; do
  blob=$(git rev-parse "HEAD:$mod/$file")
  git update-index --add --cacheinfo "100644,$blob,$mod/plugin/$file"
done

git write-tree --prefix="$mod/plugin/"
