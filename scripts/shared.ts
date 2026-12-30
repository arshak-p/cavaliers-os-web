// Shared by the compare scripts: serves the approved design and opens a page on both sides
import { existsSync, readdirSync, readFileSync } from "node:fs";
import { createServer, type Server } from "node:http";
import path from "node:path";
import { chromium, type Browser, type Page } from "@playwright/test";

export const SITE_URL = process.env.SITE_URL ?? "http://localhost:3100";
export const REF_URL = "http://localhost:8080";
const REF_DIR = path.resolve(process.env.REF_DIR ?? "reference");

const TYPES: Record<string, string> = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css",
  ".js": "text/javascript",
  ".jpg": "image/jpeg",
  ".png": "image/png",
  ".svg": "image/svg+xml",
  ".webp": "image/webp",
};

export function serveReference(): Promise<Server> {
  const server = createServer((req, res) => {
    const url = decodeURIComponent((req.url ?? "/").split("?")[0]);
    // a bare address is the home page
    const file = path.join(REF_DIR, url === "/" ? "index.html" : url);
    if (!file.startsWith(REF_DIR) || !existsSync(file)) {
      res.writeHead(404).end();
      return;
    }
    res.writeHead(200, {
      "content-type": TYPES[path.extname(file)] ?? "application/octet-stream",
    });
    res.end(readFileSync(file));
  });
  return new Promise((resolve) => {
    // Several runs side by side can share the first one's server
    server.once("error", () => resolve(server));
    server.listen(8080, () => resolve(server));
  });
}

export const launch = (): Promise<Browser> =>
  chromium.launch({ channel: process.env.PW_CHANNEL ?? "chrome" });

export const allPages = () =>
  readdirSync(REF_DIR)
    .filter((f) => f.endsWith(".html"))
    .map((f) => f.slice(0, -5))
    .sort();

export const pageNames = (args: string[]) => (args.length ? args : allPages());

// The old `*.html` address redirects to the clean route, so it also proves the redirect
export const siteAddress = (name: string) => `${SITE_URL}/${name}.html`;

// Load, let every reveal and count-up run, then come back to the top
export async function settle(page: Page, url: string) {
  await page.goto(url, { waitUntil: "load" });
  await page.evaluate(() => document.fonts.ready);
  await page.waitForTimeout(800);
  const step = 450;
  for (let y = 0; y < 60000; y += step) {
    const atEnd = await page.evaluate((top) => {
      window.scrollTo(0, top);
      return top >= document.documentElement.scrollHeight - window.innerHeight;
    }, y);
    await page.waitForTimeout(90);
    if (atEnd) break;
  }
  await page.waitForTimeout(1200);
  await page.evaluate(() => window.scrollTo(0, 0));
  await page.waitForTimeout(1500);
}
