# cf CLI migration

- `pnpm exec cf migrate --dry-run` (cf 1.4.0) reported one required item:
  custom-domain route review. `cf migrate` then wrote `cloudflare.config.ts`
  but stopped because it chose the Vite bundler (Hono detected) and
  `vite.config.ts` (Vite Plus) has no plugins array.
- Removed the added `@cloudflare/vite-plugin`; added `wrangler.config.ts`
  (Wrangler bundler: `assetsDirectory: ./public`, dev `127.0.0.1:5209`).
  Resolved the TODO: `domains: ["jump.umaxica.net"]` matches the old custom-domain route.
- Scripts: `cloudflare:check` = `cf deploy --dry-run`, `cloudflare:dev` = `cf dev`.
- `pnpm run cloudflare:check` passed: 283.80 KiB / gzip 69.33 KiB, production bindings
  (limiter 600/60, ASSETS, version metadata, ENVIRONMENT production, ORIGIN jump.umaxica.net).
- `pnpm exec cf deploy --dry-run --mode staging` passed with ENVIRONMENT staging.
- `pnpm run cloudflare:dev`: ready on 127.0.0.1:5209; `GET /` 400, `GET /favicon.ico` 200.
- `format:check`, `lint:check`, `typecheck` passed; `test` passed 2,133 tests in 23 files;
  `knip` clean.
- No real deploy. `wrangler.jsonc` kept; config guard tests still read it.
