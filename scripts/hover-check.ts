// Hovers every button, link and card on the design and on the site and reports what differs.
// Usage: node scripts/hover-check.ts index login
import { mkdirSync, writeFileSync } from "node:fs";
import type { Page } from "@playwright/test";
import { REF_URL, launch, pageNames, serveReference, settle, siteAddress } from "./shared.ts";

interface Target {
  id: number;
  text: string;
  width: number;
  height: number;
}

interface State {
  lift: number;
  shift: number;
  grow: number;
  follows: number;
  icon: number;
  background: string;
  color: string;
  border: string;
  shadow: string;
}

// Everything clickable, plus anything the stylesheets give a :hover rule
function collect(page: Page) {
  return page.evaluate(() => {
    const found = new Set<Element>(document.querySelectorAll("a[href], button, summary"));
    const walk = (rules: CSSRuleList) => {
      for (const rule of Array.from(rules)) {
        if (rule instanceof CSSStyleRule) {
          for (const part of rule.selectorText.split(",")) {
            if (!part.includes(":hover")) continue;
            const base = part.slice(0, part.indexOf(":hover")).trim();
            try {
              if (base) document.querySelectorAll(base).forEach((el) => found.add(el));
            } catch {}
          }
        } else if ("cssRules" in rule) walk((rule as CSSGroupingRule).cssRules);
      }
    };
    for (const sheet of Array.from(document.styleSheets)) {
      try {
        walk(sheet.cssRules);
      } catch {}
    }
    const seen = new Map<string, number>();
    const list: { id: number; text: string; width: number; height: number }[] = [];
    for (const el of Array.from(found)) {
      const box = el.getBoundingClientRect();
      const text = (el.textContent ?? "").replace(/\s+/g, "").toLowerCase().slice(0, 48);
      if (!text || box.width < 8 || box.height < 8) continue;
      if (el.closest("header, footer, nav, [aria-hidden=true]")) continue;
      // A few of each kind is enough: identical cards behave alike
      const kind = `${el.tagName}.${el.getAttribute("class")}`;
      const count = seen.get(kind) ?? 0;
      if (count >= 2) continue;
      seen.set(kind, count + 1);
      el.setAttribute("data-hc", String(list.length));
      list.push({ id: list.length, text, width: box.width, height: box.height });
      if (list.length >= 60) break;
    }
    return list;
  });
}

// Finds the same element on the site by its words and size
function match(page: Page, targets: Target[]) {
  return page.evaluate((wanted) => {
    const all = Array.from(document.querySelectorAll("body *"));
    const used = new Set<Element>();
    return wanted.map((t) => {
      let best: Element | null = null;
      let score = Infinity;
      for (const el of all) {
        if (used.has(el)) continue;
        const text = (el.textContent ?? "").replace(/\s+/g, "").toLowerCase().slice(0, 48);
        if (text !== t.text) continue;
        const box = el.getBoundingClientRect();
        if (box.width < 8) continue;
        const clickable = el.matches("a, button, summary") ? 0 : 1;
        const next = Math.abs(box.width - t.width) + Math.abs(box.height - t.height) + clickable;
        if (next < score) {
          best = el;
          score = next;
        }
      }
      if (!best) return false;
      used.add(best);
      best.setAttribute("data-hc", String(t.id));
      return true;
    });
  }, targets);
}

function look(page: Page, id: number) {
  return page.evaluate((n) => {
    const el = document.querySelector(`[data-hc="${n}"]`);
    if (!el) return null;
    const box = el.getBoundingClientRect();
    const style = getComputedStyle(el);
    // Colours are compared as painted, whatever notation the stylesheet used
    const ctx = document.createElement("canvas").getContext("2d", { willReadFrequently: true })!;
    const paint = (colour: string) => {
      ctx.clearRect(0, 0, 1, 1);
      ctx.fillStyle = colour;
      ctx.fillRect(0, 0, 1, 1);
      return ctx.getImageData(0, 0, 1, 1).data.join(",");
    };
    const icons = Array.from(el.querySelectorAll("i, span, div")).filter((c) =>
      c.querySelector(":scope > svg"),
    );
    const icon = icons.at(-1)?.getBoundingClientRect();
    return {
      x: box.x,
      y: box.y,
      w: box.width,
      icon: icon?.width ?? 0,
      background: paint(style.backgroundColor),
      color: paint(style.color),
      border: parseFloat(style.borderTopWidth) ? paint(style.borderTopColor) : "none",
      shadow: style.boxShadow.replace(/rgba\(0, 0, 0, 0\) 0px 0px 0px 0px(, )?/g, "") || "none",
    };
  }, id);
}

async function hover(page: Page, id: number): Promise<State | null> {
  const el = page.locator(`[data-hc="${id}"]`);
  try {
    await el.evaluate((n) => n.scrollIntoView({ block: "center", behavior: "instant" }));
    await page.mouse.move(1, 1);
    await page.waitForTimeout(500);
    const rest = await look(page, id);
    const box = await el.boundingBox();
    if (!rest || !box) return null;
    const x = box.x + box.width / 2 - 5;
    const y = box.y + box.height / 2;
    await page.mouse.move(x, y);
    await page.waitForTimeout(650);
    const over = await look(page, id);
    await page.mouse.move(x + 10, y);
    await page.waitForTimeout(450);
    const moved = await look(page, id);
    if (!over || !moved) return null;
    return {
      lift: Math.round(over.y - rest.y),
      shift: Math.round(over.x - rest.x),
      grow: Math.round(over.w - rest.w),
      follows: Math.round(moved.x - over.x),
      icon: Math.round(over.icon - rest.icon),
      background: over.background,
      color: over.color,
      border: over.border,
      shadow: over.shadow,
    };
  } catch {
    return null;
  }
}

function differences(ref: State, site: State) {
  const out: string[] = [];
  for (const key of ["lift", "shift", "grow", "follows", "icon"] as const) {
    if (Math.abs(ref[key] - site[key]) > 1) out.push(`${key}: ${ref[key]} → ${site[key]}`);
  }
  for (const key of ["background", "color", "border", "shadow"] as const) {
    if (ref[key] !== site[key]) out.push(`${key}: ${ref[key]} → ${site[key]}`);
  }
  return out;
}

const server = await serveReference();
const browser = await launch();
const viewport = { width: 1440, height: 900 };

for (const name of pageNames(process.argv.slice(2))) {
  const ref = await browser.newPage({ viewport });
  const site = await browser.newPage({ viewport });
  await settle(ref, `${REF_URL}/${name}.html`);
  await settle(site, siteAddress(name));
  const targets = await collect(ref);
  const found = await match(site, targets);
  const results = [];
  for (const [i, target] of targets.entries()) {
    if (!found[i]) {
      results.push({ text: target.text, differences: ["not found on the site"] });
      continue;
    }
    const a = await hover(ref, target.id);
    const b = await hover(site, target.id);
    if (a && b) results.push({ text: target.text, differences: differences(a, b) });
  }
  const failed = results.filter((r) => r.differences.length);
  mkdirSync(`compare/${name}`, { recursive: true });
  writeFileSync(`compare/${name}/hover.json`, JSON.stringify(failed, null, 2));
  console.log(`${name}: ${failed.length} of ${results.length} differ`);
  await ref.close();
  await site.close();
}

await browser.close();
server.close();
