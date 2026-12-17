import { spawn } from 'node:child_process';

const apiPort = process.env.API_PORT || '3001';
const isWindows = process.platform === 'win32';
const npmCmd = isWindows ? 'npm.cmd' : 'npm';

const serverProc = spawn(process.execPath, ['--watch', 'server/src/index.js'], {
  stdio: 'inherit',
  env: { ...process.env, API_PORT: apiPort },
});

const clientProc = spawn(
  npmCmd,
  [
    '--workspace',
    'serenemind',
    'run',
    'dev',
    '--',
    '--host',
    '0.0.0.0',
    ...(process.env.PORT ? ['--port', process.env.PORT] : []),
  ],
  {
    stdio: 'inherit',
    shell: isWindows,
    env: { ...process.env, API_PORT: apiPort },
  }
);

let shuttingDown = false;

function cleanup(exitCode = 0) {
  if (shuttingDown) return;
  shuttingDown = true;
  serverProc.kill('SIGTERM');
  clientProc.kill('SIGTERM');
  process.exit(exitCode);
}

process.on('SIGINT', () => cleanup(0));
process.on('SIGTERM', () => cleanup(0));

serverProc.on('exit', (code) => {
  if (!shuttingDown && code && code !== 0) {
    cleanup(code);
  }
});

clientProc.on('exit', (code) => {
  cleanup(code ?? 0);
});
