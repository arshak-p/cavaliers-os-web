import { Reveal } from "@/animations/Reveal";
import { cn } from "@/lib/cn";
import type { StepsBlock as StepsData } from "@/types/page";
import { BlockHead, RichText } from "./shared";

const cols: Record<number, string> = {
  2: "lg:grid-cols-2",
  3: "lg:grid-cols-3",
  4: "lg:grid-cols-4",
  5: "lg:grid-cols-5",
  6: "lg:grid-cols-6",
};

/** Numbered steps joined by a line (reference: .steps). */
export function StepsBlock({ block }: { block: StepsData }) {
  const ring = block.tone === "cream" ? "shadow-[0_0_0_8px_#F8F5E9]" : "shadow-[0_0_0_8px_#fff]";
  return (
    <>
      <BlockHead header={block} tone={block.tone} className="mb-14" withActions />
      <Reveal
        stagger
        className={cn("relative grid gap-5", cols[block.steps.length] ?? "lg:grid-cols-4")}
      >
        <div
          aria-hidden="true"
          className="bg-line absolute top-[27px] right-0 left-0 hidden h-0.5 lg:block"
        />
        {block.steps.map((s) => (
          <div key={s.num + s.title} className="relative">
            <div
              className={cn(
                "bg-green text-yellow relative z-[1] flex size-14 items-center justify-center rounded-full text-[17px] font-semibold",
                ring,
              )}
            >
              {s.num}
            </div>
            <h3 className="text-green m-0 mt-6 text-xl font-semibold tracking-[-0.015em]">
              {s.title}
            </h3>
            {s.text && (
              <p className="text-muted m-0 mt-2 text-[15px] leading-[1.6]">
                <RichText text={s.text} />
              </p>
            )}
          </div>
        ))}
      </Reveal>
    </>
  );
}
