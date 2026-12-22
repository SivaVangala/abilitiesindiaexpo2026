#!/usr/bin/env bash
# Publishes the CLIENT PREVIEW of Version B to https://abilitiesindiaexpo.eventtitans.com
# (S3 bucket abilitiesindiaexpo-preview-et -> CloudFront E2JJSV7GW7K00, Tickets99 AWS account, profile t99).
# The preview copy is marked noindex (meta tag + robots.txt + X-Robots-Tag header) so Google never lists it.
# This is NOT the production deploy of abilitiesindiaexpo.com.
#
# Usage (Git Bash, from anywhere):  bash tools/publish-preview.sh
set -euo pipefail

ROOT="$(cd "$(dirname "$0")/.." && pwd)"
BUCKET=abilitiesindiaexpo-preview-et
DIST_ID=E2JJSV7GW7K00
AWSP=(--profile t99 --only-show-errors)
STAGE="$(mktemp -d)"
trap 'rm -rf "$STAGE"' EXIT

echo "1/4 Building the site"
( cd "$ROOT" && node build/build.js | tail -1 )

echo "2/4 Making the noindex preview copy"
# One `cp -r` rather than a per-file find|cp loop: that shape hit transient
# Windows "cannot stat" errors on files find had only just listed. Copy errors
# are collected rather than killing the publish, because a file open in another
# program is simply unreadable here - the MSME PDF sitting in a Chrome PDF tab
# does it constantly. Which misses are tolerable is decided immediately below.
CPERR="$(mktemp)"
trap 'rm -rf "$STAGE" "$CPERR"' EXIT
cp -r "$ROOT/dist/." "$STAGE/" 2>"$CPERR" || true
find "$STAGE" -type f -name '*.br' -delete
find "$STAGE" -type f -name '*.gz' -delete
if [ -s "$CPERR" ]; then
  echo "  WARNING: these files could not be read and are not in this upload:"
  sed 's/^/    /' "$CPERR"
  # The --delete pass further down removes only html/json/txt/xml, so a missing
  # file of any other type leaves the live copy alone. A missing PAGE would be
  # erased from the live site, so that aborts instead.
  if grep -qiE '\.(html|json|txt|xml)' "$CPERR"; then
    echo "ABORT: one of them is a type this script deletes from the bucket - nothing uploaded."
    echo "       Close whatever has the file open and run this again."
    exit 1
  fi
  echo "  (none of those types are ever deleted by this script, so the live copies stay as they are)"
fi

# Snapshot gate. A build can be left half-finished - a Visual Studio rebuild
# racing it, or a locked file aborting it partway - and `s3 sync --delete`
# would then erase every page that did not make it. The floor is the build's
# own page manifest rather than a hard-coded number, so it stays correct as
# pages are added or languages switched on.
MIN_PAGES=$(grep -o '"path"' "$STAGE/pages.json" 2>/dev/null | wc -l | tr -d ' ')
[ "${MIN_PAGES:-0}" -ge 20 ] || { echo "ABORT: pages.json lists only ${MIN_PAGES:-0} pages - the build looks truncated."; exit 1; }
PAGES=$(find "$STAGE" -name '*.html' | wc -l | tr -d ' ')
for must in index.html about/index.html programs/index.html contact/index.html \
            404.html assets/css/site.css pages.json; do
  [ -s "$STAGE/$must" ] || { echo "ABORT: $must missing or empty in the staged build - nothing uploaded."; exit 1; }
done
[ "$PAGES" -ge "$MIN_PAGES" ] || { echo "ABORT: only $PAGES html files staged (expected >= $MIN_PAGES) - nothing uploaded."; exit 1; }
echo "  $PAGES html files staged, key pages present"
find "$STAGE" -name '*.html' -print0 | while IFS= read -r -d '' f; do
  if grep -q 'name="robots"' "$f"; then sed -i 's|<meta name="robots"[^>]*>|<meta name="robots" content="noindex, nofollow">|' "$f"
  else sed -i 's|<head>|<head>\n<meta name="robots" content="noindex, nofollow">|' "$f"; fi
done
printf 'User-agent: *\nDisallow: /\n' > "$STAGE/robots.txt"

echo "3/4 Uploading to S3"
cd "$STAGE"
long="public, max-age=604800"
up() { aws s3 sync . "s3://$BUCKET/" "${AWSP[@]}" --exclude '*' "$@"; }
up --include '*.webp' --content-type image/webp --cache-control "$long"
up --include '*.woff2' --content-type font/woff2 --cache-control "$long"
up --include '*.mp4' --content-type video/mp4 --cache-control "$long"
up --include '*.pdf' --content-type application/pdf --cache-control "$long"
up --include '*.css' --content-type 'text/css; charset=utf-8' --cache-control "$long"
up --include '*.js' --content-type 'text/javascript; charset=utf-8' --cache-control "$long"
up --include '*.jpg' --include '*.png' --include '*.svg' --include '*.ico' --cache-control "$long"
up --include '*.html' --content-type 'text/html; charset=utf-8' --cache-control no-cache
up --include '*.json' --content-type 'application/json; charset=utf-8' --cache-control no-cache
up --include '*.txt' --content-type 'text/plain; charset=utf-8' --cache-control no-cache
up --include '*.xml' --content-type 'application/xml; charset=utf-8' --cache-control no-cache
# remove pages/files that no longer exist locally
aws s3 sync . "s3://$BUCKET/" "${AWSP[@]}" --delete --exclude '*' --include '*.html' --include '*.json' --include '*.txt' --include '*.xml'

echo "4/4 Refreshing the CDN"
aws cloudfront create-invalidation --distribution-id "$DIST_ID" --paths '/*' --profile t99 --query 'Invalidation.Id' --output text

echo "Done: https://abilitiesindiaexpo.eventtitans.com/  (changes visible within 1-2 minutes)"
