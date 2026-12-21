# SEO and static hosting

Set the deployment variables before `pnpm build`. The export contains the
final URLs and indexing rules, so changing any of them requires a rebuild.

- `SITE_URL` supplies the origin (scheme, host and optional port) through
  `siteConfig.siteUrl`. Any path, query or fragment is ignored.
- Leave `BASE_PATH` unset for root hosting. For a subdirectory, set it to
  the mount point with a leading slash and no trailing slash, such as `/cv`.
  Serve the contents of `out/` at that mount point.
- Only `SITE_INDEXABLE=true` enables indexing and advertises the sitemap
  in `robots.txt`. Otherwise pages use `noindex` and robots disallows all.
  Next.js always marks the static 404 page as `noindex`.

With `SITE_URL=https://portfolio.example` and `BASE_PATH=/cv`, the English
project index has canonical URL `https://portfolio.example/cv/en/projects`.
Its Norwegian and `x-default` links both point to
`https://portfolio.example/cv/no/projects`. The sitemap lists the translated
pages and omits the root redirect and error page.

Each locale home page includes a Schema.org Person with the profile's name,
job title, social links and canonical URL. All pages in that locale share
a build-generated `/<locale>/og.png` card. Serve PNG files as `image/png`.

For subdirectory hosting, crawlers look for `robots.txt` at the origin root.
Coordinate root rules with the host owner. The exported file's default
`Disallow: /` would block the entire origin if installed there. Indexing
directives do not restrict access to public assets such as CV downloads.
