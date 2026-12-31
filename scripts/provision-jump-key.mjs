// Generate a deployment's PS256 signing key on the operator PC and install it
// as Worker secrets without keeping it: the private PEM, the kid and the public
// JWKS go to `cf deploy --secrets-file`, and the temporary directory is removed
// in every case. Nothing is written to the repository; Jump publishes the
// public JWKS itself at /.well-known/jwks.json.
import { execFileSync } from 'node:child_process';
import { randomBytes } from 'node:crypto';
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';

// Staging joins once its cloudflare.config.ts case declares the secrets and origin.
const MODES = { development: 'dev' };
const args = process.argv.slice(2);
if (args[0] === '--') args.shift();
const [mode] = args;

if (!Object.hasOwn(MODES, mode)) {
  // eslint-disable-next-line no-console -- CLI usage belongs on stderr.
  console.error('Usage: pnpm run keys:provision -- <development>');
  process.exit(2);
}

const root = resolve(import.meta.dirname, '..');
const date = new Date().toISOString().slice(0, 10);
const kid = `jump-${MODES[mode]}-${date}-ps256-${randomBytes(4).toString('hex')}`;
const scratch = mkdtempSync(join(tmpdir(), 'jump-key-'));
const out = join(scratch, 'key');

try {
  execFileSync(process.execPath, [join(root, 'scripts', 'generate-jump-keypair.mjs'), out, kid], {
    stdio: ['ignore', 'ignore', 'inherit'],
  });
  const { UMAXICA_JUMP_PRIVATE_KEY_PEM } = JSON.parse(
    readFileSync(join(out, 'wrangler-secrets.json'), 'utf8'),
  );
  const jwks = readFileSync(join(out, 'public-jwks.json'), 'utf8').trim();
  const secretsPath = join(scratch, 'secrets.json');
  writeFileSync(
    secretsPath,
    JSON.stringify({
      UMAXICA_JUMP_PRIVATE_KEY_PEM,
      UMAXICA_JUMP_PRIVATE_KEY_KID: kid,
      UMAXICA_JUMP_PUBLIC_JWKS: jwks,
    }),
    { flag: 'wx', mode: 0o600 },
  );
  execFileSync('pnpm', ['exec', 'cf', 'deploy', '--mode', mode, '--secrets-file', secretsPath], {
    cwd: root,
    stdio: 'inherit',
  });
} finally {
  rmSync(scratch, { recursive: true, force: true });
}

// eslint-disable-next-line no-console -- metadata only, never key material.
console.log(JSON.stringify({ result: 'ok', mode, kid }));
