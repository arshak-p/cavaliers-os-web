# Quality and deployment

## Checks

| Command             | Covers                                                                                                             |
| ------------------- | ------------------------------------------------------------------------------------------------------------------ |
| `npm run lint`      | ESLint with Next, TypeScript, jsx-a11y and React rules                                                             |
| `npm run typecheck` | `tsc --noEmit` (strict, no `any`)                                                                                  |
| `npm run test`      | Vitest and React Testing Library (content, services, reducers, helpers, components)                                |
| `npm run build`     | Production build; every route is static                                                                            |
| `npm run test:e2e`  | Playwright: key pages, dialogs, 404, robots and sitemap, and a sweep of every sitemap page at 390, 768 and 1440 px |

The sweep (`tests/sweep.spec.ts`) fails on any horizontal overflow or console error.

## Audit results (Lighthouse, mobile, production build)

| Page                | Accessibility | Best practices | SEO |
| ------------------- | ------------- | -------------- | --- |
| `/`                 | 97            | 100            | 100 |
| `/jobs`             | 96            | 100            | 100 |
| `/get-started`      | 100           | 100            | 100 |
| `/freelancers/[id]` | 97 or higher  | 100            | 100 |
| `/app/employer/*`   | 90 or higher  | 100            | n/a |

Dashboards are deliberately `noindex` and disallowed in `robots.txt`, so their SEO score is not a target. Home LCP is about 0.6 s with no layout shift.

Known contrast notes: a few decorative or approved-design colours stay close to the reference (inactive step text that animates in, a yellow pill on green). The sage token was darkened from `#55834c` to `#4b7843` so small text reaches 4.5:1.

## Metadata

- `app/layout.tsx` sets `metadataBase`, title template, description and Open Graph defaults.
- Each templated page sets its own title and description from `content/pages`.
- `app/sitemap.ts` lists static routes, every templated slug, every project and every freelancer profile.
- `app/robots.ts` blocks `/app/` and `/dev/`.
- `app/not-found.tsx`, `app/error.tsx` and `app/global-error.tsx` handle missing pages and runtime errors.

## Deploying to Vercel

1. The account owner imports the repository in Vercel (framework preset: Next.js, defaults are correct).
2. Set `NEXT_PUBLIC_SITE_URL` to the final address (for example `https://www.client-domain.com`) for Production.
3. Add the domain under Project, Settings, Domains and create the DNS records Vercel shows at the domain registrar.
4. Redeploy so the sitemap and metadata use the final address.

Credentials stay with the account owner; nothing in the repository needs them.

## Connecting a backend

See "Connecting a backend" in `components.md`. Each service function in `src/services` is the single place to swap sample data for an API call.
