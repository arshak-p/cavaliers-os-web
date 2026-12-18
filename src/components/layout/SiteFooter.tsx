import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { Heading } from "@/components/ui/Heading";
import { Icon } from "@/components/ui/Icon";
import { LogoMark } from "@/components/ui/LogoMark";
import {
  footerAbout,
  footerBottom,
  footerBrand,
  footerColumns,
  footerCta,
  footerWhat,
} from "@/content/footer";
import { Container } from "./Container";
import { FooterWordmark } from "./FooterWordmark";
import { NewsletterForm } from "./NewsletterForm";

const rule = "border-b border-white/[0.14]";
const columnLink =
  "block py-1.5 text-sm text-[#BDBDBD] transition hover:translate-x-1 hover:text-yellow";

/** Black footer (reference: footer with the #0A0A0A override): CTA, about, facts, link columns, wordmark, legal. */
export function SiteFooter() {
  return (
    <footer className="relative overflow-hidden bg-[#0A0A0A] pt-[72px] pb-10 text-[#BDBDBD]">
      <Container>
        <div className={`flex flex-wrap items-end justify-between gap-10 pb-[60px] ${rule}`}>
          <Heading
            lines={[footerCta.heading]}
            tone="cream"
            accent={false}
            className="max-w-[700px] text-white"
          />
          <div className="flex flex-wrap gap-3">
            {footerCta.buttons.map((b) => (
              <Button
                key={b.href}
                href={b.href}
                variant={b.variant === "y" ? "yellow" : "ghost"}
                magnetic
              >
                {b.label}
              </Button>
            ))}
          </div>
        </div>

        <div
          className={`grid items-start gap-[30px] py-[50px] min-[861px]:grid-cols-2 min-[861px]:gap-20 ${rule}`}
        >
          <h2 className="m-0 text-[clamp(30px,3.2vw,44px)] leading-[1.08] font-semibold tracking-[-0.035em] text-white">
            {footerAbout.heading}
          </h2>
          <div className="flex flex-col gap-3.5 pt-1.5">
            {footerAbout.contact.map((c) => {
              const inner = (
                <>
                  <Icon name={c.icon} size={20} className="text-yellow" /> {c.label}
                </>
              );
              return c.href ? (
                <a
                  key={c.label}
                  href={c.href}
                  className="hover:text-yellow flex items-center gap-3 text-[17px] font-medium text-white transition"
                >
                  {inner}
                </a>
              ) : (
                <span key={c.label} className="flex items-center gap-3 text-[15px] text-[#A8A8A8]">
                  {inner}
                </span>
              );
            })}
          </div>
        </div>

        <div
          className={`grid items-start gap-[30px] py-[50px] min-[861px]:grid-cols-2 min-[861px]:gap-20 ${rule}`}
        >
          <div>
            <div className="text-yellow text-[13px] font-semibold tracking-[0.12em]">
              {footerWhat.label}
            </div>
            <p className="m-0 mt-[18px] text-[17px] leading-[1.7] text-[#D6D6D6]">
              {footerWhat.body}
            </p>
          </div>
          <dl className="m-0 grid gap-x-5 gap-y-1 text-[15.5px] leading-normal min-[861px]:grid-cols-[150px_1fr] min-[861px]:gap-y-3.5">
            {footerWhat.facts.map((f) => (
              <div key={f.key} className="contents">
                <dt className="mt-2.5 font-semibold text-white min-[861px]:mt-0">{f.key}</dt>
                <dd className="m-0 text-[#BDBDBD]">
                  {f.links.length
                    ? f.links.map((l, i) => (
                        <span key={l.href}>
                          {i > 0 && " · "}
                          <Link
                            href={l.href}
                            className="decoration-yellow/60 hover:text-yellow text-white underline underline-offset-4 transition"
                          >
                            {l.label}
                          </Link>
                        </span>
                      ))
                    : f.value}
                </dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="grid gap-x-10 gap-y-14 py-[60px] max-[760px]:grid-cols-2 min-[761px]:grid-cols-4">
          <div className="col-span-full max-w-[560px]">
            <Link href="/" aria-label="Cavaliers OS home" className="flex items-center gap-3">
              <LogoMark variant="light" width={44} />
              <span className="text-2xl font-medium text-white">cavaliers os</span>
            </Link>
            <p className="m-0 mt-[18px] max-w-[300px] text-[14.5px] leading-[1.6]">{footerBrand}</p>
            <NewsletterForm />
          </div>
          {footerColumns.map((col) => (
            <nav key={col.title} aria-label={col.title}>
              <h3 className="text-yellow m-0 mb-3.5 text-[13px] font-semibold tracking-[0.12em] whitespace-nowrap uppercase">
                {col.title}
              </h3>
              {col.links.map((l) => (
                <Link key={l.href + l.label} href={l.href} className={columnLink}>
                  {l.label}
                </Link>
              ))}
            </nav>
          ))}
        </div>

        <FooterWordmark text="cavaliers os" />

        <div className="flex flex-wrap justify-between gap-5 border-t border-white/[0.14] pt-[26px] text-[13.5px]">
          <span>{footerBottom.copyright}</span>
          <span className="flex gap-[22px]">
            {footerBottom.legal.map((l) => (
              <Link key={l.href} href={l.href} className="hover:text-yellow transition">
                {l.label}
              </Link>
            ))}
          </span>
        </div>
      </Container>
    </footer>
  );
}
