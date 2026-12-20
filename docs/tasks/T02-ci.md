# T02: CI and repo hygiene

**Depends on:** T01
**Owns:** `.github/`, `docs/ci.md`
**Do not touch:** application source

## Goal
Every PR is automatically checked, so parallel agent work cannot silently break `main`.

## Scope
- GitHub Actions workflow `ci.yml` on pull requests and pushes to `main`: install (pnpm, cached), lint, typecheck, test, content validation (script is added in T04; make the step conditional until it exists), build.
- E2E (T13) and Lighthouse (T14) run in their own workflow files (`e2e.yml`, `lighthouse.yml`), each building `out/` itself, so they never edit `ci.yml`.
- PR template: what changed, task ID, owned paths respected, checklist.
- `docs/ci.md`: how to enable branch protection (require CI, require up-to-date branch, squash merge only). The repo owner applies it in GitHub settings.

## Done when
- A test PR runs CI to green.
- Branch protection steps are documented.
