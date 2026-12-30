# Cavaliers OS

Marketing site, job and talent boards, and the employer and freelancer dashboards.
Built with Next.js (App Router), TypeScript and Tailwind CSS.

## Install and run

You need Node.js 22 or newer.

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Build

```bash
npm run build
npm run start
```

## Checks

| Command             | What it does  |
| ------------------- | ------------- |
| `npm run typecheck` | TypeScript    |
| `npm run lint`      | ESLint        |
| `npm test`          | Unit tests    |
| `npm run test:e2e`  | Browser tests |

The browser tests build the site first. Run `npx playwright install chromium` once, or set
`PW_CHANNEL=chrome` to use your installed Chrome.

## Deploy to Vercel

1. Push the code to your Git host.
2. In Vercel, choose **Add New > Project** and import the repository. Vercel detects Next.js, so
   keep the default build settings.
3. Add the environment variables below under **Settings > Environment Variables**.
4. Press **Deploy**. Add your domain under **Settings > Domains**.

## Environment variables

For local work, copy `.env.example` to `.env.local`.

| Name                       | Needed            | Value                                              |
| -------------------------- | ----------------- | -------------------------------------------------- |
| `NEXT_PUBLIC_SITE_URL`     | Yes, on live site | Public address of the site, with no trailing slash |
| `NEXT_PUBLIC_API_BASE_URL` | No                | Backend address. Leave empty to run on sample data |

Both are read at build time, so redeploy after changing them. They are visible in the browser:
never put a key or a secret in them. See `docs/backend.md` for connecting the backend.

## Folders

- `app/` routes. Public pages are in `app/(pages)`, dashboards in `app/app`
- `components/` UI, layout and page sections (`components/sections`)
- `lib/api/` the fetch client and one file per resource in `endpoints/`
- `constants/` page copy and sample data
- `public/assets/` images (`team`, `people`, `partners`, `photos`) and the logo (`brand`)
- `hooks/`, `schemas/`, `types/`, `styles/`

## SEO

Every page has its own title, description, canonical link and share image (`lib/seo.ts`).
Set `NEXT_PUBLIC_SITE_URL` to the real domain before going live, then submit
`/sitemap.xml` in Google Search Console.
