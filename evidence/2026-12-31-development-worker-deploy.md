# Development Worker deploy

- Added `development` to `JumpEnvironment` (staging `typ` pair) and a
  `development` mode in `cloudflare.config.ts`: the logged-in operator
  account (ID not recorded; the repository is public), Worker `umaxica-apps-edge-jump`,
  custom domain `jump.gravice.net`, limiter namespace `520902`.
- Before deploy: `cf workers list` had no `umaxica-apps-edge-jump`; `cf dns records list
  -z gravice.net` had no `jump` record.
- `pnpm exec cf deploy --dry-run --mode development` passed (283.90 KiB / gzip 69.35 KiB).
- `pnpm exec cf deploy --mode development` succeeded: version
  `4cf91a55-de55-4e03-9e48-29b9a494b37a`, trigger `jump.gravice.net (custom domain)`.
- `curl https://jump.gravice.net/`: 404 Jump page; `/favicon.ico`: 200;
  `/?rt=a.b.c`: 400 with `no-store` and the security headers.
- Signing secret, kid and public JWKS are not set yet, so signed redirects cannot work.
- `format:check`, `lint:check`, `typecheck` passed; `test` passed 2,134 tests.
