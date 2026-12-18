"use client";

import type { ComponentType } from "react";
import type { WorkspaceKind } from "@/types/dashboard";
import { AiSupport } from "./views/AiSupport";
import { EmployerContracts } from "./views/EmployerContracts";
import { EmployerDashboard } from "./views/EmployerDashboard";
import { FindTalent } from "./views/FindTalent";
import { FindWork } from "./views/FindWork";
import { FreelancerContract } from "./views/FreelancerContract";
import { FreelancerDashboard } from "./views/FreelancerDashboard";
import { Messages } from "./views/Messages";
import { MyJobs } from "./views/MyJobs";
import { Payments } from "./views/Payments";
import { PostJob } from "./views/PostJob";
import { Profile } from "./views/Profile";
import { Proposals } from "./views/Proposals";
import { Security } from "./views/Security";
import { Team } from "./views/Team";
import { Wallet } from "./views/Wallet";
import { Workspaces } from "./views/Workspaces";

const VIEWS: Record<WorkspaceKind, Record<string, ComponentType>> = {
  employer: {
    dashboard: EmployerDashboard,
    post: PostJob,
    jobs: MyJobs,
    talent: FindTalent,
    contracts: EmployerContracts,
    messages: Messages,
    payments: Payments,
    team: Team,
    security: Security,
  },
  freelancer: {
    dashboard: FreelancerDashboard,
    jobs: FindWork,
    proposals: Proposals,
    contracts: FreelancerContract,
    messages: Messages,
    wallet: Wallet,
    profile: Profile,
    workspaces: Workspaces,
    ai: AiSupport,
    security: Security,
  },
};

export function WorkspaceView({ kind, view }: { kind: WorkspaceKind; view: string }) {
  const View = VIEWS[kind][view];
  return View ? <View /> : null;
}
