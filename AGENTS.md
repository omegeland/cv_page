# Working on the CV site

Read `docs/PLAN.md`, `docs/tasks/README.md` and the assigned task before editing.
Only edit paths in that task's **Owns** list. Stop and report any required
change elsewhere. Leave other tasks to their owners.

## Stack and commands

Use the Node version in `.nvmrc` and pnpm version in `package.json`.
Run `pnpm install`, then `pnpm dev` for local development. Use `pnpm format`
for Prettier and review the diff for unrelated edits. Before a PR run
`pnpm lint`, `pnpm typecheck`, `pnpm test` and `pnpm build`.
The Next.js App Router builds a static site in `out/`. Set `BASE_PATH`
before building for subdirectory hosting. Keep components server-first,
use strict TypeScript and import from `src/` via `@/*`.

## Folder conventions

- Keep routes in `src/app`, reusable primitives in `src/components/ui`,
  navigation and shared layout in `src/components/layout` and CV sections
  in `src/components/sections`.
- Keep Tailwind 4 styles and tokens in `src/styles/globals.css`.
- Store JSON and project MDX under `content/`. Only typed loaders in
  `src/lib/content` may read those files. Keep locale helpers in
  `src/lib/i18n` and metadata builders in `src/lib/seo`.
- Put static assets in `public/`, unit tests beside source as `*.test.ts`
  or `*.test.tsx`, browser tests in `tests/e2e/` and scripts in `scripts/`.
- Once established, design tokens, content schemas and `src/site.config.ts`
  are frozen contracts. Changes require a dedicated PR.

## Branches and worktrees

Use `<agent>/T##-short-name` in `../cv_page.wt/T##` with `PORT=30##`
(for example, T01 uses 3001). Rebase on main and keep PRs small.
Add dependencies only when specified, in a separate early PR.
Require passing CI and squash merges.
