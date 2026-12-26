import { projectsPage, type ProjectsPageContent } from "@/constants/data/projects-page";
import { projects } from "@/constants/projects";
import type { Project } from "@/types/project";

// Order of the catalogue page
const CATALOGUE_ORDER = [
  "ai-customer-support-agent",
  "retail-sales-bi-dashboard",
  "job-board-platform",
  "enterprise-document-intelligence",
  "customer-churn-analytics",
  "cicd-cloud-deployment",
  "multi-agent-business-automation",
  "fintech-data-pipeline",
  "security-log-monitoring",
  "predictive-analytics-platform",
  "computer-vision-inspection",
  "cloud-recommendation-system",
];

// Page copy, filter options, plans and FAQ for /projects
async function getProjectsPage(): Promise<ProjectsPageContent> {
  return projectsPage;
}

// Every project, in catalogue order
async function listProjects(): Promise<Project[]> {
  return [...projects].sort(
    (a, b) => CATALOGUE_ORDER.indexOf(a.slug) - CATALOGUE_ORDER.indexOf(b.slug),
  );
}

async function findProject(slug: string): Promise<Project | null> {
  return projects.find((p) => p.slug === slug) ?? null;
}

// Other projects in the same area, for the "More... projects" row
async function listRelatedProjects(project: Project, limit = 2): Promise<Project[]> {
  return projects.filter((p) => p.area === project.area && p.slug !== project.slug).slice(0, limit);
}

function getProjectSlugs(): string[] {
  return projects.map((p) => p.slug);
}

export const projectsApi = {
  getProjectsPage,
  listProjects,
  findProject,
  listRelatedProjects,
  getProjectSlugs,
};
