import { chromium } from "playwright";
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const BASE = process.env.AUDIT_BASE_URL || "http://localhost:3000";
const VIEWPORTS = [
  { name: "320", width: 320, height: 720 },
  { name: "375", width: 375, height: 812 },
  { name: "390", width: 390, height: 844 },
  { name: "430", width: 430, height: 932 },
  { name: "768", width: 768, height: 1024 },
];
const PAGES = ["/", "/properties", "/about"];
const OUT = join(process.cwd(), "scripts", "audit-output");

mkdirSync(OUT, { recursive: true });

async function measurePage(page, path) {
  await page.goto(`${BASE}${path}`, { waitUntil: "networkidle", timeout: 60000 });
  await page.waitForTimeout(400);

  return page.evaluate(() => {
    const doc = document.documentElement;
    const body = document.body;
    const scrollWidth = Math.max(doc.scrollWidth, body.scrollWidth);
    const clientWidth = doc.clientWidth;
    const overflowX = scrollWidth - clientWidth;

    const offenders = [];
    const all = Array.from(document.querySelectorAll("body *"));
    for (const el of all) {
      const style = window.getComputedStyle(el);
      if (style.display === "none" || style.visibility === "hidden") continue;
      const rect = el.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) continue;
      if (rect.right > clientWidth + 1 || rect.left < -1) {
        const tag = el.tagName.toLowerCase();
        const cls = typeof el.className === "string" ? el.className.slice(0, 80) : "";
        offenders.push({
          tag,
          cls,
          left: Math.round(rect.left),
          right: Math.round(rect.right),
          width: Math.round(rect.width),
        });
        if (offenders.length >= 12) break;
      }
    }

    const header = document.querySelector("header");
    const headerRect = header?.getBoundingClientRect();
    const menuBtn = document.querySelector('button[aria-controls="mobile-menu"]');
    const logo = header?.querySelector("img");
    const logoRect = logo?.getBoundingClientRect();

    return {
      overflowX,
      scrollWidth,
      clientWidth,
      offenders,
      headerHeight: headerRect ? Math.round(headerRect.height) : null,
      logoWidth: logoRect ? Math.round(logoRect.width) : null,
      logoHeight: logoRect ? Math.round(logoRect.height) : null,
      menuVisible: menuBtn
        ? window.getComputedStyle(menuBtn).display !== "none"
        : false,
      h1: document.querySelector("h1")?.textContent?.trim()?.slice(0, 80) || null,
    };
  });
}

async function openMobileMenu(page) {
  const btn = page.locator('button[aria-controls="mobile-menu"]');
  if (await btn.isVisible()) {
    await btn.click();
    await page.waitForTimeout(350);
    const menu = page.locator("#mobile-menu");
    const visible = await menu.isVisible().catch(() => false);
    const wa = page.locator('#mobile-menu a[aria-label*="WhatsApp"]');
    const waVisible = await wa.first().isVisible().catch(() => false);
    await btn.click();
    await page.waitForTimeout(250);
    return { menuOpened: visible, whatsappInMenu: waVisible };
  }
  return { menuOpened: false, whatsappInMenu: false, skipped: true };
}

async function openPropertyModal(page) {
  const details = page.getByRole("button", { name: /view details/i }).first();
  if (!(await details.isVisible().catch(() => false))) {
    return { opened: false };
  }
  await details.click();
  await page.waitForTimeout(400);
  const dialog = page.locator('[role="dialog"]');
  const opened = await dialog.isVisible().catch(() => false);
  const metrics = opened
    ? await page.evaluate(() => {
        const dialog = document.querySelector('[role="dialog"]');
        const panel = dialog?.querySelector(".relative.z-10");
        const rect = panel?.getBoundingClientRect();
        return {
          panelHeight: rect ? Math.round(rect.height) : null,
          viewportHeight: window.innerHeight,
          fitsViewport: rect ? rect.height <= window.innerHeight + 2 : false,
          hasScrollableBody: Boolean(
            panel?.querySelector(".overflow-y-auto"),
          ),
        };
      })
    : {};
  await page.keyboard.press("Escape");
  await page.waitForTimeout(250);
  return { opened, ...metrics };
}

const browser = await chromium.launch({ headless: true });
const report = [];

try {
  for (const vp of VIEWPORTS) {
    const context = await browser.newContext({
      viewport: { width: vp.width, height: vp.height },
      deviceScaleFactor: 1,
    });
    const page = await context.newPage();

    for (const path of PAGES) {
      const metrics = await measurePage(page, path);
      const shot = join(OUT, `${vp.name}${path === "/" ? "-home" : path.replace("/", "-")}.png`);
      await page.screenshot({ path: shot, fullPage: false });

      let menu = null;
      let modal = null;
      if (path === "/") {
        menu = await openMobileMenu(page);
      }
      if (path === "/properties") {
        modal = await openPropertyModal(page);
        menu = await openMobileMenu(page);
      }
      if (path === "/about") {
        menu = await openMobileMenu(page);
      }

      const entry = {
        viewport: vp.name,
        path,
        ...metrics,
        menu,
        modal,
        screenshot: shot,
        status: metrics.overflowX > 1 ? "FAIL" : "PASS",
      };
      report.push(entry);
      console.log(
        `${entry.status} ${vp.name}px ${path} overflowX=${metrics.overflowX} offenders=${metrics.offenders.length}`,
      );
    }

    await context.close();
  }
} finally {
  await browser.close();
}

const outFile = join(OUT, "report.json");
writeFileSync(outFile, JSON.stringify(report, null, 2));
console.log(`\nWrote ${outFile}`);
const fails = report.filter((r) => r.status === "FAIL");
console.log(`Fails: ${fails.length}/${report.length}`);
process.exit(fails.length ? 1 : 0);
