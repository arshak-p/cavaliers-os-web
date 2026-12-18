import { BackToTop } from "@/animations/BackToTop";
import { Cursor } from "@/animations/Cursor";
import { PageLoader } from "@/animations/PageLoader";
import { ScrollProgress } from "@/animations/ScrollProgress";
import { SmoothScroll } from "@/animations/SmoothScroll";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { ToastProvider } from "@/components/ui/Toast";

/** Shared frame for every public page: page-level effects, header, content, footer. */
export default function MarketingLayout({ children }: { children: React.ReactNode }) {
  return (
    <ToastProvider>
      <PageLoader />
      <ScrollProgress />
      <Cursor />
      <SmoothScroll />
      <a
        href="#main"
        className="focus:bg-yellow focus:text-green sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[200] focus:rounded-full focus:px-5 focus:py-3 focus:font-semibold"
      >
        Skip to content
      </a>
      <SiteHeader />
      <main id="main">{children}</main>
      <SiteFooter />
      <BackToTop />
    </ToastProvider>
  );
}
