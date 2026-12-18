import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { FreelancerProfileView } from "@/components/profile/FreelancerProfileView";
import { listFinderJobs } from "@/services/boards";
import {
  getFreelancerProfile,
  getSimilarFreelancers,
  listFreelancerIds,
} from "@/services/freelancers";

interface PageProps {
  params: Promise<{ id: string }>;
}

export const dynamicParams = false;

export async function generateStaticParams() {
  return (await listFreelancerIds()).map((id) => ({ id }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { id } = await params;
  const profile = await getFreelancerProfile(id);
  if (!profile) return {};
  return {
    title: `${profile.name} · ${profile.role}`,
    description: profile.bio,
  };
}

export default async function FreelancerPage({ params }: PageProps) {
  const { id } = await params;
  const profile = await getFreelancerProfile(id);
  if (!profile) notFound();
  const [similar, jobs] = await Promise.all([getSimilarFreelancers(profile), listFinderJobs()]);
  return (
    <div data-template="freelancer-profile" data-board>
      <section className="pf">
        <div className="wrap">
          <div className="crumb">
            <Link href="/">Home</Link> <span>/</span> <Link href="/find-talent">Find Talent</Link>{" "}
            <span>/</span> <b>{profile.name}</b>
          </div>
          <FreelancerProfileView profile={profile} similar={similar} jobs={jobs} />
        </div>
      </section>
    </div>
  );
}
