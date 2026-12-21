# Continuous integration

The [CI workflow](../.github/workflows/ci.yml) runs on pull requests to any
branch, including stacked PRs, and on pushes to `main`. Its **Verify CV site**
job reads Node from `.nvmrc` and pnpm from `packageManager` in `package.json`.
It caches the pnpm store using `pnpm-lock.yaml`.

To reproduce the job locally, use those versions and run each command in order.

```sh
pnpm install --frozen-lockfile
pnpm lint
pnpm typecheck
pnpm test
pnpm run --if-present validate:content
pnpm build
```

Content validation skips until T04 adds the script. Once present, a validation
failure fails the job. T13 and T14 will each build their own `out/` in
`e2e.yml` and `lighthouse.yml`, respectively.

## Protect main

The repository owner can apply these settings after **Verify CV site** has
passed once so GitHub can offer it as a required check.

1. Under **Settings → General → Pull Requests**, enable **Allow squash merging**
   and disable **Allow merge commits** and **Allow rebase merging**.
2. Open **Settings → Branches → Add classic branch protection rule**. Set the
   branch name pattern to `main`, or edit the existing rule for `main`.
3. Enable **Require a pull request before merging** and **Require status checks
   to pass before merging**. Search for and select **Verify CV site** from
   GitHub Actions.
4. Enable **Require branches to be up to date before merging** and save the
   rule. Rebase stale branches on `main` and wait for CI to pass again before
   squash merging.
