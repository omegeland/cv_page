# Task specs

Read `docs/PLAN.md` and `AGENTS.md` (once T01 exists) before starting any task.

## Rules for every task

- Work on your own branch and worktree: `<agent>/T##-short-name`, worktree at `../cv_page.wt/T##`, own port (`PORT=30##`).
- Edit only the paths listed under **Owns**. If you need a change elsewhere, stop and report it instead of making it.
- Frozen contracts: content schemas, `site.config.ts`, design tokens. Changing them needs a dedicated PR.
- Do not add dependencies unless the spec says so. If you must, put the change in its own early PR.
- Before opening a PR: `pnpm lint`, `pnpm typecheck`, `pnpm test`, `pnpm build` all pass (once T01/T02 exist).
- Small PRs, squash-merged, rebased on `main`.

## Index

| ID | Task | Depends on |
|---|---|---|
| [T00](T00-design-direction.md) | Design direction | none |
| [T01](T01-scaffold.md) | Scaffold and tooling | none |
| [T02](T02-ci.md) | CI and repo hygiene | T01 |
| [T03](T03-tokens-ui.md) | Tokens, theme, UI primitives | T00, T01 |
| [T04](T04-content-i18n.md) | Content model, i18n, site config | T01 |
| [T05](T05-app-shell.md) | App shell and page skeleton | T03, T04 |
| [T06](T06-hero-about.md) | Hero and About | T05 |
| [T07](T07-experience-education.md) | Experience and Education | T05 |
| [T08](T08-skills-languages.md) | Skills and Languages | T05 |
| [T09](T09-projects.md) | Projects index and detail | T05 |
| [T10](T10-volunteering-contact.md) | Volunteering, Contact, CV download | T05 |
| [T11](T11-seo.md) | SEO | T04, T05 |
| [T12](T12-content.md) | Content and assets | T04 |
| [T13](T13-e2e-a11y.md) | E2E and accessibility tests | T02, T05 |
| [T14](T14-lighthouse.md) | Lighthouse CI and budgets | T02, T05 |
| [T15](T15-polish.md) | Motion, responsive QA, print | T06 to T10 |
| [T16a](T16a-deploy-free-url.md) | Deploy to free URL, noindex | T02, T05, hosting choice |
| [T16b](T16b-custom-domain.md) | Custom domain, enable indexing | T16a, T17, domain bought |
| [T17](T17-launch-checklist.md) | Launch checklist | T12, T13, T14, T15, T16a |
