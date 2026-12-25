// Removes the previous frontend build's hashed lazy chunks from
// docs/assets before a new build, so stale chunks do not accumulate.
// The fixed-name entry (app.js/app.css) and committed static files
// (Vazirmatn fonts, fonts/ directory) are left untouched.
import { readdir, unlink } from 'node:fs/promises';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const assets = join(fileURLToPath(new URL('../', import.meta.url)), 'docs', 'assets');
const keep = new Set(['app.js', 'app.css']);
let removed = 0;
for (const entry of await readdir(assets, { withFileTypes: true })) {
  if (!entry.isFile() || keep.has(entry.name)) continue;
  if (/\.(js|css)$/.test(entry.name)) {
    await unlink(join(assets, entry.name));
    removed += 1;
  }
}
if (removed) console.log(`Removed ${removed} stale chunk file(s) from docs/assets.`);
