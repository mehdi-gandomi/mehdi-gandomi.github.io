// Generates docs/og-image.jpg (1200x630) for Open Graph / Twitter cards.
// Runs as part of `npm run build`; skips work when the image is already
// newer than the avatar it is composed from.
import { access, readFile, stat, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright-core';

const root = fileURLToPath(new URL('../', import.meta.url));
const docs = join(root, 'docs');
const output = join(docs, 'og-image.jpg');
const avatar = join(docs, 'avatar.webp');

async function mtime(path) {
  try {
    return (await stat(path)).mtimeMs;
  } catch {
    return 0;
  }
}

if ((await mtime(output)) > (await mtime(avatar))) {
  console.log('og-image.jpg is up to date.');
  process.exit(0);
}

async function launchBrowser() {
  if (process.env.BROWSER_PATH) {
    return chromium.launch({ executablePath: process.env.BROWSER_PATH });
  }
  for (const channel of ['msedge', 'chrome', undefined]) {
    try {
      return await chromium.launch({ channel });
    } catch (error) {
      if (!/Executable doesn't exist|is not found/.test(error.message)) throw error;
    }
  }
  throw new Error('Install Edge or Chrome, or run npx playwright-core install chromium.');
}

const avatarData = `data:image/webp;base64,${(await readFile(avatar)).toString('base64')}`;
const html = `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><style>
  * { margin: 0; box-sizing: border-box; }
  body {
    width: 1200px; height: 630px; overflow: hidden;
    background: radial-gradient(900px 500px at 85% 20%, rgba(74,222,128,.16), transparent 60%),
                linear-gradient(135deg, #0d0d0d, #0a0a0a 55%, #0c1410);
    color: #f0f0f0; font-family: Inter, system-ui, -apple-system, sans-serif;
    display: flex; align-items: center; gap: 64px; padding: 72px 84px;
  }
  img { width: 340px; height: 340px; object-fit: cover; border-radius: 28px;
        border: 2px solid rgba(74,222,128,.45); box-shadow: 0 24px 60px rgba(0,0,0,.55); }
  .kicker { font-family: ui-monospace, monospace; color: #4ade80; font-size: 26px;
            letter-spacing: .12em; text-transform: uppercase; margin-bottom: 22px; }
  h1 { font-size: 76px; line-height: 1.05; letter-spacing: -.02em; margin-bottom: 18px; }
  .role { font-size: 36px; color: #d6d6d6; margin-bottom: 14px; }
  .stack { font-size: 27px; color: #9a9a9a; line-height: 1.45; }
  .domain { margin-top: 40px; font-family: ui-monospace, monospace; font-size: 28px; color: #4ade80; }
</style></head><body>
  <img src="${avatarData}" alt="">
  <div>
    <div class="kicker">mgandomi.ir</div>
    <h1>Mehdi Gandomi</h1>
    <div class="role">Full-Stack Web Developer</div>
    <div class="stack">Laravel · PHP · Node.js · Mobile app APIs</div>
    <div class="domain">@mgandomi.ir</div>
  </div>
</body></html>`;

const browser = await launchBrowser();
try {
  const page = await browser.newPage({ viewport: { width: 1200, height: 630 } });
  await page.setContent(html, { waitUntil: 'load' });
  await writeFile(output, await page.screenshot({ type: 'jpeg', quality: 86 }));
} finally {
  await browser.close();
}
await access(output);
console.log('Built docs/og-image.jpg (1200x630).');
