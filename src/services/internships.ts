import { internships } from "@/content/data/internships";
import type { Internship } from "@/types/directory";

export async function listInternships(): Promise<Internship[]> {
  return internships;
}
