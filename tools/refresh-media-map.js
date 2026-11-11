/* Regenerates content/s3-media-map.json from what is ACTUALLY in the picture
   bucket, so the map can never drift from the bucket it describes.
 *
 *   node tools/refresh-media-map.js
 *
 * The bucket sorts photographs into subject folders (banners, gallery, logos,
 * people, awards, programmes, video-posters), so build/lib.js mediaUrl() needs
 * to know which folder each file name lives in. Three folders are NOT in the
 * map because they are addressed by a fixed rule instead: responsive-sizes/,
 * logos/partners/ and video/.
 *
 * Run this after uploading new pictures. If a picture is missing from the map
 * the build still succeeds - it stays on its local /assets path and the build
 * prints a warning naming it.
 *
 * The local AWS default profile is the Poultry India account; never drop --profile.
 */
const fs = require('fs');
const path = require('path');
const { execFileSync } = require('child_process');

const BUCKET = process.env.AIE_IMAGE_BUCKET || 'abilities-india-expo';
const PROFILE = process.env.AWS_PROFILE_T99 || 't99';
const OUT = path.join(__dirname, '..', 'content', 's3-media-map.json');
const FIXED = new Set(['responsive-sizes', 'video', 'logos/partners']);

let listing;
try {
  listing = execFileSync('aws', ['s3', 'ls', `s3://${BUCKET}/`, '--recursive', '--profile', PROFILE],
    { encoding: 'utf8', maxBuffer: 64 * 1024 * 1024 });
} catch (e) {
  console.error(`Could not list s3://${BUCKET}/ with profile "${PROFILE}".`);
  console.error(e.stderr ? String(e.stderr).trim() : e.message);
  process.exit(1);
}

const map = {};
const clashes = [];
let skipped = 0;

for (const line of listing.split(/\r?\n/)) {
  if (!line.trim()) continue;
  // "2026-11-07 15:02:11   156254 banners/ktpo.webp" - the key is everything
  // after the third column, and may itself contain spaces.
  const key = line.trim().split(/\s+/).slice(3).join(' ');
  if (!key || key.endsWith('/')) continue;
  const i = key.lastIndexOf('/');
  if (i < 0) continue;
  const folder = key.slice(0, i);
  const name = key.slice(i + 1);
  if (FIXED.has(folder)) { skipped++; continue; }
  if (map[name] && map[name] !== folder) clashes.push(`${name}: ${map[name]} and ${folder}`);
  map[name] = folder;
}

if (clashes.length) {
  console.error('The same file name appears in two folders, so a lookup by name is ambiguous:');
  clashes.forEach(c => console.error('  ' + c));
  console.error('Nothing was written. Remove the duplicate in S3 and run this again.');
  process.exit(1);
}

const sorted = {};
Object.keys(map).sort().forEach(k => { sorted[k] = map[k]; });

const before = fs.existsSync(OUT) ? fs.readFileSync(OUT, 'utf8') : '';
const after = JSON.stringify(sorted, null, 1) + '\n';
fs.writeFileSync(OUT, after);

const byFolder = {};
Object.values(sorted).forEach(f => { byFolder[f] = (byFolder[f] || 0) + 1; });
console.log(`${Object.keys(sorted).length} picture(s) mapped from s3://${BUCKET}/  (${skipped} in fixed-rule folders)`);
Object.keys(byFolder).sort().forEach(f => console.log(`  ${f.padEnd(16)}${byFolder[f]}`));
console.log(before === after ? 'content/s3-media-map.json unchanged' : 'content/s3-media-map.json updated');
