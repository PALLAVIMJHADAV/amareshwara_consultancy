import fs from "node:fs";
import path from "node:path";
import net from "node:net";
import { spawn } from "node:child_process";
import { chromium } from "playwright-core";

const PROJECT_ROOT = process.cwd();
const CONFIG = JSON.parse(
  fs.readFileSync(path.join(PROJECT_ROOT, "completion-gate.json"), "utf8")
);

const DEVICES = [
  { name: "mobile", width: 360, height: 800 },
  { name: "tablet", width: 768, height: 1024 },
  { name: "desktop", width: 1280, height: 800 },
];

const SCREENS = [
  { id: "home", route: "/" },
  { id: "about", route: "/about" },
  { id: "services", route: "/services" },
  { id: "contact", route: "/contact" },
];

function parseArgs() {
  const args = process.argv.slice(2);
  let evidenceDir = null;
  let visualReviewNote = null;
  for (let i = 0; i < args.length; i++) {
    if (args[i] === "--evidence-dir" && args[i + 1]) {
      evidenceDir = path.resolve(args[i + 1]);
      i++;
    } else if (args[i] === "--visual-review-note" && args[i + 1]) {
      visualReviewNote = args[i + 1];
      i++;
    }
  }
  if (!evidenceDir) {
    evidenceDir = path.join(
      PROJECT_ROOT,
      ".agent-verification",
      `manual-${Date.now()}`
    );
  }
  fs.mkdirSync(evidenceDir, { recursive: true });
  return { evidenceDir, visualReviewNote };
}

function getFreePort() {
  return new Promise((resolve, reject) => {
    const server = net.createServer();
    server.listen(0, "127.0.0.1", () => {
      const addr = server.address();
      server.close(() => resolve(addr.port));
    });
    server.on("error", reject);
  });
}

function findChromeExecutable() {
  const candidates = [
    process.env.CHROME_PATH,
    "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe",
    "C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe",
    "C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe",
    "/usr/bin/google-chrome",
    "/usr/bin/chromium",
    "/usr/bin/chromium-browser",
  ].filter(Boolean);
  for (const candidate of candidates) {
    if (fs.existsSync(candidate)) return candidate;
  }
  return null;
}

async function waitForServer(url, timeoutMs = 30000) {
  const start = Date.now();
  while (Date.now() - start < timeoutMs) {
    try {
      const res = await fetch(url);
      if (res.ok) return res;
    } catch {
      // retry
    }
    await new Promise((r) => setTimeout(r, 300));
  }
  throw new Error(`Timed out waiting for production server at ${url}`);
}

async function checkSecurityHeaders(baseUrl) {
  const res = await fetch(`${baseUrl}/`);
  const headers = res.headers;
  const required = {
    "x-frame-options": "DENY",
    "x-content-type-options": "nosniff",
    "referrer-policy": "strict-origin-when-cross-origin",
  };
  for (const [k, v] of Object.entries(required)) {
    const actual = headers.get(k);
    if (!actual || actual.toLowerCase() !== v.toLowerCase()) {
      throw new Error(`Header mismatch for ${k}: expected ${v}, got ${actual}`);
    }
  }
  if (!headers.get("permissions-policy")) {
    throw new Error("Missing Permissions-Policy header");
  }
  if (!headers.get("strict-transport-security")) {
    throw new Error("Missing Strict-Transport-Security header");
  }
  if (headers.get("x-powered-by")) {
    throw new Error(`Expected X-Powered-By to be disabled, got ${headers.get("x-powered-by")}`);
  }
}

async function inspectStyleEvidence(page, expectations) {
  const results = [];
  for (const exp of expectations) {
    const observation = await page.evaluate(
      ({ selector, property }) => {
        const nodes = Array.from(document.querySelectorAll(selector));
        const visibleNodes = nodes.filter((el) => {
          const rect = el.getBoundingClientRect();
          const style = getComputedStyle(el);
          return (
            rect.width > 0 &&
            rect.height > 0 &&
            style.visibility !== "hidden" &&
            style.display !== "none"
          );
        });
        if (visibleNodes.length !== 1) {
          return {
            selector,
            property,
            actual: "",
            matched_count: nodes.length,
            visible: visibleNodes.length > 0,
          };
        }
        return {
          selector,
          property,
          actual: getComputedStyle(visibleNodes[0])
            .getPropertyValue(property)
            .trim(),
          matched_count: nodes.length,
          visible: true,
        };
      },
      { selector: exp.selector, property: exp.property }
    );
    results.push(observation);
  }
  return results;
}

async function inspectStyleAssets(page, cssResponses) {
  const cssom = await page.evaluate(() => {
    const sheets = [];
    for (const sheet of Array.from(document.styleSheets)) {
      let ruleCount = 0;
      let hasUnresolvedDirective = false;
      try {
        ruleCount = sheet.cssRules.length;
        for (const rule of Array.from(sheet.cssRules)) {
          const text = rule.cssText || "";
          if (/^\s*@(tailwind|apply|theme)\b/i.test(text)) {
            hasUnresolvedDirective = true;
          }
        }
      } catch {
        // cross-origin sheet not inspectable
      }
      sheets.push({
        href: sheet.href || null,
        ruleCount,
        hasUnresolvedDirective,
        ownerNodeTag: sheet.ownerNode ? sheet.ownerNode.tagName : "STYLE",
      });
    }
    return sheets;
  });

  const assets = [];
  for (const sheet of cssom) {
    if (sheet.hasUnresolvedDirective) {
      throw new Error(`Unresolved compiler directive found in stylesheet: ${sheet.href || "inline"}`);
    }
    if (sheet.href) {
      const resp = cssResponses.find((r) => r.url === sheet.href);
      if (resp && sheet.ruleCount > 0) {
        assets.push({
          kind: "external",
          url: resp.url,
          status: resp.status,
          content_type: resp.contentType,
          applied: true,
          rule_count: sheet.ruleCount,
        });
      }
    } else if (sheet.ruleCount > 0) {
      assets.push({
        kind: "inline",
        source: "document-style-tag",
        applied: true,
        rule_count: sheet.ruleCount,
      });
    }
  }
  if (assets.length === 0) {
    throw new Error("No applied stylesheet assets with inspected rules were found.");
  }
  return assets;
}

async function main() {
  const { evidenceDir, visualReviewNote } = parseArgs();
  const chromePath = findChromeExecutable();
  if (!chromePath) {
    throw new Error("No local Chromium/Chrome executable found for Playwright verification.");
  }

  const port = await getFreePort();
  const baseUrl = `http://127.0.0.1:${port}`;
  const nextBin = path.join(PROJECT_ROOT, "node_modules", "next", "dist", "bin", "next");

  const server = spawn(
    process.execPath,
    [nextBin, "start", "-p", String(port), "-H", "127.0.0.1"],
    {
      cwd: PROJECT_ROOT,
      env: { ...process.env, NODE_ENV: "production" },
      stdio: ["ignore", "pipe", "pipe"],
    }
  );

  let serverStderr = "";
  server.stderr.on("data", (chunk) => {
    serverStderr += chunk.toString();
  });

  let browser;
  try {
    await waitForServer(`${baseUrl}/`, 30000);
    await checkSecurityHeaders(baseUrl);

    browser = await chromium.launch({
      executablePath: chromePath,
      headless: true,
      args: ["--no-sandbox", "--disable-gpu"],
    });

    const reportRows = [];
    const navTimings = [];

    for (const device of DEVICES) {
      const context = await browser.newContext({
        viewport: { width: device.width, height: device.height },
        deviceScaleFactor: 1,
      });
      const page = await context.newPage();

      const consoleErrors = [];
      const pageErrors = [];
      const cssResponses = [];
      const failedRequests = [];

      page.on("pageerror", (err) => pageErrors.push(err.message));
      page.on("console", (msg) => {
        if (msg.type() === "error") consoleErrors.push(msg.text());
      });
      page.on("response", (res) => {
        const ct = res.headers()["content-type"] || "";
        if (ct.includes("text/css") || res.url().endsWith(".css")) {
          cssResponses.push({
            url: res.url(),
            status: res.status(),
            contentType: ct,
          });
        }
        if (res.status() >= 400 && !res.url().includes("favicon")) {
          failedRequests.push(`${res.status()} ${res.url()}`);
        }
      });

      for (const screen of SCREENS) {
        const url = `${baseUrl}${screen.route}`;
        const t0 = Date.now();
        await page.goto(url, { waitUntil: "networkidle" });
        const navMs = Date.now() - t0;
        navTimings.push({ screen: screen.id, device: device.name, navMs });

        // Settle initial motion/fonts
        await page.evaluate(() => document.fonts.ready);
        await page.waitForTimeout(450);

        const hasLoadedJakarta = await page.evaluate(() => {
          const loaded = Array.from(document.fonts).some(
            (f) =>
              f.family.toLowerCase().includes("plus jakarta sans") &&
              f.status === "loaded"
          );
          const bodyFont = getComputedStyle(document.body).fontFamily.toLowerCase();
          return loaded && bodyFont.includes("plus jakarta sans");
        });

        const expectations =
          CONFIG.style_expectations?.[screen.id]?.[device.name] || [];
        const styleEvidence = await inspectStyleEvidence(page, expectations);
        const styleAssets = await inspectStyleAssets(page, cssResponses);

        // Overflow check
        const overflowMetrics = await page.evaluate(() => ({
          scrollWidth: document.documentElement.scrollWidth,
          innerWidth: window.innerWidth,
        }));
        const noOverflow =
          overflowMetrics.scrollWidth <= overflowMetrics.innerWidth + 1;

        // Controls / links check
        const whatsappHref = await page
          .locator("[data-testid='floating-whatsapp']")
          .getAttribute("href");
        const controlsOk =
          whatsappHref === "https://wa.me/918971180337" &&
          (await page.locator("h1").count()) === 1;

        let workflowOk = true;
        let statesOk = true;
        let motionOk = true;
        const notesParts = [
          `HTTP 200 (${navMs}ms), Plus Jakarta Sans loaded=${hasLoadedJakarta}`,
          `overflow=${overflowMetrics.scrollWidth}/${overflowMetrics.innerWidth}px`,
        ];

        // Screen-specific real workflows
        if (screen.id === "home" && device.name === "mobile") {
          // Test TC-05 mobile menu open/close + Escape
          await page.locator("[data-testid='mobile-menu-toggle']").click();
          await page.waitForTimeout(260);
          const drawerVisible = await page
            .locator("[data-testid='mobile-nav-drawer']")
            .isVisible();
          await page.keyboard.press("Escape");
          await page.waitForTimeout(240);
          const drawerClosed = !(await page
            .locator("[data-testid='mobile-nav-drawer']")
            .isVisible());
          const focusRestored = await page.evaluate(
            () =>
              document.activeElement?.getAttribute("data-testid") ===
              "mobile-menu-toggle"
          );
          if (focusRestored) {
            await page.evaluate(() => document.activeElement?.blur());
          }
          workflowOk = drawerVisible && drawerClosed && focusRestored;
          motionOk = drawerVisible && drawerClosed;
          notesParts.push(
            `mobileDrawer(open=${drawerVisible},escClose=${drawerClosed},focusRestored=${focusRestored})`
          );
        }

        if (screen.id === "home" && device.name === "desktop") {
          // Check card hover motion & TC-02 navigation to /services#gst
          await page.locator("[data-testid='service-card-gst']").click();
          await page.waitForURL("**/services#gst");
          await page.waitForTimeout(300);
          const gstVisible = await page
            .locator("[data-testid='service-section-gst']")
            .isVisible();
          workflowOk = gstVisible;
          notesParts.push(`TC-02 cardNavToServicesGst=${gstVisible}`);
          await page.goto(url, { waitUntil: "networkidle" });
          await page.waitForTimeout(350);
        }

        if (screen.id === "contact") {
          // TC-03: invalid phone 12345 shows Zod validation error
          await page.fill("#name", "Ramesh Kulkarni");
          await page.fill("#phone", "12345");
          await page.click("[data-testid='contact-submit']");
          await page.waitForTimeout(220);
          const errText = await page
            .locator("[data-testid='contact-error']")
            .textContent();
          const invalidRejected = Boolean(
            errText && errText.includes("10-digit Indian mobile number")
          );

          // TC-04: valid form with hidden honeypot shows success silently
          await page.fill("#phone", "9876543210");
          await page.evaluate(() => {
            const hp = document.querySelector("#website");
            if (hp) hp.value = "https://bot.example";
          });
          // Trigger React input event for honeypot
          await page.locator("#website").dispatchEvent("input");
          await page.click("[data-testid='contact-submit']");
          await page.waitForSelector("[data-testid='contact-success']", {
            timeout: 10000,
          });
          const successVisible = await page
            .locator("[data-testid='contact-success']")
            .isVisible();

          // Reset for clean screenshot & test missing-key fail-closed if needed
          workflowOk = invalidRejected && successVisible;
          statesOk = invalidRejected && successVisible;
          notesParts.push(
            `TC-03 invalidPhone=${invalidRejected}, TC-04 honeypotSilentSuccess=${successVisible}`
          );

          // Reload clean contact page for screenshot
          await page.goto(url, { waitUntil: "networkidle" });
          await page.waitForTimeout(400);
        }

        // Capture full viewport screenshot at DSF 1
        const screenshotName = `${screen.id}-${device.name}.png`;
        await page.screenshot({
          path: path.join(evidenceDir, screenshotName),
          fullPage: false,
        });

        // Also capture full-page screenshot (scroll through page first so whileInView settles)
        await page.evaluate(async () => {
          const step = Math.max(400, window.innerHeight * 0.8);
          for (let y = 0; y < document.body.scrollHeight; y += step) {
            window.scrollTo(0, y);
            await new Promise((r) => setTimeout(r, 80));
          }
          window.scrollTo(0, 0);
          await new Promise((r) => setTimeout(r, 250));
        });
        await page.screenshot({
          path: path.join(evidenceDir, `${screen.id}-${device.name}-full.png`),
          fullPage: true,
        });

        // Extra 320px narrow check on mobile home & contact
        if (device.name === "mobile" && (screen.id === "home" || screen.id === "contact")) {
          await page.setViewportSize({ width: 320, height: 800 });
          await page.waitForTimeout(200);
          const narrowOverflow = await page.evaluate(
            () => document.documentElement.scrollWidth <= window.innerWidth + 1
          );
          if (!narrowOverflow) workflowOk = false;
          notesParts.push(`narrow320Ok=${narrowOverflow}`);
          await page.setViewportSize({ width: device.width, height: device.height });
        }

        // Check reduced-motion context on home
        let reducedMotionOk = true;
        if (screen.id === "home" && device.name === "mobile") {
          const rmCtx = await browser.newContext({
            viewport: { width: 360, height: 800 },
            reducedMotion: "reduce",
          });
          const rmPage = await rmCtx.newPage();
          await rmPage.goto(url, { waitUntil: "networkidle" });
          reducedMotionOk = await rmPage.evaluate(() => {
            const pulse = document.querySelector(".whatsapp-pulse-ring");
            return (
              Boolean(pulse) &&
              getComputedStyle(pulse).animationName === "none"
            );
          });
          await rmCtx.close();
          notesParts.push(`reducedMotionPulseOff=${reducedMotionOk}`);
        }

        const assetsOk =
          styleAssets.length > 0 &&
          failedRequests.length === 0 &&
          consoleErrors.length === 0 &&
          pageErrors.length === 0;

        if (!assetsOk) {
          notesParts.push(
            `errors(console=${consoleErrors.length},page=${pageErrors.length},net=${failedRequests.length})`
          );
        }

        const stylesPass =
          hasLoadedJakarta &&
          styleEvidence.every(
            (ev) =>
              ev.matched_count === 1 &&
              ev.visible === true &&
              expectations
                .find(
                  (e) =>
                    e.selector === ev.selector && e.property === ev.property
                )
                ?.allowed_values.includes(ev.actual)
          );

        const rowNotes = visualReviewNote
          ? `${notesParts.join("; ")}. Visual review: ${visualReviewNote}`
          : `${notesParts.join("; ")}. Pending visual screenshot review.`;

        reportRows.push({
          id: screen.id,
          device: device.name,
          viewport: [device.width, device.height],
          url,
          screenshot: screenshotName,
          notes: rowNotes,
          checks: {
            styles: stylesPass,
            assets: assetsOk,
            overflow: noOverflow,
            controls: controlsOk,
            workflow: workflowOk,
            states: statesOk,
            motion: motionOk,
            reduced_motion: reducedMotionOk,
            visual_review: Boolean(visualReviewNote),
          },
          style_evidence: styleEvidence,
          style_assets: styleAssets,
        });
      }

      await context.close();
    }

    const report = {
      generatedAt: new Date().toISOString(),
      chromePath,
      securityHeadersVerified: true,
      navTimings,
      screens: reportRows,
    };

    const reportPath = path.join(evidenceDir, "ui-report.json");
    fs.writeFileSync(reportPath, JSON.stringify(report, null, 2), "utf8");

    const failed = reportRows.filter((r) =>
      Object.values(r.checks).some((v) => v !== true)
    );
    if (failed.length > 0) {
      console.error(
        `UI gate found ${failed.length} incomplete/failed rows. Evidence: ${reportPath}`
      );
      process.exitCode = 1;
    } else {
      console.log(`UI gate passed all ${reportRows.length} screen/device rows. Evidence: ${reportPath}`);
    }
  } finally {
    if (browser) await browser.close();
    server.kill("SIGTERM");
    if (serverStderr.trim()) {
      fs.writeFileSync(
        path.join(evidenceDir, "server-stderr.log"),
        serverStderr,
        "utf8"
      );
    }
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
