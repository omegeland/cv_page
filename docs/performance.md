# Performance budgets

The [Lighthouse workflow](../.github/workflows/lighthouse.yml) runs on pull
requests and pushes to `main`. It builds `out/`, serves it with clean URLs and
audits it with Lighthouse's default mobile preset, three runs per page,
asserting on the median. Settings are in
[`lighthouserc.cjs`](../lighthouserc.cjs). Reports are attached to the run as
the `lighthouse-reports` artifact.

The audit build sets `SITE_INDEXABLE=true` and a local `SITE_URL`, so SEO is not
failed by the intentional `noindex`. It is never deployed.

## Thresholds

| Check                                           | Limit         | On breach |
| ----------------------------------------------- | ------------- | --------- |
| Performance, Accessibility, Best Practices, SEO | at least 0.95 | fails     |
| Largest Contentful Paint                        | 2500 ms       | warns     |
| Cumulative Layout Shift                         | 0.1           | warns     |
| Script transfer size                            | 200 KiB       | warns     |

Budgets are warnings until they have stayed stable on `main`, for instance after
T11, T12 and T15 have merged. Then change `"warn"` to `"error"` in `budget()`.

## Baseline

Recorded 2026-12-21 on GitHub Actions (`ubuntu-latest`, Lighthouse 13.9.0), from
[run 50894844458](https://github.com/omegeland/cv_page/actions/runs/50894844458).
It predates the T11 SEO changes and the T12 content.

| Page                   | Perf | A11y | Best Pr. | SEO  | LCP     | CLS | TBT   | Script    |
| ---------------------- | ---- | ---- | -------- | ---- | ------- | --- | ----- | --------- |
| `/no`                  | 0.99 | 1.00 | 0.96     | 1.00 | 2161 ms | 0   | 25 ms | 147.8 KiB |
| `/en`                  | 0.99 | 1.00 | 0.96     | 1.00 | 2158 ms | 0   | 24 ms | 147.8 KiB |
| `/no/projects`         | 1.00 | 1.00 | 0.96     | 1.00 | 909 ms  | 0   | 24 ms | 153.8 KiB |
| `/no/projects/example` | 1.00 | 1.00 | 0.96     | 1.00 | 905 ms  | 0   | 21 ms | 153.8 KiB |

## Open findings

- `/favicon.ico` returns 404 on every page, which logs a console error and costs
  Best Practices 0.04. Owner: T11 (favicons and manifest).
- Home page LCP is about 340 ms under its budget. Owners of hero images or fonts
  (T12, T15) should watch it.

## Running locally

Chrome is required.

```sh
SITE_INDEXABLE=true SITE_URL=http://localhost:3014 pnpm build
npx -y @lhci/cli@0.18.0 autorun
```

Do not commit `.lighthouseci/`. On Windows the build may also log 404s for
`__next.*.txt` prefetch files; the Linux CI build does not.
