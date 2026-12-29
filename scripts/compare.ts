// Compares each page of the design with the site: sections, sizes, type, pixels and health.
// Usage: node scripts/compare.ts            (every page)
//        node scripts/compare.ts index login
import { existsSync, mkdirSync, readFileSync, readdirSync, writeFileSync } from "node:fs";
import type { Page } from "@playwright/test";
import pixelmatch from "pixelmatch";
import { PNG } from "pngjs";
import { REF_URL, launch, pageNames, serveReference, settle, siteAddress } from "./shared.ts";

const VIEWPORTS = [
  { label: "desktop", width: 1440, height: 900 },
  { label: "mobile", width: 390, height: 844 },
];
const PIXELS = process.env.PIXELS !== "0";

interface Block {
  heading: string;
  top: number;
  height: number;
  text: Record<string, string>[];
}

// Sections and footer in page order, with the type styles of what is inside them
function read(page: Page) {
  return page.evaluate(() => {
    let roots = Array.from(document.querySelectorAll<HTMLElement>("section, footer")).filter(
      (el) => !el.parentElement?.closest("section, footer") && el.offsetHeight > 0,
    );
    // Log In has no sections, only the card
    if (!roots.length) {
      roots = Array.from(document.querySelectorAll<HTMLElement>(".card, .auth-card")).slice(0, 1);
    }
    const clean = (s: string | null) => (s ?? "").replace(/\s+/g, " ").trim();
    const blocks = roots.map((root) => {
      const outer = root.parentElement?.classList.contains("pin-spacer")
        ? root.parentElement
        : root;
      const box = outer.getBoundingClientRect();
      const seen = new Set<string>();
      const text = Array.from(root.querySelectorAll<HTMLElement>("h1, h2, h3, p, a, button, input"))
        .filter((el) => el.getClientRects().length)
        .map((el) => {
          const s = getComputedStyle(el);
          return {
            key: `${el.tagName} ${clean(el.textContent || el.getAttribute("placeholder")).slice(0, 40)}`,
            size: s.fontSize,
            weight: s.fontWeight,
            line: s.lineHeight,
            height: String(el.offsetHeight),
            colour: s.color,
            width: String(el.offsetWidth),
            radius: s.borderTopLeftRadius,
          };
        })
        .filter((el) => !seen.has(el.key) && seen.add(el.key))
        .slice(0, 60);
      return {
        heading: clean(root.querySelector("h1, h2, h3")?.textContent ?? root.tagName).slice(0, 60),
        top: Math.round(box.top + window.scrollY),
        height: Math.round(box.height),
        text,
      };
    });

    const main = document.querySelector("main") ?? document.body;
    const stuck = Array.from(main.querySelectorAll<HTMLElement>("h1, h2, h3, p, img, li, a"))
      .filter((el) => {
        if (!el.getClientRects().length) return false;
        if (el.closest("[aria-hidden=true], [inert], [hidden], [data-state=closed]")) return false;
        let faded = false;
        for (let n: Element | null = el; n; n = n.parentElement) {
          const s = getComputedStyle(n);
          if (s.visibility === "hidden") return false;
          if (Number(s.opacity) < 0.05) faded = true;
        }
        return faded;
      })
      .map((el) => clean(el.textContent || el.getAttribute("alt")).slice(0, 40));
    const images = Array.from(document.images);
    return {
      blocks,
      stuck,
      broken: images.filter((i) => i.complete && !i.naturalWidth).map((i) => i.src),
      banned: images.filter((i) => /p4\.(jpg|webp|png)/.test(i.src)).length,
      overflow: document.documentElement.scrollWidth - window.innerWidth,
    };
  });
}

// Words only, so that punctuation and spacing do not decide whether two blocks match
const words = (s: string) => s.toLowerCase().replace(/[^a-z0-9]/g, "");

// Pairs blocks by heading, keeping page order
function pair(ref: Block[], site: Block[]) {
  const pairs: [Block | undefined, Block | undefined][] = [];
  let next = 0;
  for (const block of ref) {
    const at = site.findIndex(
      (s, i) => i >= next && words(s.heading).slice(0, 24) === words(block.heading).slice(0, 24),
    );
    if (at < 0) pairs.push([block, undefined]);
    else {
      for (; next < at; next++) pairs.push([undefined, site[next]]);
      pairs.push([block, site[at]]);
      next = at + 1;
    }
  }
  for (; next < site.length; next++) pairs.push([undefined, site[next]]);
  return pairs;
}

function styleDifferences(ref: Block, site: Block) {
  const byKey = new Map(site.text.map((t) => [words(t.key), t]));
  const out: string[] = [];
  for (const a of ref.text) {
    const b = byKey.get(words(a.key));
    if (!b) continue;
    const off = ["size", "weight", "line", "radius", "height", "colour"].filter((p) => {
      if (a[p] === b[p]) return false;
      // "normal" line height is covered by the element height
      if (p === "line" && (a[p] === "normal" || b[p] === "normal")) return false;
      // Fully rounded ends look the same whatever huge number is used
      // any radius of at least half the height is the same pill
      if (p === "radius" && [a, b].every((e) => parseFloat(e.radius) * 2 >= Number(e.height) - 1))
        return false;
      return !(Math.abs(parseFloat(a[p]) - parseFloat(b[p])) <= (p === "weight" ? 0 : 1));
    });
    if (off.length) out.push(`${a.key}: ${off.map((p) => `${p} ${a[p]} → ${b[p]}`).join(", ")}`);
  }
  return out;
}

async function prepare(page: Page) {
  // The cursor, floating buttons and fixed bar would differ by chance from shot to shot
  await page.addStyleTag({
    content:
      "#cur,#curdot,#prog,#totop,.fx-cursor,.fx-totop,nextjs-portal{display:none!important}#nav,header.fixed,#hdr{position:absolute!important}",
  });
  await page.waitForTimeout(300);
}

// One section as an image, padded to the shared height so both sides line up
async function shoot(page: Page, block: Block, width: number, height: number) {
  const buffer = await page.screenshot({
    fullPage: true,
    animations: "disabled",
    clip: { x: 0, y: block.top, width, height: Math.min(block.height, 12000) },
  });
  const image = PNG.sync.read(buffer);
  const out = new PNG({ width, height });
  PNG.bitblt(image, out, 0, 0, Math.min(width, image.width), Math.min(height, image.height), 0, 0);
  return out;
}

const server = await serveReference();
const browser = await launch();

for (const name of pageNames(process.argv.slice(2))) {
  const dir = `compare/${name}`;
  mkdirSync(dir, { recursive: true });
  const report: Record<string, unknown> = {};
  for (const viewport of VIEWPORTS) {
    const context = await browser.newContext({ viewport });
    const ref = await context.newPage();
    const site = await context.newPage();
    const errors: string[] = [];
    site.on("console", (m) => m.type() === "error" && errors.push(m.text().slice(0, 200)));
    site.on("response", (r) => r.status() >= 400 && errors.push(`${r.status()} ${r.url()}`));
    try {
      await settle(ref, `${REF_URL}/${name}.html`);
      await settle(site, siteAddress(name));
      const a = await read(ref);
      const b = await read(site);
      if (PIXELS) {
        await prepare(ref);
        await prepare(site);
      }
      const sections = [];
      for (const [i, [x, y]] of pair(a.blocks, b.blocks).entries()) {
        if (!x || !y) {
          sections.push({ heading: (x ?? y)!.heading, missing: x ? "site" : "design" });
          continue;
        }
        let pixels: number | undefined;
        if (PIXELS) {
          const width = viewport.width;
          const height = Math.min(Math.max(x.height, y.height), 12000);
          const one = await shoot(ref, x, width, height).catch(() => null);
          const two = await shoot(site, y, width, height).catch(() => null);
          if (one && two) {
            const diff = new PNG({ width, height });
            const count = pixelmatch(one.data, two.data, diff.data, width, height, {
              threshold: 0.15,
            });
            pixels = Math.round((count / (width * height)) * 1000) / 10;
            if (pixels > 2) {
              const file = `${dir}/${viewport.label}-${String(i).padStart(2, "0")}`;
              writeFileSync(`${file}-design.png`, PNG.sync.write(one));
              writeFileSync(`${file}-site.png`, PNG.sync.write(two));
              writeFileSync(`${file}-diff.png`, PNG.sync.write(diff));
            }
          }
        }
        sections.push({
          heading: x.heading,
          design: x.height,
          site: y.height,
          pixels,
          styles: styleDifferences(x, y),
        });
      }
      report[viewport.label] = {
        sections,
        stuck: b.stuck.filter((t) => !a.stuck.includes(t)),
        broken: b.broken,
        banned: b.banned,
        overflow: b.overflow,
        errors: [...new Set(errors)],
      };
    } catch (error) {
      report[viewport.label] = { failed: String(error).slice(0, 300) };
    }
    await context.close();
  }
  writeFileSync(`${dir}/report.json`, JSON.stringify(report, null, 2));
  console.log(summaryLine(name));
}

await browser.close();
server.close();
writeSummary();

interface Result {
  sections?: {
    design?: number;
    site?: number;
    pixels?: number;
    missing?: string;
    styles?: string[];
  }[];
  stuck?: string[];
  errors?: string[];
  overflow?: number;
  broken?: string[];
  banned?: number;
  failed?: string;
}

function summaryLine(name: string) {
  const report = JSON.parse(readFileSync(`compare/${name}/report.json`, "utf8")) as Record<
    string,
    Result
  >;
  const cells = VIEWPORTS.map(({ label }) => {
    const r = report[label];
    if (!r?.sections) return "failed | - | - | -";
    const off = r.sections.filter((s) => s.missing || Math.abs(s.design! - s.site!) > 8).length;
    const worst = Math.max(0, ...r.sections.map((s) => s.pixels ?? 0));
    const styles = r.sections.reduce((n, s) => n + (s.styles?.length ?? 0), 0);
    return `${off}/${r.sections.length} | ${styles} | ${worst}% | ${r.stuck!.length}/${r.errors!.length}/${r.overflow! > 0 ? "yes" : "no"}`;
  });
  return `| ${name} | ${cells.join(" | ")} |`;
}

function writeSummary() {
  const names = readdirSync("compare").filter((n) => existsSync(`compare/${n}/report.json`));
  const head =
    "| page | desktop sections off | styles off | worst pixels | stuck/errors/overflow | mobile sections off | styles off | worst pixels | stuck/errors/overflow |\n|---|---|---|---|---|---|---|---|---|";
  writeFileSync("compare/summary.md", `${head}\n${names.sort().map(summaryLine).join("\n")}\n`);
}
