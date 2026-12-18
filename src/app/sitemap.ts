import type { MetadataRoute } from "next";
import { SITE_URL, STATIC_ROUTES } from "@/lib/site";
import { listFreelancerIds } from "@/services/freelancers";
import { getPageSlugs } from "@/services/pages";
import { getProjectSlugs } from "@/services/projects";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const paths = [
    ...STATIC_ROUTES,
    ...getPageSlugs().map((s) => `/${s}`),
    ...getProjectSlugs().map((s) => `/projects/${s}`),
    ...(await listFreelancerIds()).map((id) => `/freelancers/${id}`),
  ];
  return [...new Set(paths)].map((path) => ({
    url: `${SITE_URL}${path === "/" ? "" : path}`,
    priority: path === "/" ? 1 : 0.7,
  }));
}
