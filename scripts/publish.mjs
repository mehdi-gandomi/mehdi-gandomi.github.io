import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const cwd = fileURLToPath(new URL('../', import.meta.url));
const publication = ['content', 'docs'];

function run(command, args, capture = false) {
  // Node on Windows refuses to spawn .cmd/.bat files directly (EINVAL since
  // the CVE-2024-27980 fix); route npm.cmd through the shell.
  const shell = process.platform === 'win32' && command.endsWith('.cmd');
  const result = spawnSync(command, args, { cwd, encoding: 'utf8', shell, stdio: capture ? 'pipe' : 'inherit' });
  if (result.error) throw result.error;
  if (result.status !== 0) throw new Error(result.stderr?.trim() || `${command} ${args[0]} failed.`);
  return result.stdout?.trim();
}

if (run('git', ['branch', '--show-current'], true) !== 'main') {
  throw new Error('Switch to main to publish to GitHub Pages.');
}
run('git', ['fetch', 'origin', 'main']);
run('git', ['merge-base', '--is-ancestor', 'FETCH_HEAD', 'HEAD']);
// Full build: frontend bundle from src/, then the static generator.
run(process.platform === 'win32' ? 'npm.cmd' : 'npm', ['run', 'build']);
run('git', ['add', '--', ...publication]);
if (run('git', ['diff', '--cached', '--name-only', '--', ...publication], true)) {
  run('git', ['commit', '--only', '-m', 'Publish portfolio content', '--', ...publication]);
}
run('git', ['push', 'origin', 'HEAD:main']);
