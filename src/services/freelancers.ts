import { freelancerProfiles } from "@/content/data/freelancerProfiles";
import type { FreelancerProfile } from "@/types/profile";

export async function listFreelancerIds(): Promise<string[]> {
  return freelancerProfiles.map((p) => p.id);
}

export async function getFreelancerProfile(id: string): Promise<FreelancerProfile | undefined> {
  return freelancerProfiles.find((p) => p.id === id);
}

/** Up to `limit` other freelancers: the same category first, then the rest. */
export async function getSimilarFreelancers(
  profile: FreelancerProfile,
  limit = 3,
): Promise<FreelancerProfile[]> {
  const others = freelancerProfiles.filter((p) => p.id !== profile.id);
  const same = others.filter((p) => p.category === profile.category);
  const rest = others.filter((p) => p.category !== profile.category);
  return [...same, ...rest].slice(0, limit);
}
