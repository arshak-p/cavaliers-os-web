// Opens the design and the site in two visible windows side by side and walks both in step:
// scrolls, watches what moves, hovers, clicks, drags, and notes every difference.
// Usage: node scripts/walk.ts index login     (no names = every page)
import { existsSync, mkdirSync, writeFileSync } from "node:fs";
import { chromium, type Page } from "@playwright/test";
import { REF_URL, pageNames, serveReference, siteAddress } from "./shared.ts";

const SCALE = 0.53;
const VIEW = { width: 1440, height: 900 };

async function open(x: number) {
  const browser = await chromium.launch({
    channel: process.env.PW_CHANNEL ?? "chrome",
    headless: false,
    args: [
      `--force-device-scale-factor=${SCALE}`,
      // Several runs can be watched at once, stepped down the screen
      `--window-position=${x},${Number(process.env.WALK_ROW ?? 0) * 260}`,
      "--disable-backgrounding-occluded-windows",
    ],
  });
  const page = await browser.newPage({ viewport: VIEW });
  // A red dot so the pointer can be seen while the script drives it
  await page.addInitScript(() => {
    addEventListener("DOMContentLoaded", () => {
      const dot = document.createElement("div");
      dot.id = "walk-dot";
      dot.setAttribute("aria-hidden", "true");
      dot.style.cssText =
        "position:fixed;z-index:2147483647;width:18px;height:18px;margin:-9px;border-radius:50%;background:rgba(220,30,30,.75);pointer-events:none;left:-40px;top:-40px";
      document.body.appendChild(dot);
      addEventListener(
        "mousemove",
        (e) => Object.assign(dot.style, { left: `${e.clientX}px`, top: `${e.clientY}px` }),
        true,
      );
    });
  });
  return { browser, page };
}

// What is moving on its own in this screenful
function motion(page: Page) {
  return page.evaluate(async () => {
    const read = () => {
      const out = new Map<Element, string>();
      for (const el of Array.from(document.querySelectorAll("body *"))) {
        if (el.id === "walk-dot" || el.closest("svg, #loader, nextjs-portal")) continue;
        const box = el.getBoundingClientRect();
        if (box.bottom < 0 || box.top > innerHeight || box.width < 8) continue;
        const s = getComputedStyle(el);
        out.set(el, `${s.transform}|${s.opacity}|${s.translate}|${s.rotate}`);
      }
      return out;
    };
    const first = read();
    await new Promise((r) => setTimeout(r, 700));
    const moving = new Set<string>();
    for (const [el, state] of read()) {
      if (!first.has(el) || first.get(el) === state) continue;
      const words = (el.textContent || el.getAttribute("alt") || "").replace(/\s+/g, " ").trim();
      moving.add(words.slice(0, 30).toLowerCase() || el.tagName.toLowerCase());
    }
    return [...moving];
  });
}

// Tags everything a visitor could hover or press in this screenful, keyed by its words
function targets(page: Page, skip: string) {
  return page.evaluate((outside) => {
    const found: { key: string; control: boolean }[] = [];
    const seen = new Set<string>();
    const kinds = new Map<string, number>();
    for (const el of Array.from(document.querySelectorAll<HTMLElement>("body *"))) {
      if (el.closest(outside)) continue;
      const box = el.getBoundingClientRect();
      if (box.top < 90 || box.bottom > innerHeight || box.width < 24 || box.height < 16) continue;
      const s = getComputedStyle(el);
      // Closed menus still take up room, so skip anything that cannot be seen
      let hidden = s.visibility === "hidden";
      for (let n: Element | null = el; n && !hidden; n = n.parentElement) {
        hidden = Number(getComputedStyle(n).opacity) < 0.05;
      }
      if (hidden) continue;
      const press = el.matches("a[href], button, summary, [role=button], [role=tab], label");
      const card =
        box.width >= 130 &&
        box.height >= 60 &&
        box.height <= 760 &&
        parseFloat(s.borderTopLeftRadius) >= 12 &&
        (s.backgroundColor !== "rgba(0, 0, 0, 0)" || parseFloat(s.borderTopWidth) > 0);
      if (!press && !card) continue;
      const key = (el.textContent ?? "")
        .toLowerCase()
        .replace(/[^a-z0-9]/g, "")
        .slice(0, 40);
      if (!key || seen.has(key)) continue;
      // A few of each kind is enough: identical cards behave alike
      const kind = `${el.tagName}.${el.getAttribute("class")}`;
      kinds.set(kind, (kinds.get(kind) ?? 0) + 1);
      if (kinds.get(kind)! > 3) continue;
      seen.add(key);
      el.setAttribute("data-walk", key);
      const control =
        el.matches("button, [role=button], [role=tab], summary, label") ||
        (!el.closest("a") && !el.querySelector("a") && s.cursor === "pointer");
      found.push({ key, control });
    }
    return found;
  }, skip);
}

function look(page: Page, key: string) {
  return page.evaluate((k) => {
    const el = document.querySelector<HTMLElement>(`[data-walk="${k}"]`);
    if (!el) return null;
    const box = el.getBoundingClientRect();
    const ctx = document.createElement("canvas").getContext("2d", { willReadFrequently: true })!;
    const paint = (colour: string) => {
      ctx.clearRect(0, 0, 1, 1);
      ctx.fillStyle = colour;
      ctx.fillRect(0, 0, 1, 1);
      return ctx.getImageData(0, 0, 1, 1).data.join(",");
    };
    const s = getComputedStyle(el);
    const arrow = Array.from(el.querySelectorAll("i, span, div"))
      .filter((c) => c.querySelector(":scope > svg"))
      .at(-1);
    return {
      y: box.y,
      w: box.width,
      h: box.height,
      icon: arrow?.getBoundingClientRect().width ?? 0,
      tilted: s.transform.startsWith("matrix3d") ? 1 : 0,
      background: paint(s.backgroundColor),
      colour: paint(s.color),
      border: parseFloat(s.borderTopWidth) ? paint(s.borderTopColor) : "none",
      shadow: s.boxShadow === "none" ? "no" : "yes",
      is: `${el.tagName.toLowerCase()} ${(el.getAttribute("class") ?? "").slice(0, 70)}`,
    };
  }, key);
}

async function hover(page: Page, key: string) {
  const el = page.locator(`[data-walk="${key}"]`);
  await page.mouse.move(2, 450);
  await page.waitForTimeout(450);
  const rest = await look(page, key);
  const box = await el.boundingBox({ timeout: 1500 }).catch(() => null);
  if (!rest || !box) return null;
  await page.mouse.move(box.x + box.width * 0.7, box.y + box.height * 0.4, { steps: 6 });
  await page.waitForTimeout(700);
  const over = await look(page, key);
  if (!over) return null;
  return {
    lift: Math.round(over.y - rest.y),
    grow: Math.round(over.w - rest.w),
    arrow: Math.round(over.icon - rest.icon),
    tilt: over.tilted,
    background: over.background,
    colour: over.colour,
    border: over.border,
    shadow: over.shadow,
    is: over.is,
  };
}

// Finds the same thing by its words anywhere on the page and brings it to the middle
function bring(page: Page, key: string) {
  return page.evaluate((k) => {
    const words = (el: Element) =>
      (el.textContent ?? "")
        .toLowerCase()
        .replace(/[^a-z0-9]/g, "")
        .slice(0, 40);
    let el = document.querySelector<HTMLElement>(`[data-walk="${k}"]`);
    if (!el) {
      // The two builds group their text differently, so the opening words decide
      const start = k.slice(0, 18);
      const all = Array.from(document.querySelectorAll<HTMLElement>("body *")).filter(
        (n) =>
          !n.closest("header, #loader") && n.getClientRects().length && words(n).startsWith(start),
      );
      const control = "a, button, [role=tab], label";
      el =
        all.find((n) => words(n) === k && n.matches(control)) ??
        all.find((n) => words(n) === k) ??
        all.find((n) => n.matches(control)) ??
        all.at(-1) ??
        null;
      // A wrapper with nothing of its own to see stands for the card inside it
      while (el && el.children.length === 1 && words(el.children[0]) === words(el)) {
        const own = getComputedStyle(el);
        if (own.backgroundColor !== "rgba(0, 0, 0, 0)" || own.borderTopWidth !== "0px") break;
        el = el.children[0] as HTMLElement;
      }
      el?.setAttribute("data-walk", k);
    }
    el?.scrollIntoView({ block: "center", behavior: "instant" });
    return Boolean(el);
  }, key);
}

// Words on screen, used to see what a click changed
const screenText = (page: Page) =>
  page.evaluate(() =>
    Array.from(document.querySelectorAll<HTMLElement>("h1,h2,h3,h4,p,li,a,button,span,b"))
      .filter((el) => {
        const box = el.getBoundingClientRect();
        const s = getComputedStyle(el);
        return (
          !el.children.length &&
          box.height > 0 &&
          box.bottom > 0 &&
          box.top < innerHeight &&
          s.visibility !== "hidden" &&
          Number(s.opacity) > 0.1
        );
      })
      .map((el) => (el.textContent ?? "").toLowerCase().replace(/[^a-z0-9]/g, ""))
      .filter(Boolean),
  );

async function press(page: Page, key: string) {
  const before = new Set(await screenText(page));
  // A plain mouse click: a leaning card never holds still long enough for a checked one
  const box = await page
    .locator(`[data-walk="${key}"]`)
    .boundingBox({ timeout: 1500 })
    .catch(() => null);
  if (box) await page.mouse.click(box.x + box.width / 2, box.y + box.height / 2);
  await page.waitForTimeout(900);
  return (await screenText(page)).filter((t) => !before.has(t)).length;
}

async function drag(page: Page, key: string) {
  const el = page.locator(`[data-walk="${key}"]`);
  const box = await el.boundingBox({ timeout: 1500 }).catch(() => null);
  if (!box) return null;
  const x = box.x + box.width / 2;
  const y = box.y + box.height / 2;
  await page.mouse.move(x, y);
  await page.mouse.down();
  await page.mouse.move(x - 180, y - 40, { steps: 12 });
  await page.mouse.up();
  await page.waitForTimeout(700);
  const after = await el.boundingBox({ timeout: 1500 }).catch(() => null);
  return after ? Math.round(after.x - box.x) : null;
}

const server = await serveReference();
const design = await open(0);
const site = await open(Math.round(768 / SCALE));
const both = <T>(fn: (p: Page) => Promise<T>) => Promise.all([fn(design.page), fn(site.page)]);

let footerSeen = false;

for (const name of pageNames(process.argv.slice(2))) {
  // RESUME=1 carries on after an interrupted run
  if (process.env.RESUME && existsSync(`compare/${name}/walk.md`)) continue;
  const notes: string[] = [];
  const failed = (text: string) => notes.push(`site error: ${text.slice(0, 200)}`);
  site.page.removeAllListeners("pageerror");
  site.page.removeAllListeners("console");
  site.page.on("pageerror", (e) => failed(e.message));
  site.page.on("console", (m) => m.type() === "error" && failed(m.text()));
  const done = new Set<string>();
  try {
    await Promise.all([
      design.page.goto(`${REF_URL}/${name}.html`),
      site.page.goto(siteAddress(name)),
    ]);
    await both((p) => p.waitForTimeout(3500));
    const [a, b] = await both((p) =>
      p.evaluate(() => document.documentElement.scrollHeight - innerHeight),
    );
    for (let y = 0, screen = 1; y < Math.max(a, b) + 600; y += 600, screen++) {
      // Both follow the same place on the page even if their heights differ a little
      const share = Math.min(1, y / Math.max(a, b, 1));
      await Promise.all([
        design.page.evaluate((top) => window.scrollTo(0, top), share * a),
        site.page.evaluate((top) => window.scrollTo(0, top), share * b),
      ]);
      await both((p) => p.waitForTimeout(1600));

      const [m1, m2] = await both(motion);
      const still = m1.filter((m) => !m2.includes(m));
      const extra = m2.filter((m) => !m1.includes(m));
      if (still.length)
        notes.push(`screen ${screen}: moves only in the design: ${still.slice(0, 6).join("; ")}`);
      if (extra.length)
        notes.push(`screen ${screen}: moves only on the site: ${extra.slice(0, 6).join("; ")}`);

      // The footer is the same everywhere, so one walk of it per run is enough
      const skip = `header, [aria-hidden=true], #loader, nextjs-portal, #walk-dot${footerSeen ? ", footer" : ""}`;
      const [t1, t2] = await both((p) => targets(p, skip));
      const onSite = new Map(t2.map((t) => [t.key, t]));
      const places = await both((p) => p.evaluate(() => scrollY));
      for (const t of t1) {
        if (done.has(t.key)) continue;
        done.add(t.key);
        const label = `screen ${screen}: "${t.key}"`;
        if (!(await bring(site.page, t.key))) {
          notes.push(
            `${label}: not found on the site (at ${site.page.url()}, design at ${design.page.url()}, ${await site.page.evaluate(() => document.body.innerText.length)} letters on the site)`,
          );
          continue;
        }
        await bring(design.page, t.key);
        await both((p) => p.waitForTimeout(700));
        const other = onSite.get(t.key);
        const [h1, h2] = await both((p) => hover(p, t.key));
        if (h1 && h2) {
          const off = (Object.keys(h1) as (keyof typeof h1)[]).filter((k) => {
            if (k === "is") return false;
            const x = h1[k];
            const z = h2[k];
            // A box with no words of its own has no text colour to compare
            if (k === "colour" && x === "0,0,0,255") return false;
            return typeof x === "number" ? Math.abs(x - (z as number)) > 1 : x !== z;
          });
          if (off.length)
            notes.push(
              `${label} hover: ${off.map((k) => `${k} ${h1[k]} → ${h2[k]}`).join(", ")} [${h2.is}]`,
            );
        }
        // Buttons, tabs and toggles are pressed; links would leave the page
        if (t.control && other?.control !== false) {
          const urls = [design.page.url(), site.page.url()];
          const [c1, c2] = await both((p) => press(p, t.key));
          const left = [design.page.url() !== urls[0], site.page.url() !== urls[1]];
          if (left[0] !== left[1]) notes.push(`${label} click: opens a page on one side only`);
          if (left[0]) await design.page.goto(urls[0]);
          if (left[1]) await site.page.goto(urls[1]);
          if (left[0] || left[1]) await both((p) => p.waitForTimeout(3500));
          if (c1 > 0 !== c2 > 0)
            notes.push(`${label} click: design shows ${c1} new texts, site ${c2}`);
        }
        const grab = await design.page
          .locator(`[data-walk="${t.key}"]`)
          .evaluate((el) => getComputedStyle(el).cursor === "grab", { timeout: 800 })
          .catch(() => false);
        if (grab) {
          const [d1, d2] = await both((p) => drag(p, t.key));
          if (d1 !== null && d2 !== null && Math.abs(d1 - d2) > 60) {
            notes.push(`${label} drag: design moves ${d1}px, site ${d2}px`);
          }
        }
      }
      await Promise.all([
        design.page.evaluate((top) => window.scrollTo(0, top), places[0]),
        site.page.evaluate((top) => window.scrollTo(0, top), places[1]),
      ]);
    }
  } catch (error) {
    notes.push(`stopped: ${String(error).slice(0, 200)}`);
  }
  footerSeen = true;
  mkdirSync(`compare/${name}`, { recursive: true });
  writeFileSync(
    `compare/${name}/walk.md`,
    `# ${name}\n\n${notes.map((n) => `- ${n}`).join("\n")}\n`,
  );
  console.log(`${name}: ${done.size} things tried, ${notes.length} differences`);
}

await design.browser.close();
await site.browser.close();
server.close();
