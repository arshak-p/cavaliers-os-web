// Follows every internal link on every page, plus the old addresses and the 404 page.
// Usage: node scripts/link-check.ts
import { SITE_URL, allPages } from "./shared.ts";

const seen = new Map<string, number>();

async function status(path: string) {
  if (!seen.has(path)) seen.set(path, (await fetch(SITE_URL + path)).status);
  return seen.get(path)!;
}

const bad: string[] = [];
for (const name of allPages()) {
  const path = name === "index" ? "/" : `/${name}`;
  const response = await fetch(`${SITE_URL}/${name}.html`);
  if (response.status !== 200) bad.push(`${name}.html answers ${response.status}`);
  const html = await (await fetch(SITE_URL + path)).text();
  for (const [, href] of html.matchAll(/<a [^>]*href="([^"]+)"/g)) {
    if (!href.startsWith("/") || href.startsWith("//")) continue;
    const target = href.split(/[#?]/)[0] || "/";
    if ((await status(target)) >= 400) bad.push(`${path} links to ${href}`);
  }
}
for (const old of ["/app-employer", "/app-freelancer"]) {
  if ((await status(old)) !== 200) bad.push(`${old} does not resolve`);
}
if ((await status("/no-such-page")) !== 404) bad.push("unknown address is not a 404");

console.log(`${allPages().length} pages, ${seen.size} link targets, ${bad.length} problems`);
console.log([...new Set(bad)].join("\n"));
