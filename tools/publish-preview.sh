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
( cd "$ROOT/dist" && find . -type f ! -name '*.br' ! -name '*.gz' -print0 | while IFS= read -r -d '' f; do mkdir -p "$STAGE/$(dirname "$f")"; cp "$f" "$STAGE/$f"; done )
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
