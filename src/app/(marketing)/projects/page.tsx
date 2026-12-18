import type { Metadata } from "next";
import { Container } from "@/components/layout/Container";
import { ProjectCard } from "@/components/projects/ProjectCard";
import { listProjects } from "@/services/projects";

export const metadata: Metadata = {
  title: "Industry Projects",
  description: "Industry-ready projects in AI, data and engineering with live expert guidance.",
};

export default async function ProjectsPage() {
  const projects = await listProjects();
  return (
    <div data-template="project-catalogue">
      <section className="bg-cream pt-[150px] pb-16">
        <Container>
          <h1 className="text-green text-display m-0 max-w-[900px]">
            Build end-to-end projects based on real business problems
          </h1>
        </Container>
      </section>
      <section id="catalogue" className="bg-white py-16">
        <Container>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {projects.map((p) => (
              <ProjectCard key={p.slug} project={p} />
            ))}
          </div>
        </Container>
      </section>
    </div>
  );
}
