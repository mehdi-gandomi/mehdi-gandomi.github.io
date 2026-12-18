import { spawn } from 'node:child_process';
import { once } from 'node:events';
import { readFile } from 'node:fs/promises';
import { createServer } from 'node:http';
import { createRequire } from 'node:module';
import { dirname, extname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { setTimeout as delay } from 'node:timers/promises';

const root = fileURLToPath(new URL('../', import.meta.url));
const require = createRequire(import.meta.url);
const proxyInfoPath = require.resolve('decap-server/package.json');
const proxyInfo = require(proxyInfoPath);
const proxyFile = join(dirname(proxyInfoPath), proxyInfo.bin['decap-server']);
const address = 'http://127.0.0.1:8081';
const cmsBundle = require.resolve('decap-cms/dist/decap-cms.js');
const files = new Map([
  ['/', [join(root, 'editor', 'index.html'), 'text/html; charset=utf-8']],
  ['/config.yml', [join(root, 'editor', 'config.yml'), 'text/yaml; charset=utf-8']],
  ['/decap-cms.js', [cmsBundle, 'application/javascript']],
  ['/favicon.svg', [join(root, 'docs', 'favicon.svg'), 'image/svg+xml']],
]);
const imageTypes = { '.png': 'image/png', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.gif': 'image/gif', '.webp': 'image/webp', '.avif': 'image/avif' };
const server = createServer(async (request, response) => {
  try {
    const url = new URL(request.url, address);
    const path = decodeURIComponent(url.pathname);
    const chunk = /^\/[0-9]+\.decap-cms\.js$/.test(path);
    const upload = /^\/projects\/[\w-]+\.svg$/.test(path) ? 'image/svg+xml'
      : /^\/uploads\/[^/\\]+$/.test(path) && imageTypes[extname(path).toLowerCase()];
    const [file, type] = files.get(path)
      ?? (chunk ? [join(dirname(cmsBundle), path), 'application/javascript'] : null)
      ?? (upload ? [join(root, 'docs', path), upload] : []);
    if (!file) return response.writeHead(404).end();
    const data = await readFile(file);
    response.writeHead(200, { 'Content-Type': type }).end(data);
  } catch {
    response.writeHead(404).end();
  }
});
server.listen(8081, '127.0.0.1');
await once(server, 'listening');

const proxy = spawn(process.execPath, [proxyFile], {
  cwd: root,
  env: { ...process.env, BIND_HOST: '127.0.0.1', PORT: '8082', ORIGIN: address },
  stdio: 'inherit',
  windowsHide: true,
});
function stop() {
  server.close();
  proxy.kill();
}
process.once('SIGINT', stop);
process.once('SIGTERM', stop);
proxy.once('exit', (code) => {
  server.close();
  process.exitCode = code ?? 0;
});

for (let attempt = 0; attempt < 50 && proxy.exitCode === null; attempt++) {
  try {
    await fetch('http://127.0.0.1:8082/api/v1', { signal: AbortSignal.timeout(200) });
    console.log(`Portfolio editor: ${address}`);
    if (!process.argv.includes('--no-open')) {
      const command = process.platform === 'win32' ? 'rundll32.exe'
        : process.platform === 'darwin' ? 'open' : 'xdg-open';
      const args = process.platform === 'win32' ? ['url.dll,FileProtocolHandler', address] : [address];
      const browser = spawn(command, args, { stdio: 'ignore', windowsHide: true });
      browser.on('error', () => {});
    }
    break;
  } catch {
    await delay(200);
  }
}
