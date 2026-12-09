// Review screenshots. Uses an externally installed Playwright (no project dependency):
//   PLAYWRIGHT_MODULE=/abs/path/to/playwright node scripts/shoot.mjs <name> <width> <height> [path] [--y=0,800] [--full] [--hover=x,y] [--reduce] [--scale=1]
import { createRequire } from "node:module";
const require = createRequire(import.meta.url);
const { chromium } = require(process.env.PLAYWRIGHT_MODULE || "playwright");
const [name, w, h, ...rest] = process.argv.slice(2);
const flags = Object.fromEntries(rest.filter((a) => a.startsWith("--")).map((a) => a.slice(2).split("=")));
const path = rest.find((a) => !a.startsWith("--")) || "/";
const base = process.env.BASE_URL || "http://localhost:3411";
const browser = await chromium.launch({ channel: "chrome" });
const ctx = await browser.newContext({
  viewport: { width: +w, height: +h },
  deviceScaleFactor: +(flags.scale || 1),
  reducedMotion: "reduce" in flags ? "reduce" : "no-preference",
  hasTouch: +w < 700,
  isMobile: +w < 700,
});
const page = await ctx.newPage();
const errors = [];
page.on("console", (m) => m.type() === "error" && errors.push(m.text()));
page.on("pageerror", (e) => errors.push(String(e)));
await page.goto(base + path, { waitUntil: "networkidle" });
await page.waitForTimeout(2200);
const out = (s) => `.impeccable/review/${name}${s}.png`;
if ("full" in flags) {
  // Walk the page first so lazy images and scroll-driven states settle.
  const total = await page.evaluate(() => document.documentElement.scrollHeight);
  for (let y = 0; y < total; y += +h) { await page.evaluate((v) => scrollTo(0, v), y); await page.waitForTimeout(120); }
  await page.evaluate(() => scrollTo(0, 0));
  await page.waitForTimeout(300);
  await page.screenshot({ path: out(""), fullPage: true });
}
for (const y of (flags.y || "").split(",").filter(Boolean)) {
  await page.evaluate((v) => scrollTo(0, v), +y);
  await page.waitForTimeout(700);
  if (flags.hover) { const [x, yy] = flags.hover.split(",").map(Number); await page.mouse.move(x - 40, yy - 30); await page.mouse.move(x, yy, { steps: 12 }); await page.waitForTimeout(500); }
  await page.screenshot({ path: out(`-y${y}`) });
}
const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
console.log(JSON.stringify({ name, overflow, height: await page.evaluate(() => document.documentElement.scrollHeight), errors: errors.slice(0, 5) }));
await browser.close();
