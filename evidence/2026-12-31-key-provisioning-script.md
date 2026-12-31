# Key provisioning script

- Added `pnpm run keys:provision -- development` (`scripts/provision-jump-key.mjs`)
  for the operator PC. No key was generated on this machine.
- The development case of `cloudflare.config.ts` declares
  `UMAXICA_JUMP_PRIVATE_KEY_PEM`, `UMAXICA_JUMP_PRIVATE_KEY_KID` and
  `UMAXICA_JUMP_PUBLIC_JWKS` as `bindings.secret()`; the script uploads all three
  with `cf deploy --secrets-file` and writes nothing to the repository.
- The account ID was removed from the config; `cf` uses the logged-in account.
- `cf deploy --dry-run --mode development`: passed without a secrets file; with a
  dummy three-key file (non-key placeholder values) all three were listed as hidden secrets.
- `node scripts/provision-jump-key.mjs bogus`: usage message, exit 2.
- The operator PC already installed the dev key: `cf workers secrets list` shows the
  three secrets; `https://jump.gravice.net/.well-known/jwks.json` serves one public
  RSA-3072 PS256 key, kid `jump-dev-2026-12-31-ps256-39c0da13`, without private
  fields and different from the production key; `/health.json` reports OK.
- Staging is not wired yet (no secret declarations or origin in its case).
