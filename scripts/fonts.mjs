// Copies the self-hosted Inter / JetBrains Mono woff2 files (OFL, from the
// @fontsource packages) into docs/assets/fonts/ so the site needs no Google
// Fonts request. Runs as part of `npm run build`.
import { copyFile, mkdir } from 'node:fs/promises';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('../', import.meta.url));
const target = join(root, 'docs', 'assets', 'fonts');
await mkdir(target, { recursive: true });

const fonts = [
  ['@fontsource/inter/files/inter-latin-300-normal.woff2', 'inter-300.woff2'],
  ['@fontsource/inter/files/inter-latin-400-normal.woff2', 'inter-400.woff2'],
  ['@fontsource/inter/files/inter-latin-500-normal.woff2', 'inter-500.woff2'],
  ['@fontsource/inter/files/inter-latin-600-normal.woff2', 'inter-600.woff2'],
  ['@fontsource/jetbrains-mono/files/jetbrains-mono-latin-400-normal.woff2', 'jetbrains-mono-400.woff2'],
  ['@fontsource/jetbrains-mono/files/jetbrains-mono-latin-500-normal.woff2', 'jetbrains-mono-500.woff2'],
];

for (const [source, name] of fonts) {
  await copyFile(join(root, 'node_modules', source), join(target, name));
}
console.log(`Copied ${fonts.length} self-hosted font files to docs/assets/fonts/.`);
