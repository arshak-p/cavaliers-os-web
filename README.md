# Cavaliers OS frontend

Next.js (App Router) and TypeScript (strict) rebuild of the Cavaliers OS marketing site and its two demo dashboards.
The approved design lives in `/reference` (static HTML, `site.css`, `site.js`, `img/`). It is **read-only**: never edit or ship it.

## Setup

```bash
npm install
npm run dev        # http://localhost:3000
```

## Scripts

| Script                            | What it does                                              |
| --------------------------------- | --------------------------------------------------------- |
| `npm run dev` / `build` / `start` | Next.js dev server, production build, production server   |
| `npm run lint`                    | ESLint (next, typescript, jsx-a11y rules)                 |
| `npm run typecheck`               | `tsc --noEmit`                                            |
| `npm run test`                    | Vitest and React Testing Library unit tests               |
| `npm run test:e2e`                | Playwright end-to-end tests (desktop 1440 and mobile 390) |
|                                   | Set `PW_CHANNEL=chrome` to use an installed Chrome        |
| `npm run format`                  | Prettier                                                  |

A Husky pre-commit hook runs lint-staged (ESLint and Prettier on staged files).

## Structure

```
src/
  app/            routes only (thin pages)
  components/     ui (primitives), layout, sections, dashboard
  features/       feature modules (jobs, talent, projects ...)
  animations/     GSAP and Lenis hooks and wrappers
  content/        page copy as typed data
  data/           mock data
  services/       data access (mock now, real API later)
  lib/            utilities (cn, fetcher, formatters)
  hooks/ types/ styles/
public/images/
docs/             routes.md, components.md, animations.md
tests/            Playwright e2e
reference/        approved static design (read-only)
```

## Conventions

- Design tokens are CSS variables in `src/styles/globals.css`, mapped into the Tailwind theme. Use token names (`bg-green`, `text-muted`), never raw hex values.
- Server Components by default; add `"use client"` only for interaction.
- Copy lives in `src/content`, not in JSX. Pages read data through `src/services`, never from `src/data` directly.
- Headings carry no full stops. The second line of a coloured heading is brand yellow.
- `img/p4.jpg` (blue-shirt photo) must never be referenced.

## Environment

| Variable               | Purpose                                                            |
| ---------------------- | ------------------------------------------------------------------ |
| `NEXT_PUBLIC_SITE_URL` | Public origin, used for the sitemap, robots and canonical metadata |

See `.env.example`. No secrets are needed yet because every page reads sample data through `src/services`.

## Docs

- [Route table](docs/routes.md)
- [Templates](docs/templates.md)
- [Components](docs/components.md), including how to connect a backend
- [Animations](docs/animations.md)
- [Quality and deployment](docs/quality.md)
