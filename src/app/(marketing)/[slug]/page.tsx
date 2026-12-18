import type { Metadata } from "next";
import { PageRenderer } from "@/components/blocks/PageRenderer";
import { findPage, getPage, getPageSlugs } from "@/services/pages";

interface Params {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return getPageSlugs().map((slug) => ({ slug }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const page = await findPage(slug);
  if (!page) return {};
  return { title: page.title, description: page.description };
}

export default async function TemplatedPage({ params }: Params) {
  const { slug } = await params;
  const page = await getPage(slug);
  return (
    <div data-template={page.template}>
      <PageRenderer page={page} />
    </div>
  );
}
