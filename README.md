# CV and portfolio

A bilingual (Norwegian and English) CV site that will grow into a personal
portfolio. It is a static site with no backend or database.

Built with Next.js (App Router), TypeScript and Tailwind CSS. Content lives in
JSON and MDX files, separate from the components that render it.

Not deployed yet.

## Getting started

You need Node 24.24.0 (see `.nvmrc`) and pnpm 12.30.1.

```sh
pnpm install
pnpm dev
```

Open http://localhost:3000.

With another Node version installed, run the pinned tools through `npx`:

```sh
npx -y -p node@24.24.0 -p pnpm@12.30.1 -c "pnpm install && pnpm dev"
```

## Commands

| Command                 | What it does                              |
| ----------------------- | ----------------------------------------- |
| `pnpm dev`              | Start the development server              |
| `pnpm build`            | Validate content and export to `out/`     |
| `pnpm validate:content` | Check content files and referenced assets |
| `pnpm lint`             | Run ESLint                                |
| `pnpm typecheck`        | Type-check with TypeScript                |
| `pnpm test`             | Run unit tests                            |
| `pnpm test:e2e`         | Run browser and accessibility tests       |
| `pnpm format`           | Format with Prettier                      |

Before the first `pnpm test:e2e`, install the browser with
`pnpm exec playwright install chromium`. The tests run against `out/`, so
build first.

## Editing content

Text is under `content/no/` and `content/en/`. Each project has a folder in
`content/projects/`. Images and downloads go in `public/`. See the
[content guide](docs/content-guide.md).

This repository is public. Do not commit phone numbers, email addresses, home
addresses or birth years, including inside PDFs.

## Build settings

Set these before `pnpm build`. See [SEO and static hosting](docs/seo.md).

| Variable         | Purpose                                      | Default                 |
| ---------------- | -------------------------------------------- | ----------------------- |
| `SITE_URL`       | Origin used in canonical and sharing links   | `http://localhost:3000` |
| `SITE_INDEXABLE` | Set to `true` to let search engines index    | off                     |
| `BASE_PATH`      | Subdirectory to host under, such as `/cv`    | empty                   |

## Project layout

```
content/         text and projects
public/          images, CV downloads, icons
src/app/         routes
src/components/  ui primitives, layout, page sections
src/lib/         content loading, i18n, SEO
tests/e2e/       browser tests
docs/            plan, task specs, decisions
```

## Checks

Pull requests run three workflows: [verify](.github/workflows/ci.yml) (lint,
types, unit tests, build), [end to end](.github/workflows/e2e.yml) (Playwright
and axe) and [Lighthouse](.github/workflows/lighthouse.yml) (see
[performance budgets](docs/performance.md)).

## Contributing

Work is split into tasks that can run in parallel in separate Git worktrees.
Read [AGENTS.md](AGENTS.md), the [plan](docs/PLAN.md) and the
[task specs](docs/tasks/README.md) before changing anything.
