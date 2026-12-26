import { Button } from "@/components/ui/button";
import { Container } from "@/components/layout/container";
import { Heading } from "@/components/ui/heading";
import { cn } from "@/lib/utils";
import type { NetworkContent } from "@/types/home";

// Talent network: seven specialisation groups with their roles as chips
export const NetworkSection = ({ content }: { content: NetworkContent }) => {
  return (
    <section aria-labelledby="network-title" className="bg-white py-16 sm:py-24">
      <Container>
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between lg:gap-16">
          <div className="min-w-0 flex-1 pt-[18px]">
            <span id="network-title" className="sr-only">
              {content.heading}
            </span>
            <Heading lines={[content.heading]} accent={false} className="text-section" />
          </div>
          <div className="flex flex-none flex-wrap gap-3 lg:flex-nowrap">
            <Button href={content.buttons[0].href} variant="green" magnetic>
              {content.buttons[0].label}
            </Button>
            <Button href={content.buttons[1].href} variant="outline" magnetic>
              {content.buttons[1].label}
            </Button>
          </div>
        </div>
        <ul className="m-0 mt-14 grid list-none gap-5 p-0 sm:grid-cols-2 lg:grid-cols-4">
          {content.groups.map((group, i) => (
            <li
              key={group.title}
              className={cn(
                "border-line hover:border-green rounded-[26px] border bg-white p-6 transition-[border-color,transform,translate,scale,rotate,box-shadow] duration-500 hover:-translate-y-1 hover:shadow-[0_30px_50px_-34px_rgba(11,82,36,.45)] sm:p-[27px]",
                i === 0 && "lg:col-span-2",
              )}
            >
              <div className="flex items-baseline justify-between gap-4">
                <h3 className="text-green m-0 text-[22px] leading-[1.27] font-semibold tracking-[-0.01em]">
                  {group.title}
                </h3>
                <span className="text-sage text-[13px] whitespace-nowrap">{group.count}</span>
              </div>
              <ul className="m-0 mt-[18px] flex list-none flex-wrap gap-2 p-0">
                {group.roles.map((role) => (
                  <li
                    key={role}
                    className="border-line text-green bg-cream hover:bg-green rounded-full border px-3.5 py-[4.5px] text-[13px] leading-[19px] transition-colors hover:text-white"
                  >
                    {role}
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
};
