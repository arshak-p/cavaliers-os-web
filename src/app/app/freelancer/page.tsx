import { WorkspaceView } from "@/components/dashboard/WorkspaceView";
import { viewMetadata } from "@/lib/workspaceRoutes";

export const metadata = viewMetadata("freelancer", "dashboard");

export default function Page() {
  return <WorkspaceView kind="freelancer" view="dashboard" />;
}
