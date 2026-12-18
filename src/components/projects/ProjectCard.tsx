import Link from "next/link";
import type { Project } from "@/types/project";

/** Catalogue card for one project. */
export function ProjectCard({ project }: { project: Project }) {
  const { thumb } = project;
  return (
    <Link
      href={`/projects/${project.slug}`}
      className="border-line group flex flex-col overflow-hidden rounded-[22px] border bg-white transition-[transform,box-shadow] duration-300 hover:-translate-y-1 hover:shadow-[0_18px_40px_-22px_rgba(11,82,36,0.35)]"
    >
      <div
        className="relative flex min-h-[190px] flex-col justify-between p-5 text-white"
        style={{ background: thumb.background }}
      >
        <span className="self-start rounded-full bg-white/15 px-3 py-1 text-[11px] font-semibold tracking-[0.1em]">
          {thumb.level}
        </span>
        <div className="text-[19px] leading-[1.2] font-semibold">{thumb.title}</div>
        <div className="flex flex-wrap gap-1.5">
          {thumb.flow.map((f) => (
            <i key={f} className="rounded-lg bg-white/12 px-2.5 py-1 text-[11.5px] not-italic">
              {f}
            </i>
          ))}
        </div>
      </div>
      <div className="flex flex-1 flex-col gap-2.5 p-[22px]">
        <small className="text-sage text-xs font-semibold">
          {project.area} · {project.spec}
        </small>
        <b className="text-green text-lg leading-[1.25] font-semibold">{project.title}</b>
        <p className="text-muted m-0 text-[14.5px] leading-[1.5]">{project.summary}</p>
        <span className="text-muted text-[13px]">Industry: {project.industry}</span>
        <div className="flex flex-wrap gap-1.5">
          {project.tools.map((t) => (
            <i
              key={t}
              className="bg-cream text-green rounded-full px-2.5 py-1 text-xs font-medium not-italic"
            >
              {t}
            </i>
          ))}
        </div>
        <div className="border-line text-green mt-auto flex items-center justify-between border-t pt-3.5 text-xs font-semibold tracking-[0.08em]">
          <span className="text-muted">PROJECT</span>
          <b>VIEW PROJECT →</b>
        </div>
      </div>
    </Link>
  );
}
