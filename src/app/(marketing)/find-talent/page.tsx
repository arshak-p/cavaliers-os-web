import type { Metadata } from "next";
import { TalentFinder } from "@/components/boards/TalentFinder";
import { listFinderJobs, listFinderTalent } from "@/services/boards";

export const metadata: Metadata = {
  title: "Find Talent",
  description:
    "Browse vetted freelancers by skill, rate and availability, or select one of your jobs to see freelancers ranked by fit score.",
};

export default async function FindTalentPage() {
  const [talent, jobs] = await Promise.all([listFinderTalent(), listFinderJobs()]);
  return (
    <div data-template="talent-finder" data-board>
      <TalentFinder talent={talent} jobs={jobs} />
    </div>
  );
}
