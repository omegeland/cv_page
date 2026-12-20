# T01: Scaffold and tooling

**Depends on:** none
**Owns:** repo root config, `package.json`, `pnpm-lock.yaml`, `.nvmrc`, `AGENTS.md`, `CLAUDE.md`, `src/` skeleton, `.gitignore`, `docs/adr/0001-stack.md`
**Do not touch:** `docs/PLAN.md`, `docs/tasks/`

## Goal
A building, linting, testable empty Next.js app that every other task can branch from.

## Scope
- Next.js (latest stable, App Router) with `output: 'export'`, `images.unoptimized: true` (the Next image optimiser is unavailable with static export), and `basePath` read from an env var (empty by default).
- TypeScript `strict: true`, path alias `@/*` to `src/*`.
- Tailwind CSS 4 (CSS-first config).
- ESLint with `eslint-config-next` and jsx-a11y rules, Prettier, `pnpm` scripts: `dev`, `build`, `lint`, `typecheck`, `test`, `format`.
- Vitest configured with one trivial passing test.
- pnpm as package manager, Node version pinned in `.nvmrc` and `engines`.
- Create the empty folder skeleton from `docs/PLAN.md` section 3 (with `.gitkeep` where needed).
- `AGENTS.md`: stack, commands, folder rules, owned-path rule, frozen contracts, worktree/branch conventions. `CLAUDE.md` contains only `@AGENTS.md`.
- Pin versions and note in `docs/adr/0001-stack.md` the actual versions chosen and any static-export caveats found.

## Done when
- `pnpm install && pnpm lint && pnpm typecheck && pnpm test && pnpm build` all pass; `out/` is produced.
- `pnpm dev` serves a placeholder page.
