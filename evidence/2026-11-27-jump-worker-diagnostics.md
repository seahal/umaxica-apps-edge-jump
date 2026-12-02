# Jump production diagnostics

- `curl` against `https://jump.umaxica.net/health.json` returned 200 (CF Ray `a61140b70ef9293d-NRT`). Jump's `/.well-known/jwks.json` also returned 200 and advertised `jump-prod-2026-11-14-ps256-b9126160` (CF Ray `a61140b79f7e4eaa-NRT`).
- Two `curl` requests to `https://visa.umaxica.app/.well-known/jwks.json` returned 502. This was observed from the diagnostic client, not from within the Worker.
- `pnpm exec wrangler tail umaxica-apps-edge-jump --format json` captured a synthetic malformed-request probe with HTTP 400, Worker outcome `ok`, and no retained structured diagnostic event. This does not establish the original request's outcome.
- The supplied RT expired at 21:44:38 JST. It was not replayed. The original request was not verified against persisted logs.
- A network-enabled `curl` to `jump.umaxica.app/health.json` could not resolve the hostname. The repository's configured custom domain is `jump.umaxica.net`.
- `pnpm run format:check`, `pnpm run lint:check`, `pnpm run typecheck`, and `pnpm run test` passed. Unit suite: 2,133 tests across 23 files.
