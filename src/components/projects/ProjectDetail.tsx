"use client";

import * as Tabs from "@radix-ui/react-tabs";
import Link from "next/link";
import { PageIcon } from "@/components/blocks/shared";
import { Button } from "@/components/ui/Button";
import type { OverviewSection, Project } from "@/types/project";

const check = (
  <svg
    width="18"
    height="18"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2.4"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
    className="text-sage mt-0.5 flex-none"
  >
    <path d="M20 6 9 17l-5-5" />
  </svg>
);

function CheckList({ items }: { items: string[] }) {
  return (
    <ul className="m-0 mt-4 grid list-none gap-2.5 p-0">
      {items.map((i) => (
        <li key={i} className="flex gap-2.5 text-[15.5px] leading-[1.5]">
          {check}
          {i}
        </li>
      ))}
    </ul>
  );
}

function Section({ s }: { s: OverviewSection }) {
  return (
    <div className="mt-9 first:mt-0">
      <h2 className="text-green m-0 text-[26px] font-semibold tracking-[-0.02em]">{s.title}</h2>
      {s.kind === "list" ? (
        <CheckList items={s.items} />
      ) : (
        <div className="border-line bg-cream mt-5 rounded-[22px] border p-6">
          <div className="flex flex-wrap items-stretch gap-2.5">
            {s.nodes.map((n, i) => (
              <div key={n.name} className="flex items-center gap-2.5">
                <div
                  className={`rounded-2xl border px-4 py-3 ${n.key ? "bg-green border-green text-white" : "border-line bg-white"}`}
                >
                  <small className={`block text-[11px] ${n.key ? "text-yellow" : "text-sage"}`}>
                    {n.step}
                  </small>
                  <b className="text-[15px] font-semibold">{n.name}</b>
                </div>
                {i < s.nodes.length - 1 && (
                  <span aria-hidden="true" className="text-sage">
                    →
                  </span>
                )}
              </div>
            ))}
          </div>
          <div className="mt-4 flex flex-wrap gap-2">
            {s.ops.map((o) => (
              <span
                key={o}
                className="border-line text-green rounded-full border bg-white px-3 py-1 text-[13px] font-medium"
              >
                {o}
              </span>
            ))}
          </div>
          <p className="text-muted m-0 mt-3 text-[13.5px]">{s.caption}</p>
        </div>
      )}
    </div>
  );
}

const triggerClass =
  "text-muted data-[state=active]:bg-green cursor-pointer rounded-full px-5 py-2.5 text-[15px] font-semibold transition-colors data-[state=active]:text-white";

/** Detail page body for one project: tabs, instructor and the membership panel. */
export function ProjectDetail({ project }: { project: Project }) {
  const m = project.membership;
  const [overview, prereq, plan] = project.tabs;
  return (
    <div className="grid items-start gap-12 lg:grid-cols-[1.35fr_0.65fr]">
      <div>
        <Link href="/projects#catalogue" className="text-sage text-sm font-semibold">
          ← Back to Projects
        </Link>
        <div className="mt-5 flex flex-wrap gap-2">
          {project.tags.map((t) => (
            <span
              key={t}
              className="bg-cream text-green rounded-full px-3.5 py-1.5 text-[13px] font-semibold"
            >
              {t}
            </span>
          ))}
        </div>
        <h1 className="text-green text-title mt-5 mb-0">{project.title}</h1>
        <p className="text-lead text-muted mt-[18px] max-w-[680px]">{project.lead}</p>
        <div className="text-muted mt-6 flex flex-wrap gap-x-6 gap-y-2 text-[14.5px]">
          {project.meta.map((x) => (
            <span key={x.text} className="inline-flex items-center gap-2">
              <PageIcon name={x.icon ?? undefined} size={18} className="text-sage" />
              {x.text}
            </span>
          ))}
        </div>
        <div className="mt-5 flex flex-wrap gap-2">
          {project.tools.map((t) => (
            <span
              key={t}
              className="border-line text-green rounded-full border px-3.5 py-1.5 text-[13.5px] font-medium"
            >
              {t}
            </span>
          ))}
        </div>

        <Tabs.Root defaultValue="overview" className="mt-10">
          <Tabs.List
            aria-label="Project details"
            className="bg-cream border-line inline-flex flex-wrap gap-1 rounded-full border p-1.5"
          >
            <Tabs.Trigger value="overview" className={triggerClass}>
              {overview}
            </Tabs.Trigger>
            <Tabs.Trigger value="prereq" className={triggerClass}>
              {prereq}
            </Tabs.Trigger>
            <Tabs.Trigger value="plan" className={triggerClass}>
              {plan}
            </Tabs.Trigger>
          </Tabs.List>
          <Tabs.Content value="overview" className="mt-8">
            {project.overview.map((s) => (
              <Section key={s.title} s={s} />
            ))}
          </Tabs.Content>
          <Tabs.Content value="prereq" className="mt-8">
            <h2 className="text-green m-0 text-[26px] font-semibold">
              {project.prerequisites.title}
            </h2>
            <CheckList items={project.prerequisites.items} />
          </Tabs.Content>
          <Tabs.Content value="plan" className="mt-8">
            <h2 className="text-green m-0 text-[26px] font-semibold">{project.plan.title}</h2>
            <ol className="m-0 mt-5 grid list-none gap-2.5 p-0">
              {project.plan.steps.map((s) => (
                <li
                  key={s.num}
                  className="border-line flex items-center gap-4 rounded-2xl border bg-white px-5 py-4"
                >
                  <i className="bg-green text-yellow grid size-9 flex-none place-items-center rounded-full text-[13px] font-semibold not-italic">
                    {s.num}
                  </i>
                  <span className="text-green flex-1 font-medium">{s.title}</span>
                  <small className="text-muted">{s.sessions}</small>
                </li>
              ))}
            </ol>
          </Tabs.Content>
        </Tabs.Root>

        <div className="border-line mt-10 flex items-center gap-4 rounded-[22px] border bg-white p-5">
          <div className="bg-green text-yellow grid size-14 flex-none place-items-center rounded-full text-lg font-semibold">
            {project.instructor.initials}
          </div>
          <div className="flex-1">
            <small className="text-sage text-[11px] font-semibold tracking-[0.1em]">
              PROJECT INSTRUCTOR
            </small>
            <b className="text-green block text-lg">{project.instructor.name}</b>
            <p className="text-muted m-0 text-[13.5px]">{project.instructor.role}</p>
          </div>
          <em className="bg-cream text-green rounded-full px-3 py-1.5 text-xs font-semibold not-italic">
            {project.instructor.experience}
          </em>
        </div>
      </div>

      <aside className="border-line overflow-hidden rounded-[26px] border bg-white lg:sticky lg:top-[120px]">
        <pre className="bg-green text-cream m-0 overflow-x-auto p-6 text-[13px] leading-[1.7] whitespace-pre-wrap">
          <RichCode text={project.code} />
        </pre>
        <div className="p-7">
          <h3 className="text-green m-0 text-[22px] font-semibold">{m.title}</h3>
          <p className="text-muted mt-2.5 mb-0 text-[15px] leading-[1.55]">{m.text}</p>
          <div className="text-green mt-5 flex items-end gap-1.5">
            <b className="text-[40px] leading-none font-semibold tracking-[-0.03em]">{m.price}</b>
            <span className="text-muted pb-1 text-sm">{m.per}</span>
          </div>
          <Button href={m.cta.href} variant="green" arrow className="mt-5 w-full justify-between">
            {m.cta.label}
          </Button>
          <Link href={m.alt.href} className="text-sage mt-3.5 block text-sm font-semibold">
            {m.alt.label}
          </Link>
          <dl className="border-line m-0 mt-6 grid gap-0 border-t">
            {project.facts.map((f) => (
              <div
                key={f.label}
                className="border-line flex justify-between border-b py-3 text-[14.5px] last:border-b-0"
              >
                <dt className="text-muted">{f.label}</dt>
                <dd className="text-green m-0 font-semibold">{f.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </aside>
    </div>
  );
}

/** Code panel text where **words** are highlighted. */
function RichCode({ text }: { text: string }) {
  return (
    <code>
      {text.split("**").map((chunk, i) =>
        i % 2 === 1 ? (
          <b key={i} className="text-yellow">
            {chunk}
          </b>
        ) : (
          chunk
        ),
      )}
    </code>
  );
}
