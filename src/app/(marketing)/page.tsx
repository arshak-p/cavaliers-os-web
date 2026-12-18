import type { Metadata } from "next";
import { CaseStudiesSection } from "@/components/sections/home/CaseStudiesSection";
import { FaqSection } from "@/components/sections/home/FaqSection";
import { FinalCtaSection } from "@/components/sections/home/FinalCtaSection";
import { GetStartedSection } from "@/components/sections/home/GetStartedSection";
import { HeroSection } from "@/components/sections/home/HeroSection";
import { InsightsSection } from "@/components/sections/home/InsightsSection";
import { NeedsSection } from "@/components/sections/home/NeedsSection";
import { NetworkSection } from "@/components/sections/home/NetworkSection";
import { NumbersSection } from "@/components/sections/home/NumbersSection";
import { ProblemFinder } from "@/components/sections/home/ProblemFinder";
import { ProcessSection } from "@/components/sections/home/ProcessSection";
import { ServicesSection } from "@/components/sections/home/ServicesSection";
import { SolutionsSection } from "@/components/sections/home/SolutionsSection";
import { SupportedBySection } from "@/components/sections/home/SupportedBySection";
import { TeamSection } from "@/components/sections/home/TeamSection";
import { TechTalentSection } from "@/components/sections/home/TechTalentSection";
import { TestimonialsSection } from "@/components/sections/home/TestimonialsSection";
import { TrustSection } from "@/components/sections/home/TrustSection";
import { TrustedBySection } from "@/components/sections/home/TrustedBySection";
import { VettingSection } from "@/components/sections/home/VettingSection";
import { getHomeContent } from "@/services/home";

export const metadata: Metadata = {
  title: "Cavaliers OS | Hire the right people and manage your team in one place",
  description:
    "Cavaliers OS connects the people, opportunities and tools you need: specialist talent recruitment, freelancers, global employment and workforce management.",
};

export default async function HomePage() {
  const content = await getHomeContent();
  return (
    <>
      <HeroSection content={content.hero} />
      <TrustedBySection content={content.trusted} />
      <NeedsSection content={content.needs} />
      <ProblemFinder content={content.problems} />
      <SolutionsSection content={content.solutions} />
      <NumbersSection content={content.numbers} />
      <TechTalentSection content={content.tech} />
      <ProcessSection content={content.process} />
      <VettingSection content={content.vetting} />
      <ServicesSection content={content.services} />
      <NetworkSection content={content.network} />
      <TeamSection content={content.team} />
      <TestimonialsSection content={content.testimonials} />
      <CaseStudiesSection content={content.cases} />
      <TrustSection content={content.trust} />
      <SupportedBySection content={content.supported} />
      <GetStartedSection content={content.form} />
      <FaqSection content={content.faq} />
      <InsightsSection content={content.insights} />
      <FinalCtaSection content={content.finalCta} />
    </>
  );
}
