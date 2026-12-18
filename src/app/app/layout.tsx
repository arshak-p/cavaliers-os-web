import type { ReactNode } from "react";
import "@/styles/dashboard.css";

/** The signed-in workspaces have their own frame, so there is no marketing header or footer here. */
export default function AppLayout({ children }: { children: ReactNode }) {
  return children;
}
