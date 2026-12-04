// Runs the given Node script with --use-system-ca where the runtime allows it.
// Some environments (e.g. Cloudflare Pages builds) force --use-openssl-ca,
// and Node refuses to accept both flags, so skip ours when that is present.
import { spawnSync } from 'node:child_process';

const nodeOptions = process.env.NODE_OPTIONS ?? '';
const forcedOpensslCa =
  nodeOptions.includes('--use-openssl-ca') || process.execArgv.includes('--use-openssl-ca');

const execArgs = forcedOpensslCa ? [] : ['--use-system-ca'];
const result = spawnSync(process.execPath, [...execArgs, ...process.argv.slice(2)], {
  stdio: 'inherit',
});
process.exit(result.status ?? 1);
