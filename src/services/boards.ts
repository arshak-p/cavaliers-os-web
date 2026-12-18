import { companies } from "@/content/data/companies";
import { finderJobs } from "@/content/data/finderJobs";
import { finderTalent } from "@/content/data/finderTalent";
import { freelanceJobs } from "@/content/data/freelanceJobs";
import { jobs } from "@/content/data/jobs";
import type { Company, FinderJob, FinderTalent, FreelanceJob, Job } from "@/types/board";

export async function listJobs(): Promise<Job[]> {
  return jobs;
}

export async function listCompanies(): Promise<Company[]> {
  return companies;
}

export async function listFreelanceJobs(): Promise<FreelanceJob[]> {
  return freelanceJobs;
}

export async function listFinderTalent(): Promise<FinderTalent[]> {
  return finderTalent;
}

export async function listFinderJobs(): Promise<FinderJob[]> {
  return finderJobs;
}
