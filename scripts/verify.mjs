// Browser verification against a running server. Uses externally installed
// Playwright and axe (no project dependencies):
//   PLAYWRIGHT_MODULE=/abs/playwright AXE_MODULE=/abs/@axe-core/playwright BASE_URL=http://localhost:3413 node scripts/verify.mjs
import { createRequire } from "node:module";
const require = createRequire(import.meta.url);
const { chromium } = require(process.env.PLAYWRIGHT_MODULE || "playwright");
const AxeBuilder = require(process.env.AXE_MODULE || "@axe-core/playwright").default;
const base = process.env.BASE_URL || "http://localhost:3413";
const routes = ["/", "/projects/tended", "/projects/pushpull", "/projects/ud-cis-bot", "/projects/studyguider", "/projects/starterhelpi", "/projects/foodhunt"];
const sizes = [[375, 812], [390, 844], [768, 1024], [1024, 768], [1440, 900], [1920, 1080]];
const report = { overflow: [], errors: [], axe: [], broken: [], vitals: {}, checks: {} };
const browser = await chromium.launch({ channel: "chrome" });

for (const [w, h] of sizes) {
  const ctx = await browser.newContext({ viewport: { width: w, height: h }, isMobile: w < 700, hasTouch: w < 700 });
  const page = await ctx.newPage();
  page.on("console", (m) => m.type() === "error" && report.errors.push(`${w} ${m.text()}`));
  page.on("pageerror", (e) => report.errors.push(`${w} ${e}`));
  for (const route of routes) {
    const res = await page.goto(base + route, { waitUntil: "networkidle" });
    if (!res.ok()) report.broken.push(`${res.status()} ${route}`);
    const total = await page.evaluate(() => document.documentElement.scrollHeight);
    for (let y = 0; y < total; y += h) { await page.evaluate((v) => scrollTo(0, v), y); await page.waitForTimeout(60); }
    const over = await page.evaluate(() => document.documentElement.scrollWidth - innerWidth);
    if (over > 0) report.overflow.push(`${w} ${route} +${over}px`);
    const bad = await page.evaluate(() => [...document.images].filter((i) => i.complete && !i.naturalWidth).map((i) => i.src));
    report.broken.push(...bad);
    if (w === 390 || w === 1440) {
      await page.evaluate(() => scrollTo(0, 0));
      await page.waitForTimeout(800); // let eased scroll values settle
      const result = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa", "best-practice"]).analyze();
      for (const v of result.violations) report.axe.push(`${w} ${route} ${v.id} (${v.nodes.length}): ${v.nodes[0].target.join(" ")}`);
    }
  }
  await ctx.close();
}

// Web vitals on the home page, desktop and throttled mobile.
for (const [label, w, h, cpu] of [["desktop", 1440, 900, 1], ["mobile-4x-cpu", 390, 844, 4]]) {
  const ctx = await browser.newContext({ viewport: { width: w, height: h }, isMobile: w < 700, hasTouch: w < 700 });
  const page = await ctx.newPage();
  const cdp = await ctx.newCDPSession(page);
  await cdp.send("Emulation.setCPUThrottlingRate", { rate: cpu });
  await page.addInitScript(() => {
    window.__v = { lcp: 0, cls: 0 };
    new PerformanceObserver((l) => { for (const e of l.getEntries()) window.__v.lcp = e.startTime; }).observe({ type: "largest-contentful-paint", buffered: true });
    new PerformanceObserver((l) => { for (const e of l.getEntries()) if (!e.hadRecentInput) window.__v.cls += e.value; }).observe({ type: "layout-shift", buffered: true });
  });
  await page.goto(base + "/", { waitUntil: "networkidle" });
  await page.waitForTimeout(1500);
  // Read LCP before scripted scrolling, which would otherwise promote later headings.
  const lcp = await page.evaluate(() => window.__v.lcp);
  const total = await page.evaluate(() => document.documentElement.scrollHeight);
  // Frame pacing while scrolling the whole page.
  const frames = await page.evaluate(async (total) => {
    const gaps = []; let last = performance.now(); let run = true;
    const tick = (t) => { gaps.push(t - last); last = t; if (run) requestAnimationFrame(tick); };
    requestAnimationFrame(tick);
    for (let y = 0; y < total; y += 40) { scrollTo(0, y); await new Promise((r) => requestAnimationFrame(r)); }
    run = false;
    gaps.sort((a, b) => a - b);
    return { frames: gaps.length, p50: +gaps[Math.floor(gaps.length * 0.5)].toFixed(1), p95: +gaps[Math.floor(gaps.length * 0.95)].toFixed(1), max: +gaps[gaps.length - 1].toFixed(1) };
  }, total);
  const v = await page.evaluate(() => window.__v);
  const bytes = await page.evaluate(() => performance.getEntriesByType("resource").reduce((a, r) => a + (r.transferSize || 0), 0));
  report.vitals[label] = { lcpMs: Math.round(lcp), cls: +v.cls.toFixed(4), scrollFrameMs: frames, transferKB: Math.round(bytes / 1024) };
  await ctx.close();
}

// Interactions.
{
  const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true });
  const page = await ctx.newPage();
  await page.goto(base + "/", { waitUntil: "networkidle" });
  await page.getByRole("button", { name: "Menu" }).click();
  await page.waitForTimeout(600);
  report.checks.menuOpens = await page.locator("#menu[data-open]").isVisible();
  await page.keyboard.press("Escape");
  await page.waitForTimeout(500);
  report.checks.menuEscapeCloses = !(await page.locator("#menu[data-open]").count());
  await ctx.close();
}
{
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 }, permissions: ["clipboard-read", "clipboard-write"] });
  const page = await ctx.newPage();
  await page.goto(base + "/", { waitUntil: "networkidle" });
  await page.keyboard.press("Tab");
  report.checks.skipLinkFirst = await page.evaluate(() => document.activeElement?.className === "skip");
  await page.keyboard.press("Enter");
  report.checks.skipMovesFocus = await page.evaluate(() => document.activeElement?.id === "main");
  await page.getByRole("button", { name: "Copy address" }).click();
  report.checks.copyEmail = (await page.evaluate(() => navigator.clipboard.readText())) === "btzlatin@gmail.com";
  await page.goto(base + "/projects/tended", { waitUntil: "networkidle" });
  report.checks.caseStudyH1 = await page.locator("h1").innerText();
  await ctx.close();
}
{
  // Reduced motion and no JavaScript both leave all content readable.
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 }, reducedMotion: "reduce" });
  const page = await ctx.newPage();
  await page.goto(base + "/", { waitUntil: "networkidle" });
  report.checks.reducedMotionNoPin = await page.evaluate(() => getComputedStyle(document.querySelector(".t-sticky")).position !== "sticky" && !document.documentElement.classList.contains("motion"));
  report.checks.reducedMotionWordsVisible = await page.evaluate(() => getComputedStyle(document.querySelector(".statement-text span:last-child")).opacity === "1");
  await ctx.close();
  const nojs = await browser.newContext({ viewport: { width: 1440, height: 900 }, javaScriptEnabled: false });
  const p2 = await nojs.newPage();
  await p2.goto(base + "/");
  const text = await p2.locator("main").innerText();
  report.checks.noJsContent = ["Innovative Defense Technologies", "Tended", "Push / Pull", "1,770+", "btzlatin"].every((s) => text.includes(s));
  await nojs.close();
}
await browser.close();
console.log(JSON.stringify(report, null, 1));
