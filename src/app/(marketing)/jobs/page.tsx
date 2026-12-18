import type { Metadata } from "next";
import { JobBoard } from "@/components/boards/JobBoard";
import { listJobs } from "@/services/boards";

export const metadata: Metadata = {
  title: "Job Board",
  description:
    "Find open roles from reviewed companies across Africa and global markets, with salary bands shown whenever employers share them.",
};

export default async function JobsPage() {
  const jobs = await listJobs();
  return (
    <div data-template="job-board" data-board>
      <JobBoard jobs={jobs} />
    </div>
  );
}
