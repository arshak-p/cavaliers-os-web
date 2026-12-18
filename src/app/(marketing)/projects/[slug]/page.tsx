import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Container } from "@/components/layout/Container";
import { ProjectCard } from "@/components/projects/ProjectCard";
import { ProjectDetail } from "@/components/projects/ProjectDetail";
import { findProject, getProjectSlugs, listRelatedProjects } from "@/services/projects";

interface Params {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return getProjectSlugs().map((slug) => ({ slug }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const project = await findProject(slug);
  if (!project) return {};
  return { title: project.title, description: project.lead };
}

export default async function ProjectPage({ params }: Params) {
  const { slug } = await params;
  const project = await findProject(slug);
  if (!project) notFound();
  const related = await listRelatedProjects(project);
  return (
    <div data-template="project-detail">
      <section className="bg-white pt-[150px] pb-20">
        <Container>
          <ProjectDetail project={project} />
        </Container>
      </section>
      {related.length > 0 && (
        <section className="bg-cream py-24">
          <Container>
            <h2 className="text-green text-title m-0 mb-10">More {project.area} projects</h2>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((p) => (
                <ProjectCard key={p.slug} project={p} />
              ))}
            </div>
          </Container>
        </section>
      )}
    </div>
  );
}
