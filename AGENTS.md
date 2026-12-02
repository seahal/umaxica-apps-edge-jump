# Edge Jump

Jump is a stateless Hono redirect Worker. Use the signed redirect contract and approved
source-to-destination mappings in `README.md` when changing request handling.

## Development and verification

- Use pnpm for dependencies and task execution, including Vite Plus. Run scripts as
  `pnpm run <script>` and local binaries as `pnpm exec <binary>`. Do not use npm, Yarn or Corepack.
- Install with `pnpm install --frozen-lockfile` in CI. Use `pnpm install` when intentionally
  updating the lockfile. Keep implementation limited to the current requirement.
- Before handoff run `pnpm run format:check`, `pnpm run lint:check`, `pnpm run typecheck`
  and `pnpm run test`. The test suite also checks evidence layout.

## Evidence

When retaining a check, record the actual command, result and useful identifiers in flat
`evidence/YYYY-MM-DD-<topic>.md` with a lowercase hyphenated topic. Summarize large output.
For a blocked check, record what was observed and why it stopped.
