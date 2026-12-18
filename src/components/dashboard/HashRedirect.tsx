"use client";

import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { WORKSPACE_VIEWS, viewHref } from "@/content/dashboard";
import type { WorkspaceKind } from "@/types/dashboard";

/** Old links used a hash (`/app/employer#jobs`). A server cannot see it, so send those visitors to the new route. */
export function HashRedirect({ kind }: { kind: WorkspaceKind }) {
  const router = useRouter();
  useEffect(() => {
    const slug = window.location.hash.slice(1);
    const known = WORKSPACE_VIEWS[kind].some((v) => v.slug === slug);
    if (known && slug !== "dashboard") router.replace(viewHref(kind, slug));
  }, [kind, router]);
  return null;
}
