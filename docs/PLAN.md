# Personal CV and portfolio site: plan

Status: approved. Task specs live in `docs/tasks/T##.md`.

## 1. Goals and decisions

| Area | Decision |
|---|---|
| Purpose | CV site for recruiters now, growing into a personal portfolio. |
| Audience | Recruiters and hiring managers. Scannable in under a minute. |
| Stack | Next.js App Router, TypeScript (strict), Tailwind CSS 4, pnpm. |
| Delivery | Static export (`output: 'export'`). No backend, no database. |
| Languages | Norwegian (`no`) and English (`en`), with a language switcher. |
| Visual | Techy, dark-leaning. Dark by default, light theme via toggle. Exact direction decided in T00. |
| Contact | No email or phone on the site. Links to GitHub and LinkedIn, plus a CV PDF download. The owner's own PDF holds email and phone. |
| Domain | Bought later. Until then a free host URL with `noindex`. |
| Hosting | Undecided. Build stays host-agnostic. Decided in T16a. |
| Quality | CI: lint, types, content validation, unit tests, build, Playwright + axe, Lighthouse CI. |
| Not now | Blog, tag filtering/search, contact form, CMS, analytics. Architecture must not block them. |

## 2. Architecture

- **Static, server-first.** Server components by default. Client JS only for theme toggle, mobile nav, language switcher, small animations. `basePath` is configurable so GitHub Pages stays possible.
- **Content is data; components only render it.**
  - Structured content is JSON in `content/<locale>/`.
  - Each project is a folder with `meta.json`, `no.mdx`, `en.mdx`.
  - Zod schemas validate all content at build time. A content typo fails CI.
  - Typed loaders in `src/lib/content` are the only code that reads content files.
  - Dates are ISO partial dates (`2025-08`), formatted per locale at render time. An omitted end date means "present".
- **One config file.** `src/site.config.ts` holds site URL (from `SITE_URL`), indexing switch (`SITE_INDEXABLE`, off unless `true`), site name, locales, and the navigation list. Canonical URLs, hreflang, sitemap, robots, OG and JSON-LD all read the host from it. Never hardcode a host elsewhere.
- **i18n.** Routes are always locale-prefixed (`/no/...`, `/en/...`) via `generateStaticParams`. `/` is a small static redirect page with a `noscript` link. A tiny typed dictionary is used instead of a library, because `next-intl` middleware does not work with static export (record as ADR).
- **Design system.** Tokens are CSS variables exposed through Tailwind 4 `@theme`. A no-flash theme script runs before paint. `components/ui` primitives sit under `components/sections`. Fonts are self-hosted via `next/font`.
- **Accessibility.** Semantic landmarks, skip link, visible focus, `prefers-reduced-motion`, language levels as text, contrast checked in both themes.
- **SEO.** Per-locale metadata, canonical + hreflang, JSON-LD `Person`, sitemap, robots, generated OG images.

### Content model (frozen after T04)

- `profile`: name, title, short profile, photo, links (GitHub, LinkedIn, CV PDF per locale).
- `experience[]`, `education[]`: organisation, role/degree, start, end (optional), bullets.
- `skills[]`: groups of items. `languages[]`: name and level label.
- `volunteering[]`: same shape as experience.
- `project/meta.json`: `slug`, `title`, `summary`, `year`, `role`, `status`, `tags[]`, `links{repo,live,demo}`, `cover`, `featured`, `order`.
- `ui.json`: navigation and shared strings per locale.

### Routes

- `/` redirects to a locale.
- `/[locale]` home: hero, profile, experience, education, skills, featured projects, volunteering, contact.
- `/[locale]/projects` project index.
- `/[locale]/projects/[slug]` project detail (MDX).
- The CV timeline may later move to `/[locale]/cv`. Section components must work in both places.

## 3. Project structure

```
cv_page/
├─ AGENTS.md                # single source of rules; CLAUDE.md imports it
├─ content/
│  ├─ no/ en/               # profile, experience, education, skills, volunteering, ui
│  └─ projects/<slug>/      # meta.json, no.mdx, en.mdx
├─ public/                  # images, cv/*.pdf, favicons
├─ src/
│  ├─ site.config.ts
│  ├─ app/
│  │  ├─ page.tsx           # root redirect
│  │  ├─ [locale]/layout.tsx, page.tsx
│  │  ├─ [locale]/projects/page.tsx, [slug]/page.tsx
│  │  └─ sitemap.ts, robots.ts, not-found.tsx
│  ├─ components/
│  │  ├─ ui/                # Button, Card, Tag, Section, Heading, Container...
│  │  ├─ layout/            # Header, Footer, ThemeToggle, LocaleSwitcher, SkipLink
│  │  └─ sections/          # Hero, Experience, Education, Skills, Projects, Volunteering, Contact
│  ├─ lib/
│  │  ├─ content/           # zod schemas + typed loaders
│  │  ├─ i18n/              # locales, dictionary, helpers
│  │  └─ seo/               # metadata + JSON-LD builders
│  └─ styles/globals.css    # tokens + Tailwind
├─ tests/e2e/               # Playwright + axe
├─ scripts/                 # validate-content
├─ docs/                    # PLAN.md, adr/, content-guide.md, design/, tasks/, ci.md, performance.md, deploy.md, launch-checklist.md
└─ .github/                 # workflows/ci.yml, PR template
```

## 4. Parallel development (Claude Code and Codex)

- **Stub-first foundation.** T05 creates the page skeleton with a stub component and stub content for every section. Section tasks edit only files they own, so `page.tsx` and `globals.css` are not conflict hot spots.
- **Frozen contracts.** Content schemas (T04), `site.config.ts` (T04) and design tokens (T03) change only through a dedicated PR.
- **Task specs.** Each task is `docs/tasks/T##.md`: scope, owned paths, dependencies, acceptance criteria. Touch nothing outside owned paths.
- **Branches and worktrees.**
  - Branch: `claude/T07-experience`, `codex/T08-skills`.
  - Worktree outside the repo: `../cv_page.wt/T07` (short names for Windows path limits).
  - One port per worktree: `PORT=3007`.
  - pnpm's shared store keeps worktrees cheap.
- **Merging.** Small PRs, squash-merged, rebased on `main`, CI required. Dependency changes go in their own early PR so the lockfile does not conflict.
- **Suggested split.** Claude Code: foundation, design system, cross-cutting architecture. Codex: bounded tasks (sections, SEO, CI, tests). Either may take any task.

## 5. Tasks

| ID | Task | Depends on |
|---|---|---|
| T00 | Design direction | none |
| T01 | Scaffold and tooling | none |
| T02 | CI and repo hygiene | T01 |
| T03 | Tokens, theme, UI primitives | T00, T01 |
| T04 | Content model, i18n, site config | T01 |
| T05 | App shell and page skeleton | T03, T04 |
| T06 | Hero and About | T05 |
| T07 | Experience and Education | T05 |
| T08 | Skills and Languages | T05 |
| T09 | Projects index and detail pages | T05 |
| T10 | Volunteering, Contact, CV download | T05 |
| T11 | SEO | T04, T05 |
| T12 | Content and assets | T04 |
| T13 | E2E and accessibility tests | T02, T05 |
| T14 | Lighthouse CI and budgets | T02, T05 |
| T15 | Motion, responsive QA, print | T06 to T10 |
| T16a | Deploy to free URL, noindex | T02, T05, hosting choice |
| T16b | Custom domain, enable indexing | T16a, T17, domain bought |
| T17 | Launch checklist | T12, T13, T14, T15, T16a |

```
T01 ─┬─ T02 ─┬─ T13, T14, T16a
     │       │
     ├─ T04 ─┼─ T12 (content), T11 (SEO)
T00 ─┴─ T03 ─┴─ T05 ─┬─ T06 ┐
                      ├─ T07 │
                      ├─ T08 ├─ T15 ─ T17
                      ├─ T09 │
                      └─ T10 ┘
T16a ─ T17 ─ T16b (T16b also needs the domain; blocks nothing else)
```

Soft dependency: the Volunteering part of T10 reuses the `Timeline` from T07, so do it after T07 merges. The Contact part of T10 is independent.

## 6. Roadmap

1. **Phase 0, decisions:** T00 and content inventory.
2. **Phase 1, foundation:** T01, then T02, T03, T04 in parallel, then T05 (the only serial step).
3. **Phase 2, build (up to 8 parallel worktrees):** T06 to T14.
4. **Phase 3, launch:** T15, T16a, T17. T16b follows T17 once the domain is bought.

Critical path: T01, T04, T05, one section, T15, T17.

## 7. Open items and risks

| # | Item | Default until answered |
|---|---|---|
| 1 | The owner's CV PDF contains phone, home address and birth year. Files in `public/` are reachable by direct URL and can be indexed. | Owner decides before T12 publishes. With no answer the supplied PDF is used and T17 flags it. A version without address and birth year is advised. |
| 2 | An English PDF may be needed. | Norwegian PDF used for both locales. |
| 3 | App Launcher was built for Vizrt. BikeFit's repo is under `williamsaether`. | Owner confirms both may be shown publicly before T12 publishes them. |
| 4 | Route scheme. | Always-prefixed locales, `/` redirects. |
| 5 | Theme. | Dark default, light available. |
| 6 | English text. | Drafted from the Norwegian CV, owner reviews. |
| 7 | Analytics. | None. |
| 8 | Next.js and Tailwind versions and static-export behaviour. | Pinned and verified in T01. |
