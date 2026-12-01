const { chromium } = require("playwright");
const fs = require("node:fs/promises");

const baseUrl = process.env.REVDASH_URL || "http://127.0.0.1:8765/revdash/";
const baseOrigin = new URL(baseUrl).origin;
const captureDir = process.env.REVDASH_CAPTURE_DIR || "captures";
const sizes = [[1920,1080],[1366,768],[1280,720],[800,480],[844,390],[390,844]];

(async () => {
  await fs.mkdir(captureDir, { recursive: true });
  const browser = await chromium.launch({ headless: true, executablePath: process.env.CHROME_PATH, args: ["--no-sandbox"] });
  const page = await browser.newPage({ viewport: { width: 1920, height: 1080 } });
  const errors = [], externalRequests = [], telemetryRequests = [], responseFailures = [];
  page.on("pageerror", error => errors.push(String(error)));
  page.on("console", message => { if (message.type() === "error") errors.push(message.text()); });
  page.on("request", request => {
    const url = new URL(request.url());
    if (url.origin !== baseOrigin) externalRequests.push(request.url());
    if (url.pathname.includes("/api/telemetry")) telemetryRequests.push(request.url());
  });
  page.on("response", response => { if (response.status() >= 400) responseFailures.push({ status: response.status(), url: response.url() }); });
  const response = await page.goto(baseUrl, { waitUntil: "networkidle" });
  await page.waitForTimeout(700);
  await page.screenshot({ path: `${captureDir}/gallery.png`, fullPage: true });
  const modes = ["oem","hybrid","digital","sport","eco","legacy2","legacy3"];
  let demoFrames = [];
  for (const mode of modes) {
    await page.locator(`[data-mode="${mode}"]`).click();
    await page.waitForTimeout(350);
    await page.frameLocator("#dash-frame").locator("#dash").waitFor();
    if (mode === "oem") {
      const frame = page.frameLocator("#dash-frame");
      demoFrames.push((await frame.locator("#frameText").textContent()).trim());
      await page.waitForTimeout(350);
      demoFrames.push((await frame.locator("#frameText").textContent()).trim());
    }
    await page.locator(".panel").screenshot({ path: `${captureDir}/${mode}.png` });
  }
  const viewports = [];
  for (const [width, height] of sizes) {
    await page.setViewportSize({ width, height });
    await page.waitForTimeout(100);
    viewports.push({ width, height, overflow: await page.evaluate(() => document.documentElement.scrollWidth > innerWidth) });
  }
  await page.setViewportSize({ width: 1920, height: 1080 });
  await page.locator('[data-tool="datalog"]').click();
  await page.waitForTimeout(250);
  const datalogCanvas = await page.frameLocator("#dash-frame").locator("#dash").count();
  const tools = [];
  for (const tool of ["workshop", "datalog", "modular"]) {
    await page.locator(`[data-tool="${tool}"]`).click();
    await page.waitForTimeout(250);
    await page.locator(".panel").screenshot({ path: `${captureDir}/tool-${tool}.png` });
    tools.push({ tool, canvas: await page.frameLocator("#dash-frame").locator("#dash").count() });
  }
  const heritage = [];
  for (const [slug, path] of [["p0-1", "heritage/p0-1.html"], ["fullscreen", "heritage/fullscreen-concept.html"]]) {
    await page.locator(`[data-heritage="${path}"]`).click();
    await page.waitForTimeout(350);
    await page.locator(".panel").screenshot({ path: `${captureDir}/heritage-${slug}.png` });
    heritage.push({ slug, loaded: (await page.locator("#dash-frame").getAttribute("src")).includes(path) });
  }
  const storedPanel = await page.evaluate(() => localStorage.getItem("revdash:selected-panel"));
  const frame = page.locator("#dash-frame");
  await page.evaluate(() => localStorage.setItem("pavi-h56-b1c-auto-reconnect-v1", JSON.stringify({ endpoint: "https://invalid.example/api/telemetry", rpmMax: 8000 })));
  await frame.evaluate(el => { el.src = "main-assets/dashboard/index.html?mode=live&panel=oem"; });
  await page.waitForTimeout(500);
  const forcedDemoMode = await page.frameLocator("#dash-frame").locator("#srcText").textContent();
  const liveToggleCount = await page.frameLocator("#dash-frame").locator("#toggleMode, #endpoint").count();
  const staleEndpointWasNotUsed = await page.evaluate(() => {
    const value = localStorage.getItem("pavi-h56-b1c-auto-reconnect-v1");
    return JSON.parse(value).endpoint === "https://invalid.example/api/telemetry";
  });
  await page.reload({ waitUntil: "networkidle" });
  await page.waitForTimeout(350);
  const restoredPanel = new URLSearchParams((await page.locator("#dash-frame").getAttribute("src")).split("?")[1]).get("panel");
  const result = {
    httpStatus: response.status(), title: await page.title(),
    dashboardCount: await page.locator("#dashboard-gallery [data-mode]").count(),
    engineeringToolCount: await page.locator("#engineering-tools [data-tool]").count(),
    viewports, datalogCanvas, tools, heritage, storedPanel, restoredPanel, demoFrames, forcedDemoMode, liveToggleCount, staleEndpointWasNotUsed, errors, externalRequests, telemetryRequests, responseFailures
  };
  await browser.close();
  console.log(JSON.stringify(result, null, 2));
  if (result.httpStatus !== 200 || result.dashboardCount !== 7 || result.viewports.some(v => v.overflow) || errors.length || externalRequests.length || telemetryRequests.length || responseFailures.length || datalogCanvas !== 1 || tools.some(t => t.canvas !== 1) || heritage.some(h => !h.loaded) || storedPanel !== "legacy3" || restoredPanel !== "legacy3" || demoFrames[0] === demoFrames[1] || forcedDemoMode !== "DEMO" || liveToggleCount !== 0 || !staleEndpointWasNotUsed) process.exitCode = 1;
})().catch(error => { console.error(error); process.exit(1); });
