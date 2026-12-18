import Link from "next/link";
import type { ReactNode } from "react";
import { LogoMark } from "@/components/ui/LogoMark";
import { cn } from "@/lib/cn";

export interface DashboardNavItem {
  label: string;
  href: string;
}

interface DashboardLayoutProps {
  /** Sidebar links, in order. */
  nav: DashboardNavItem[];
  /** Pathname used to mark the active link. */
  activeHref: string;
  /** Workspace switcher slot (a dropdown), shown at the top of the sidebar. */
  workspaceSwitcher?: ReactNode;
  /** Right side of the top bar: search, notifications, user menu. */
  topbar?: ReactNode;
  title: string;
  children: ReactNode;
}

/**
 * Shared dashboard shell: sidebar, top bar and content area.
 * Phase 2 provides the structure; Phase 6 styles it to match app-employer and app-freelancer exactly.
 */
export function DashboardLayout({
  nav,
  activeHref,
  workspaceSwitcher,
  topbar,
  title,
  children,
}: DashboardLayoutProps) {
  return (
    <div className="bg-cream grid min-h-screen grid-cols-[260px_1fr] max-[860px]:grid-cols-1">
      <aside
        className="border-line flex flex-col gap-6 border-r bg-white p-5 max-[860px]:hidden"
        aria-label="Workspace"
      >
        <Link
          href="/"
          className="text-green flex items-center gap-2.5 text-xl font-medium tracking-[-0.02em]"
        >
          <LogoMark width={34} />
          cavaliers os
        </Link>
        {workspaceSwitcher}
        <nav aria-label="Dashboard" className="flex flex-col gap-1">
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              aria-current={item.href === activeHref ? "page" : undefined}
              className={cn(
                "hover:bg-cream rounded-xl px-3.5 py-2.5 text-[15px] font-medium text-[#2E3B30] transition-colors",
                item.href === activeHref && "bg-green hover:bg-green text-white",
              )}
            >
              {item.label}
            </Link>
          ))}
        </nav>
      </aside>
      <div className="flex min-w-0 flex-col">
        <header className="border-line flex h-[68px] items-center justify-between gap-4 border-b bg-white px-6">
          <h1 className="text-green m-0 text-xl font-semibold">{title}</h1>
          <div className="flex items-center gap-3">{topbar}</div>
        </header>
        <main id="main" className="flex-1 p-6">
          {children}
        </main>
      </div>
    </div>
  );
}
