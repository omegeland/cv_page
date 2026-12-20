# T16a: Deploy to the host's free URL (noindex)

**Depends on:** T02, T05, and a hosting decision by the owner
**Owns:** host config (for example `vercel.json` or a Pages workflow), `docs/deploy.md`
**Do not touch:** application source

## Scope
- Recommend a host (Vercel, Cloudflare Pages or GitHub Pages) with trade-offs; the owner decides. If GitHub Pages: set `basePath` through env and verify asset URLs.
- Deploy `out/` from `main`; preview deployments per PR where the host supports it.
- Set `SITE_URL` to the free URL and leave `SITE_INDEXABLE` unset so every page is `noindex` and robots disallows all.
- `docs/deploy.md`: how deploys work, env vars, how to roll back.

## Done when
- The site is live on the free URL, both locales load, assets resolve.
- Response confirms noindex (meta tag and robots).
- Owner has the link.
