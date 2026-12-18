import type { ReactNode } from "react";
import { getWorkspace } from "@/services/dashboard";
import type { WorkspaceKind } from "@/types/dashboard";
import { HashRedirect } from "./HashRedirect";
import { WorkspaceProvider } from "./WorkspaceProvider";
import { WorkspaceShell } from "./WorkspaceShell";

/** Layout shared by every page of one workspace: loads the records, then draws the shell around the page. */
export async function WorkspaceLayout({
  kind,
  children,
}: {
  kind: WorkspaceKind;
  children: ReactNode;
}) {
  const data = await getWorkspace(kind);
  return (
    <WorkspaceProvider data={data}>
      <HashRedirect kind={kind} />
      <WorkspaceShell>{children}</WorkspaceShell>
    </WorkspaceProvider>
  );
}
