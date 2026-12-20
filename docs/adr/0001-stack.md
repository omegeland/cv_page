# ADR 0001 — Static Next.js scaffold

Accepted for T01.

Use the App Router with strict TypeScript and CSS-first Tailwind. A static
export keeps hosting independent of a Node server. The default route is a
placeholder until the app shell task.

## Versions

- Node 24.24.0 (LTS), pnpm 12.30.1
- Next.js and eslint-config-next 16.5.3, React and React DOM 19.3.1
- TypeScript 6.0.3, @types/node 24.19.5, @types/react 19.3.4,
  @types/react-dom 19.3.0
- Tailwind CSS and @tailwindcss/postcss 4.3.5, PostCSS 8.5.23
- ESLint 9.39.5, eslint-plugin-jsx-a11y 6.10.2, Prettier 3.10.3,
  Vitest 5.1.2

Next.js uses the stable npm release at setup. ESLint 9 is deprecated but
is the newest major supported by the accessibility plugin's peer range.
Revisit when the plugin supports ESLint 10. Run lint separately from build.

## Static hosting

- [Static exports](https://nextjs.org/docs/app/guides/static-exports) produce
  `out/` with `pnpm build`. Server components render at build time. Enumerate
  dynamic routes with `generateStaticParams`. Avoid request-time APIs,
  server redirects and rewrites. The host must resolve clean URLs to the
  corresponding HTML files.
- [basePath](https://nextjs.org/docs/app/api-reference/config/next-config-js/basePath)
  is compiled into the bundles. Leave `BASE_PATH` unset for root hosting or
  set it to a prefix such as `/cv` without a trailing slash and rebuild.
  Next Link adds the prefix automatically. Include it explicitly for local
  image sources and plain asset URLs.
- [Unoptimized images](https://nextjs.org/docs/app/api-reference/components/image#unoptimized)
  ship as supplied. Prepare appropriately sized files before publishing.
- Use the [Tailwind PostCSS plugin](https://tailwindcss.com/docs/installation/framework-guides/nextjs)
  and import Tailwind in the global stylesheet.
