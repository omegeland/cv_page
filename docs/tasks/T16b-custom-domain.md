# T16b: Custom domain and enabling indexing

**Depends on:** T16a, T17 sign-off, domain purchased by the owner
**Owns:** DNS notes, `SITE_URL` and indexing env values, `docs/deploy.md` updates
**Do not touch:** application source (the host comes from `site.config.ts`)

## Scope
- Attach the domain on the host, configure DNS, HTTPS, and a redirect between `www` and the apex domain (pick one canonical).
- Set `SITE_URL` to the domain and `SITE_INDEXABLE=true` only after the launch checklist (T17) is signed off.
- Redirect the old free URL to the domain if the host allows it.
- Submit the sitemap to Google Search Console and Bing Webmaster Tools (owner account).
- Verify canonical, hreflang, sitemap, OG and JSON-LD all show the new host.

## Done when
- Canonical URLs everywhere use the domain; the free URL redirects or stays noindex.
- HTTPS valid; sitemap submitted.
