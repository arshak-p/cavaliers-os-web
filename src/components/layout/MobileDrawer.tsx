import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { ChevronDown } from "@/components/ui/Icon";
import { drawerLinks, drawerSections, getStartedLink } from "@/content/navigation";
import { cn } from "@/lib/cn";

/** Full-screen mobile menu: accordion sections, then plain links (reference: #drawer). */
export function MobileDrawer({ open, onNavigate }: { open: boolean; onNavigate: () => void }) {
  return (
    <div
      id="mobile-drawer"
      aria-hidden={!open}
      inert={!open}
      className={cn(
        "ease-brand fixed inset-0 z-[78] overflow-auto bg-white px-6 pt-[110px] pb-10 transition-[transform,visibility] duration-700 min-[1061px]:hidden",
        open ? "visible translate-y-0" : "invisible -translate-y-full",
      )}
    >
      {drawerSections.map((section) => (
        <details key={section.title} className="group border-line border-b">
          <summary className="text-green flex cursor-pointer list-none items-center justify-between py-[18px] text-[22px] font-semibold [&::-webkit-details-marker]:hidden">
            {section.title}
            <ChevronDown size={18} className="transition-transform group-open:rotate-180" />
          </summary>
          <div className="pb-4">
            {section.links.map((l) => (
              <Link
                key={l.href + l.label}
                href={l.href}
                onClick={onNavigate}
                className="block py-2 text-base text-[#2E3B30]"
              >
                {l.label}
              </Link>
            ))}
          </div>
        </details>
      ))}
      {drawerLinks.map((l) => (
        <Link
          key={l.href}
          href={l.href}
          onClick={onNavigate}
          className="border-line text-green block border-b py-[18px] text-[22px] font-semibold"
        >
          {l.label}
        </Link>
      ))}
      <div className="mt-7">
        <Button href={getStartedLink.href} onClick={onNavigate}>
          {getStartedLink.label}
        </Button>
      </div>
    </div>
  );
}
