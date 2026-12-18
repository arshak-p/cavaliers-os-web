import { notFound } from "next/navigation";
import { pageLoaders } from "@/content/pages";
import type { PageContent } from "@/types/page";

/** Slugs of every templated page, for static generation and the sitemap. */
export function getPageSlugs(): string[] {
  return Object.keys(pageLoaders);
}

/** Loads one templated page by slug, or null if there is none. */
export async function findPage(slug: string): Promise<PageContent | null> {
  const load = pageLoaders[slug];
  if (!load) return null;
  return (await load()).page;
}

/** Same as findPage but ends in the 404 page. */
export async function getPage(slug: string): Promise<PageContent> {
  const page = await findPage(slug);
  if (!page) notFound();
  return page;
}
