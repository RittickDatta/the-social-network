const { spawn } = require('node:child_process');
const { existsSync } = require('node:fs');
const { constants: { signals } } = require('node:os');
const { delimiter, join, resolve } = require('node:path');

const env = { ...process.env };
if (process.platform === 'win32' && env.npm_execpath) {
  // The Windows Node launcher can delegate to npm in a different prefix.
  // Prioritize that npm shim for Turbo and its children only.
  const npmPrefix = resolve(env.npm_execpath, '../../../..');
  if (existsSync(join(npmPrefix, 'npm.cmd'))) {
    const pathKey = Object.keys(env).find((key) => key.toLowerCase() === 'path') ?? 'Path';
    env[pathKey] = [npmPrefix, env[pathKey]].filter(Boolean).join(delimiter);
  }
}

const turbo = spawn(process.execPath, [
  require.resolve('turbo/bin/turbo'),
  'run',
  process.argv[2],
  '--cache=local:rw',
  ...process.argv.slice(3),
], { env, stdio: 'inherit' });

let shutdownSignal;
function forwardTermination(signal) {
  if (!shutdownSignal && turbo.kill(signal)) {
    shutdownSignal = signal;
  }
}

// Terminal Ctrl+C already reaches Turbo. On Windows, sending SIGTERM with
// child.kill() forcibly ends the child and bypasses Turbo's console handling.
if (process.platform !== 'win32') {
  process.on('SIGTERM', forwardTermination);
  process.on('SIGHUP', forwardTermination);
}

function removeSignalHandlers() {
  process.off('SIGTERM', forwardTermination);
  process.off('SIGHUP', forwardTermination);
}

turbo.once('error', (error) => {
  removeSignalHandlers();
  console.error(error.message);
  process.exitCode = 1;
});
turbo.once('exit', (code, signal) => {
  removeSignalHandlers();
  const termination = signal ?? shutdownSignal;
  process.exitCode = code || (termination ? 128 + signals[termination] : code ?? 1);
});
