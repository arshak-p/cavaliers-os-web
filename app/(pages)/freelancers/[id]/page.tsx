import type { Metadata } from "next";
import { JsonLd } from "@/components/seo/json-ld";
import { breadcrumbSchema, pageMetadata } from "@/lib/seo";
import Link from "next/link";
import { notFound } from "next/navigation";
import { FreelancerProfileView } from "@/components/profile/freelancer-profile-view";
import { boardsApi } from "@/lib/api/endpoints/boards";
import { freelancersApi } from "@/lib/api/endpoints/freelancers";

interface PageProps {
  params: Promise<{ id: string }>;
}

export const dynamicParams = false;

export async function generateStaticParams() {
  return (await freelancersApi.listFreelancerIds()).map((id) => ({ id }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { id } = await params;
  const profile = await freelancersApi.getFreelancerProfile(id);
  if (!profile) return {};
  return pageMetadata({
    title: `${profile.name} · ${profile.role}`,
    description: profile.bio,
    path: `/freelancers/${id}`,
  });
}

export default async function FreelancerPage({ params }: PageProps) {
  const { id } = await params;
  const profile = await freelancersApi.getFreelancerProfile(id);
  if (!profile) notFound();
  const [similar, jobs] = await Promise.all([
    freelancersApi.getSimilarFreelancers(profile),
    boardsApi.listFinderJobs(),
  ]);
  return (
    <div data-template="freelancer-profile" data-board>
      <JsonLd
        data={breadcrumbSchema([
          { name: "Find Talent", path: "/find-talent" },
          { name: profile.name, path: `/freelancers/${id}` },
        ])}
      />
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
