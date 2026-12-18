/** Public origin of the site. Set NEXT_PUBLIC_SITE_URL in the host's environment (for example on Vercel). */
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000").replace(
  /\/$/,
  "",
);

export const SITE_NAME = "Cavaliers OS";
export const SITE_DESCRIPTION =
  "Hire vetted talent, find freelance work and manage your team in one place.";

/** Routes that have their own page file, not a templated slug. */
export const STATIC_ROUTES = [
  "/",
  "/companies",
  "/find-talent",
  "/get-started",
  "/jobs",
  "/projects",
];
