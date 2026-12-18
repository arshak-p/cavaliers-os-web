import type { Metadata } from "next";
import { CompanyExplorer } from "@/components/boards/CompanyExplorer";
import { listCompanies } from "@/services/boards";

export const metadata: Metadata = {
  title: "Explore Companies",
  description:
    "Explore companies hiring on Cavaliers OS. See the team, the work and the pay before you apply.",
};

export default async function CompaniesPage() {
  const companies = await listCompanies();
  return (
    <div data-template="company-explorer" data-board>
      <CompanyExplorer companies={companies} />
    </div>
  );
}
