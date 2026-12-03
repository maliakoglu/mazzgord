const { spawn } = require("child_process");
const puppeteer = require("puppeteer");
const fs = require("fs");
const path = require("path");

const PORT = 3100;
const BASE = `http://localhost:${PORT}`;
const OUT = path.resolve(__dirname, "..", "tests", "screenshots");

const PAGES = [
  { path: "/", name: "landing-tr" },
  { path: "/en", name: "landing-en" },
];

const IGNORE_CONSOLE = [/\/api\/pricing/, /favicon/, /Failed to load resource/];

function waitForServer(url, timeoutMs = 60000) {
  const start = Date.now();
  return new Promise((resolve, reject) => {
    const tick = async () => {
      try {
        const r = await fetch(url);
        if (r.ok) return resolve();
      } catch { /* henuz hazir degil */ }
      if (Date.now() - start > timeoutMs) return reject(new Error("Dev server baslamadi"));
      setTimeout(tick, 500);
    };
    tick();
  });
}

async function auditPage(browser, target) {
  const page = await browser.newPage();
  await page.setViewport({ width: 1440, height: 900 });

  const consoleErrors = [];
  const pageErrors = [];
  page.on("console", (m) => {
    if (m.type() === "error" && !IGNORE_CONSOLE.some((re) => re.test(m.text()))) {
      consoleErrors.push(m.text());
    }
  });
  page.on("pageerror", (e) => pageErrors.push(e.message));

  const result = { name: target.name, path: target.path, checks: {}, consoleErrors, pageErrors };

  try {
    await page.goto(BASE + target.path, { waitUntil: "networkidle2", timeout: 45000 });
    await new Promise((r) => setTimeout(r, 2500));

    const data = await page.evaluate(() => {
      const h1 = document.querySelector("h1");
      const navLinks = document.querySelectorAll(".landing-root .nav-link");
      const sections = document.querySelectorAll(".landing-root section");
      const footer = document.querySelector(".landing-root .site-footer");
      const price = document.querySelector(".quote-price-display");
      const imgs = Array.from(document.querySelectorAll(".landing-root img"));
      const brokenImgs = imgs
        .filter((i) => i.complete && i.naturalWidth === 0)
        .map((i) => i.getAttribute("src"));
      return {
        h1: h1 ? h1.textContent.trim() : "",
        navCount: navLinks.length,
        sectionCount: sections.length,
        hasFooter: !!footer,
        footerText: footer ? footer.textContent.slice(0, 120) : "",
        price: price ? price.textContent.trim() : "",
        imgCount: imgs.length,
        brokenImgs,
        htmlLang: document.documentElement.lang,
        title: document.title,
      };
    });

    result.data = data;
    result.checks.h1 = data.h1.length > 10;
    result.checks.nav = data.navCount === 6;
    result.checks.sections = data.sectionCount >= 8;
    result.checks.footer = data.hasFooter;
    result.checks.price = data.price !== "" && data.price !== "…" && !data.price.startsWith("0 ");
    result.checks.images = data.imgCount > 0 && data.brokenImgs.length === 0;
    result.checks.lang = target.name.endsWith("en") ? data.htmlLang === "en" : data.htmlLang === "tr";
    result.checks.noConsoleErrors = consoleErrors.length === 0;
    result.checks.noPageErrors = pageErrors.length === 0;

    fs.mkdirSync(OUT, { recursive: true });
    await page.screenshot({
      path: path.join(OUT, `${target.name}.png`),
      fullPage: true,
    });

    // Mobil
    await page.setViewport({ width: 390, height: 844 });
    await new Promise((r) => setTimeout(r, 800));
    await page.screenshot({
      path: path.join(OUT, `${target.name}-mobile.png`),
      fullPage: true,
    });
  } catch (err) {
    result.fatal = err.message;
  } finally {
    await page.close();
  }
  return result;
}

(async () => {
  console.log("Dev server baslatiliyor...");
  const dev = spawn("npx", ["vite", "--port", String(PORT), "--strictPort", "--host"], {
    stdio: "ignore",
    detached: false,
  });

  let browser;
  try {
    await waitForServer(BASE);
    console.log("Dev server hazir:", BASE);

    browser = await puppeteer.launch({
      headless: "new",
      args: ["--no-sandbox", "--disable-setuid-sandbox"],
    });

    const results = [];
    for (const p of PAGES) {
      console.log("Test ediliyor:", p.path);
      results.push(await auditPage(browser, p));
    }

    let failed = 0;
    for (const r of results) {
      console.log("\n=== " + r.name + " (" + r.path + ") ===");
      if (r.fatal) {
        console.log("  FATAL:", r.fatal);
        failed++;
        continue;
      }
      console.log("  title   :", r.data.title);
      console.log("  h1      :", r.data.h1.slice(0, 70));
      console.log("  lang    :", r.data.htmlLang);
      console.log("  nav     :", r.data.navCount, "link");
      console.log("  sections:", r.data.sectionCount);
      console.log("  price   :", r.data.price);
      console.log("  images  :", r.data.imgCount, "adet, kirik:", r.data.brokenImgs.length);
      if (r.data.brokenImgs.length) console.log("  KIRIK   :", r.data.brokenImgs);
      for (const [k, v] of Object.entries(r.checks)) {
        if (!v) { console.log("  FAIL    :", k); failed++; }
      }
      if (r.consoleErrors.length) console.log("  console :", r.consoleErrors.slice(0, 3));
      if (r.pageErrors.length) console.log("  pageerr :", r.pageErrors.slice(0, 3));
    }

    console.log("\n========================================");
    console.log(failed === 0 ? "SONUC: TUM KONTROLLER GECTI" : `SONUC: ${failed} KONTROL BASARISIZ`);
    console.log("Ekran goruntuleri: tests/screenshots/");
    console.log("========================================");
  } finally {
    if (browser) await browser.close();
    dev.kill("SIGTERM");
  }
})();
