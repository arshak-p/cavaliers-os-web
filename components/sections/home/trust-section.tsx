import { Button } from "@/components/ui/button";
import { Container } from "@/components/layout/container";
import { Glyph } from "@/components/ui/glyph";
import { Heading } from "@/components/ui/heading";
import type { GlyphName } from "@/constants/glyphs";
import { cn } from "@/lib/utils";
import type { TrustContent } from "@/types/home";

const GLYPHS: GlyphName[] = [
  "shortlist",
  "file",
  "userCheck",
  "globe",
  "lock",
  "sparkle",
  "clipboard",
];

// Trust, safety and compliance: seven principles on a dark green band (three above, four below)
export const TrustSection = ({ content }: { content: TrustContent }) => {
  return (
    <section aria-labelledby="trust-title" className="bg-green text-cream py-16 sm:py-24">
      <Container>
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-[700px] pt-[18px]">
            <span id="trust-title" className="sr-only">
              {content.heading}
            </span>
            <Heading
              lines={[content.heading]}
              accent={false}
              tone="cream"
              className="text-section"
            />
          </div>
          <Button href={content.cta.href} variant="yellow" magnetic>
            {content.cta.label}
          </Button>
        </div>
        <ul className="m-0 mt-12 grid list-none gap-5 p-0 sm:grid-cols-2 lg:grid-cols-12">
          {content.items.map((item, i) => (
            <li
              key={item.num}
              className={cn(
                "group hover:border-yellow border-cream/16 rounded-[26px] border bg-white/6 p-6 transition-[border-color,transform,translate,scale,rotate,box-shadow] duration-500 hover:-translate-y-2 hover:shadow-[0_34px_60px_-30px_rgba(0,0,0,.45)] sm:p-[29px]",
                i < 3 ? "lg:col-span-4" : "lg:col-span-3",
              )}
            >
              <div className="flex items-start justify-between">
                <span className="bg-yellow/14 text-yellow flex size-12 items-center justify-center rounded-2xl transition-transform duration-600 group-hover:scale-110 group-hover:-rotate-[10deg]">
                  <Glyph name={GLYPHS[i]} />
                </span>
                <span className="text-[13px] text-[#B7C9B2]">{item.num}</span>
              </div>
              <h3 className="m-0 mt-5 text-[20px] leading-[1.3] font-semibold">{item.title}</h3>
              <p className="m-0 mt-2.5 text-[15px] leading-[1.55] text-[#C9D6C3]">{item.text}</p>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
};
