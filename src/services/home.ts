import { homeContent } from "@/content/home";
import type { HomeContent } from "@/types/home";

/** Home page content. Pages read through this service so the source can move to a CMS or API later. */
export async function getHomeContent(): Promise<HomeContent> {
  return homeContent;
}
