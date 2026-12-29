// Fast layout check: section heights of the design and the site at every width that matters.
// Usage: node scripts/heights.ts            (every page)
//        node scripts/heights.ts index hr
import { mkdirSync, writeFileSync } from "node:fs";
import type { Page } from "@playwright/test";
import { REF_URL, launch, pageNames, serveReference, siteAddress } from "./shared.ts";

const WIDTHS = (process.env.WIDTHS ?? "390,768,1024,1280,1440").split(",").map(Number);
const WORKERS = Number(process.env.WORKERS ?? 6);
const TOLERANCE = 8;

async function load(page: Page, url: string) {
  await page.goto(url, { waitUntil: "load" });
  await page.evaluate(() => document.fonts.ready);
  await page.waitForTimeout(400);
  for (let y = 0; y < 60000; y += 700) {
    const atEnd = await page.evaluate((top) => {
      window.scrollTo(0, top);
      return top >= document.documentElement.scrollHeight - window.innerHeight;
    }, y);
    await page.waitForTimeout(60);
    if (atEnd) break;
  }
  await page.waitForTimeout(700);
  await page.evaluate(() => window.scrollTo(0, 0));
  await page.waitForTimeout(500);
}

const read = (page: Page) =>
  page.evaluate(() => {
    let roots = Array.from(document.querySelectorAll<HTMLElement>("section, footer")).filter(
      (el) => !el.parentElement?.closest("section, footer") && el.offsetHeight > 0,
    );
    if (!roots.length)
      roots = Array.from(document.querySelectorAll<HTMLElement>(".card, .auth-card")).slice(0, 1);
    return {
      overflow: document.documentElement.scrollWidth - document.documentElement.clientWidth,
      blocks: roots.map((root) => {
        const pinned = root.parentElement?.classList.contains("pin-spacer");
        return {
          heading: (root.querySelector("h1, h2, h3")?.textContent ?? root.tagName)
            .replace(/\s+/g, " ")
            .trim()
            .slice(0, 50),
          height: Math.round((pinned ? root.parentElement! : root).getBoundingClientRect().height),
        };
      }),
    };
  });

type Block = Awaited<ReturnType<typeof read>>["blocks"][number];
const words = (s: string) =>
  s
    .toLowerCase()
    .replace(/[^a-z0-9]/g, "")
    .slice(0, 24);

function compare(design: Block[], site: Block[]) {
  const rows: { index: number; heading: string; design: number | null; site: number | null }[] = [];
  let next = 0;
  design.forEach((block, index) => {
    const at = site.findIndex((s, i) => i >= next && words(s.heading) === words(block.heading));
    if (at < 0) rows.push({ index, heading: block.heading, design: block.height, site: null });
    else {
      rows.push({ index, heading: block.heading, design: block.height, site: site[at].height });
      next = at + 1;
    }
  });
  return rows;
}

const server = await serveReference();
const browser = await launch();
const names = pageNames(process.argv.slice(2));
const jobs = WIDTHS.flatMap((width) => names.map((name) => ({ name, width })));
const results: Record<string, Record<number, unknown>> = {};

await Promise.all(
  Array.from({ length: WORKERS }, async () => {
    for (let job = jobs.shift(); job; job = jobs.shift()) {
      const { name, width } = job;
      const context = await browser.newContext({
        viewport: { width, height: width < 700 ? 844 : 900 },
      });
      try {
        const design = await context.newPage();
        const site = await context.newPage();
        await load(design, `${REF_URL}/${name}.html`);
        await load(site, siteAddress(name));
        const a = await read(design);
        const b = await read(site);
        const rows = compare(a.blocks, b.blocks);
        const off = rows.filter((r) => r.site === null || Math.abs(r.design! - r.site) > TOLERANCE);
        (results[name] ??= {})[width] = {
          sections: rows.length,
          off,
          overflow: Math.max(0, b.overflow - a.overflow),
        };
      } catch (error) {
        (results[name] ??= {})[width] = { failed: String(error).slice(0, 200) };
      }
      await context.close();
    }
  }),
);

mkdirSync("compare", { recursive: true });
const file = process.env.OUT ?? "compare/heights.json";
writeFileSync(file, JSON.stringify(results, null, 1));
for (const width of WIDTHS) {
  const all = Object.values(results).map(
    (r) => r[width] as { sections?: number; off?: unknown[]; overflow?: number },
  );
  const off = all.reduce((n, r) => n + (r?.off?.length ?? 0), 0);
  const total = all.reduce((n, r) => n + (r?.sections ?? 0), 0);
  const clean = all.filter((r) => r?.off?.length === 0).length;
  const wide = all.filter((r) => (r?.overflow ?? 0) > 1).length;
  const failed = all.filter((r) => r && !r.sections).length;
  console.log(
    `${width}: ${off}/${total} sections off, ${clean}/${all.length} pages clean, ${wide} overflow, ${failed} failed`,
  );
}
await browser.close();
server.close();
