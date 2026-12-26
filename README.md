# Cavaliers OS

Marketing site, job and talent boards, and the employer and freelancer dashboards.
Built with Next.js (App Router), TypeScript and Tailwind CSS.

## Getting started

```bash
npm install
npm run dev
```

Open http://localhost:3000.

Other commands: `npm run build`, `npm run start`, `npm run lint`, `npm run typecheck`,
`npm test`, `npm run test:e2e` (add `PW_CHANNEL=chrome` to use your installed Chrome).

## Folders

- `app/` routes. Public pages are in `app/(pages)`, dashboards in `app/app`
- `components/` UI, layout and page sections (`components/sections`)
- `lib/api/` the fetch client and one file per resource in `endpoints/`
- `constants/` page copy and sample data
- `public/assets/` images (`team`, `people`, `partners`, `photos`) and the logo (`brand`)
- `hooks/`, `schemas/`, `types/`, `styles/`

## Environment

Copy `.env.example` to `.env.local`.

- `NEXT_PUBLIC_SITE_URL` public address of the site
- `NEXT_PUBLIC_API_BASE_URL` backend address. Leave it empty to run on sample data

See `docs/backend.md` for connecting the backend.

## SEO

Every page has its own title, description, canonical link and share image (`lib/seo.ts`).
Set `NEXT_PUBLIC_SITE_URL` to the real domain before going live, then submit
`/sitemap.xml` in Google Search Console.
