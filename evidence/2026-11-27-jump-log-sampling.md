# Jump production log sampling

Local verification for the production log sampling change from 10% to 100%.
Staging log sampling, trace sampling, and query-string redaction were unchanged.

- `pnpm run format:check`, `pnpm run lint:check`, and `pnpm run typecheck` passed.
- `pnpm run test` passed 2,133 tests across 23 files after updating the
  production observability contract assertion.
- No deployment was run. The live configuration was not verified.
