import { projects } from "@/content/projects";
import type { Project } from "@/types/project";

/** Every project, in catalogue order. */
export async function listProjects(): Promise<Project[]> {
  return projects;
}

export async function findProject(slug: string): Promise<Project | null> {
  return projects.find((p) => p.slug === slug) ?? null;
}

/** Other projects in the same area, for the "More ... projects" row. */
export async function listRelatedProjects(project: Project, limit = 2): Promise<Project[]> {
  return projects.filter((p) => p.area === project.area && p.slug !== project.slug).slice(0, limit);
}

export function getProjectSlugs(): string[] {
  return projects.map((p) => p.slug);
}
