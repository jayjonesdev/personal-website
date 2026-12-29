#!/usr/bin/env bash
# Rebuilds the clickable Dialed demo embedded at /work/dialed.
#
#   npm run demo:dialed
#
# Exports a committed ref of the dialed-web repo into a temp folder (your
# working copy is never touched), turns on its offline preview mode, and writes
# the static build to public/demos/dialed. Commit the result.
#
# Overrides: DIALED_WEB=/path/to/dialed-web  DIALED_REF=origin/master
set -euo pipefail

SITE="$(cd "$(dirname "$0")/.." && pwd)"
SRC="${DIALED_WEB:-$SITE/../dialed-web}"
REF="${DIALED_REF:-origin/master}"
OUT="$SITE/public/demos/dialed"
BASE="/demos/dialed/"
TMP="$(mktemp -d)"
trap 'rm -rf "$TMP"' EXIT

echo "Exporting $REF ($(git -C "$SRC" rev-parse --short "$REF"))"
git -C "$SRC" archive "$REF" | tar -x -C "$TMP"
cd "$TMP"

# The app assumes it owns the domain root. These edits let it live in a folder.
# Each one fails loudly if the upstream code has moved.
patch_file() { # file, find, replace
  grep -qF -- "$2" "$1" || { echo "Couldn't find '$2' in $1, update this script." >&2; exit 1; }
  FIND="$2" REPL="$3" perl -pi -e 's/\Q$ENV{FIND}\E/$ENV{REPL}/g' "$1"
}
patch_file src/main.tsx "BrowserRouter" "HashRouter"
patch_file src/components/ui/BrandMark.tsx 'src="/icon-192.png"' "src=\"${BASE}icon-192.png\""
patch_file src/views/LogView.tsx 'href="/beans"' 'href="#/beans"'
# Skip the first-run "How do you like to brew?" chooser.
patch_file src/store/prefs.ts 'styleChosen: false' 'styleChosen: true'
# Sample data only: block every network request, and keep it out of search.
patch_file index.html '<meta charset="UTF-8" />' '<meta charset="UTF-8" /><meta http-equiv="Content-Security-Policy" content="connect-src '"'none'"'" /><meta name="robots" content="noindex" />'

npm ci --no-audit --no-fund
VITE_DEMO_DATA=1 npx vite build --base="$BASE" --outDir out

rm -rf "$OUT"
mkdir -p "$(dirname "$OUT")"
cp -R "$TMP/out" "$OUT"
echo "Wrote $OUT"
