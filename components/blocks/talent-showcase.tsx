import { Reveal } from "@/components/animations/reveal";
import { Avatar } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { talentApi } from "@/lib/api/endpoints/talent";
import type { TalentShowcaseBlock } from "@/types/page";
import { BlockHead } from "./shared";

// Cards for a handful of verified professionals, read through the talent service
export const TalentShowcase = async ({ block }: { block: TalentShowcaseBlock }) => {
  const people = (
    await Promise.all(
      block.people.map(async (p) => ({ extra: p, profile: await talentApi.getTalent(p.id) })),
    )
  ).flatMap((x) => (x.profile ? [{ ...x, profile: x.profile }] : []));
  return (
    <>
      <BlockHead header={block} tone={block.tone} className="mb-12" withActions />
      <Reveal stagger className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {people.map(({ extra, profile: t }) => (
          <article
            key={t.id}
            className="border-line flex flex-col gap-4 rounded-[22px] border bg-white p-6"
          >
            <div className="flex items-center gap-3.5">
              <Avatar name={t.name} size={48} />
              <div className="min-w-0 flex-1">
                <b className="text-green block text-[17px] font-semibold">{t.name}</b>
                <small className="text-muted">{t.role}</small>
              </div>
              <span
                className={cn(
                  "rounded-full px-3 py-1 text-xs font-semibold",
                  t.availability === "Available now"
                    ? "bg-green text-white"
                    : "bg-cream text-green",
                )}
              >
                {t.availability}
              </span>
            </div>
            <div className="text-muted grid gap-1 text-[13.5px]">
              <span>
                {t.location} · {extra.timezone}
              </span>
              <span>
                {t.years}+ years · {t.level}
              </span>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {t.skills.map((s) => (
                <span
                  key={s}
                  className="bg-cream text-green rounded-full px-3 py-1 text-[12.5px] font-medium"
                >
                  {s}
                </span>
              ))}
            </div>
            <div className="border-line flex items-center gap-3 border-y py-3 text-[13.5px]">
              {extra.links.map((l) => (
                <span key={l} className="text-sage font-semibold">
                  {l}
                </span>
              ))}
              <em className="text-green ml-auto font-semibold not-italic">{t.rate}</em>
            </div>
            <div className="text-sage flex flex-wrap gap-3 text-[12.5px] font-semibold">
              {extra.verifications.map((v) => (
                <span key={v}>✓ {v}</span>
              ))}
            </div>
            <div className="mt-auto flex flex-wrap gap-2">
              <Button href={`/freelancers/${t.id}`} size="sm">
                View Profile
              </Button>
              <Button href="/post-job" variant="yellow" size="sm">
                Match to a job
              </Button>
            </div>
          </article>
        ))}
      </Reveal>
      {block.footnote && (
        <p className="text-muted m-0 mt-6 text-center text-[13.5px] italic">{block.footnote}</p>
      )}
    </>
  );
};
