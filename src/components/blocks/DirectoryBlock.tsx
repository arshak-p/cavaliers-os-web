import { listInternships } from "@/services/internships";
import { listTalent, listTopTalent } from "@/services/talent";
import type { DirectoryItem, DirectorySpec } from "@/types/directory";
import { Directory } from "./Directory";

async function loadItems(source: DirectorySpec["source"]): Promise<DirectoryItem[]> {
  if (source === "internships") {
    return (await listInternships()).map((i) => ({
      id: i.id,
      kind: "internship",
      internship: i,
      fields: { cat: i.category },
      haystack: [i.title, i.organisation, i.category, i.description, i.tags.join(" ")]
        .join(" ")
        .toLowerCase(),
    }));
  }
  const people = source === "topTalent" ? await listTopTalent() : await listTalent();
  return people.map((t) => ({
    id: t.id,
    kind: "talent",
    talent: t,
    fields: { cat: t.category, level: t.level, type: t.engagement },
    haystack: [t.name, t.role, t.category, t.bio, t.location, t.skills.join(" ")]
      .join(" ")
      .toLowerCase(),
  }));
}

/** Server wrapper: reads records through the service and hands them to the interactive list. */
export async function DirectoryBlock({ spec }: { spec: DirectorySpec }) {
  const items = await loadItems(spec.source);
  return <Directory spec={spec} items={items} />;
}
