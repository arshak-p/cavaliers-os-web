import { talent, topTalentIds } from "@/content/data/talent";
import type { TalentProfile } from "@/types/directory";

export async function listTalent(): Promise<TalentProfile[]> {
  return talent;
}

/** The highest-rated professionals, in display order. */
export async function listTopTalent(): Promise<TalentProfile[]> {
  return topTalentIds.flatMap((id) => talent.filter((t) => t.id === id));
}

export async function getTalent(id: string): Promise<TalentProfile | null> {
  return talent.find((t) => t.id === id) ?? null;
}
