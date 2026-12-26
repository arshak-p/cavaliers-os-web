import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import Image from "next/image";
import { RegistrationFlow } from "@/components/auth/registration-flow";
import { Container } from "@/components/layout/container";
import { registration } from "@/constants/registration";

export const metadata: Metadata = pageMetadata({
  title: "Get Started",
  description: "Create your Cavaliers OS account as a professional or as an organisation.",
  path: "/get-started",
});

export default function GetStartedPage() {
  return (
    <div data-template="registration">
      <section className="bg-cream pt-[150px] pb-20">
        <Container>
          <div className="grid items-stretch gap-14 lg:grid-cols-[1.1fr_.9fr]">
            <RegistrationFlow />
            <div className="relative hidden min-h-[640px] lg:block">
              <div className="absolute inset-0 overflow-hidden rounded-[32px] bg-[#cfdcc9]">
                <Image
                  src="/assets/images/people/p3.jpg"
                  alt=""
                  fill
                  priority
                  sizes="480px"
                  className="object-cover"
                />
              </div>
              <div className="bg-green text-cream absolute bottom-[60px] left-0 rounded-[18px] px-5 py-4 shadow-xl">
                <div className="text-xs font-semibold tracking-[0.1em] text-[#C9D6C3] uppercase">
                  {registration.float.label}
                </div>
                <div className="text-lg font-semibold">{registration.float.value}</div>
              </div>
            </div>
          </div>
        </Container>
      </section>
    </div>
  );
}
