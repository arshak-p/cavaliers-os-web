import { listFreelanceJobs } from "@/services/boards";
import type { FreelanceBoardBlock } from "@/types/page";
import { FreelanceBoard } from "./FreelanceBoard";

/** Reads the sample projects through the service and hands them to the client board. */
export async function FreelanceBoardSection({ block }: { block: FreelanceBoardBlock }) {
  const jobs = await listFreelanceJobs();
  return <FreelanceBoard block={block} jobs={jobs} />;
}
