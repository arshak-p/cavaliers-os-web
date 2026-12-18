import type { NextConfig } from "next";

/** Old static-site project pages that now live under /projects/[slug]. */
const projectSlugs = [
  "ai-customer-support-agent",
  "cicd-cloud-deployment",
  "cloud-recommendation-system",
  "computer-vision-inspection",
  "customer-churn-analytics",
  "enterprise-document-intelligence",
  "fintech-data-pipeline",
  "job-board-platform",
  "multi-agent-business-automation",
  "predictive-analytics-platform",
  "retail-sales-bi-dashboard",
  "security-log-monitoring",
];

const nextConfig: NextConfig = {
  reactStrictMode: true,
  // Security: never leak the framework version in response headers.
  poweredByHeader: false,
  async redirects() {
    return [
      ...projectSlugs.flatMap((slug) => [
        { source: `/project-${slug}.html`, destination: `/projects/${slug}`, permanent: true },
        { source: `/project-${slug}`, destination: `/projects/${slug}`, permanent: true },
      ]),
      { source: "/index.html", destination: "/", permanent: true },
      // Dashboards moved from one page with hash tabs to nested routes.
      { source: "/app-employer.html", destination: "/app/employer", permanent: true },
      { source: "/app-freelancer.html", destination: "/app/freelancer", permanent: true },
      { source: "/:slug.html", destination: "/:slug", permanent: true },
    ];
  },
};

export default nextConfig;
