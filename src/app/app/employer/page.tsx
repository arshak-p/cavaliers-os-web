import { WorkspaceView } from "@/components/dashboard/WorkspaceView";
import { viewMetadata } from "@/lib/workspaceRoutes";

export const metadata = viewMetadata("employer", "dashboard");

export default function Page() {
  return <WorkspaceView kind="employer" view="dashboard" />;
}
