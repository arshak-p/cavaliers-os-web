import {
  dashboardRecords,
  employerThreads,
  employerUser,
  freelancerThreads,
  freelancerUser,
} from "@/content/data/dashboard";
import type { WorkspaceData, WorkspaceKind } from "@/types/dashboard";

/**
 * Records for one workspace. Today they come from sample data; a backend call replaces the body
 * and the pages stay the same.
 */
export async function getWorkspace(kind: WorkspaceKind): Promise<WorkspaceData> {
  return kind === "employer"
    ? { kind, user: employerUser, records: dashboardRecords, threads: employerThreads }
    : { kind, user: freelancerUser, records: dashboardRecords, threads: freelancerThreads };
}
