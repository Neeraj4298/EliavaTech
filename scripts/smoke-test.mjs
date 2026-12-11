import { createRequire } from "node:module";
import { spawn } from "node:child_process";

const require = createRequire(import.meta.url);
let playwrightCore;
try {
  playwrightCore = require("playwright-core");
} catch {
  playwrightCore = require("/home/racharlaneeraj/gstack/node_modules/playwright-core");
}
const { chromium } = playwrightCore;

const PORT = Number(process.env.SMOKE_PORT || 4340);
const BASE_URL = `http://127.0.0.1:${PORT}`;

const ROUTES = [
  "/",
  "/services",
  "/services/web-development",
  "/services/custom-software",
  "/services/integrations-automation",
  "/services/deployment-hosting",
  "/services/upgrades-and-fixes",
  "/services/ongoing-support",
  "/industries",
  "/industries/clinics",
  "/work",
  "/work/clinic-booking-system",
  "/pricing",
  "/about",
  "/blog",
  "/blog/how-much-does-a-business-website-cost-in-india",
  "/contact",
  "/privacy",
  "/terms",
  "/cookies",
];

async function main() {
  const server = spawn("node", [".next/standalone/server.js"], {
    stdio: "pipe",
    env: {
      ...process.env,
      NODE_ENV: "production",
      PORT: String(PORT),
      HOSTNAME: "127.0.0.1",
    },
  });

  await new Promise((resolve, reject) => {
    const timer = setTimeout(
      () => reject(new Error("Standalone server start timeout")),
      12_000
    );
    server.stdout.on("data", (chunk) => {
      if (chunk.toString().includes("Ready")) {
        clearTimeout(timer);
        resolve();
      }
    });
    server.stderr.on("data", (chunk) => process.stderr.write(chunk));
  });

  const browser = await chromium
    .launch({
      executablePath: "/usr/bin/google-chrome",
      args: ["--no-sandbox", "--disable-gpu-vsync"],
    })
    .catch(() => chromium.launch({ args: ["--no-sandbox"] }));

  const failures = [];

  try {
    const healthRes = await fetch(`${BASE_URL}/api/health`);
    const healthJson = await healthRes.json();
    if (!healthRes.ok || !healthJson?.ok) {
      failures.push(`/api/health failed (${healthRes.status})`);
    }

    const sitemapXml = await (await fetch(`${BASE_URL}/sitemap.xml`)).text();
    for (const slug of [
      "web-development",
      "custom-software",
      "integrations-automation",
      "deployment-hosting",
      "upgrades-and-fixes",
      "ongoing-support",
    ]) {
      if (!sitemapXml.includes(`/services/${slug}</loc>`)) {
        failures.push(`Missing /services/${slug} in sitemap.xml`);
      }
    }
    if (
      !sitemapXml.includes(
        "/blog/how-much-does-a-business-website-cost-in-india</loc>"
      )
    ) {
      failures.push("Published blog posts missing from sitemap.xml");
    }

    for (const [from, to] of [
      ["/services/ecommerce", "/services/web-development"],
      ["/services/whatsapp-ai-automation", "/services/integrations-automation"],
      ["/services/cloud-support", "/services/ongoing-support"],
    ]) {
      const r = await fetch(`${BASE_URL}${from}`, { redirect: "manual" });
      const loc = r.headers.get("location") || "";
      if (r.status !== 308 || !loc.endsWith(to)) {
        failures.push(`Redirect ${from} -> expected 308 ${to}, got ${r.status}`);
      }
    }

    for (const theme of ["light", "dark"]) {
      for (const width of [375, 1440]) {
        const context = await browser.newContext({
          viewport: { width, height: 900 },
          colorScheme: theme,
        });
        const page = await context.newPage();
        await page.addInitScript((th) => {
          localStorage.setItem("eliavatech-theme", th);
        }, theme);

        for (const route of ROUTES) {
          const consoleErrors = [];
          const failedAssets = [];
          const onConsole = (msg) => {
            if (msg.type() === "error") consoleErrors.push(msg.text());
          };
          const onResp = (resp) => {
            if (resp.status() >= 400) {
              failedAssets.push(`${resp.status()} ${resp.url()}`);
            }
          };
          page.on("console", onConsole);
          page.on("response", onResp);

          const res = await page.goto(`${BASE_URL}${route}`, {
            waitUntil: "domcontentloaded",
          });
          const status = res ? res.status() : 0;

          const checks = await page.evaluate(() => ({
            overflow: document.documentElement.scrollWidth > window.innerWidth,
            h1Count: document.querySelectorAll("h1").length,
          }));

          if (status !== 200) {
            failures.push(`[${theme} ${width}px] ${route} status ${status}`);
          }
          if (checks.overflow) {
            failures.push(`[${theme} ${width}px] ${route} horizontal overflow`);
          }
          if (checks.h1Count !== 1) {
            failures.push(
              `[${theme} ${width}px] ${route} h1 count ${checks.h1Count}`
            );
          }
          if (consoleErrors.length > 0) {
            failures.push(
              `[${theme} ${width}px] ${route} console: ${consoleErrors.join(" | ")}`
            );
          }
          if (failedAssets.length > 0) {
            failures.push(
              `[${theme} ${width}px] ${route} 404/error: ${failedAssets.join(" | ")}`
            );
          }

          page.off("console", onConsole);
          page.off("response", onResp);
        }
        await context.close();
      }
    }

    if (failures.length > 0) {
      console.error("SMOKE TEST FAILURES:\n" + failures.join("\n"));
      process.exitCode = 1;
    } else {
      console.log(
        `SMOKE TEST PASSED: ${ROUTES.length} routes verified across light & dark themes at 375px and 1440px (0 console errors, 0 failed assets, 0 overflow, 1 h1 per page).`
      );
    }
  } finally {
    await browser.close();
    server.kill("SIGKILL");
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
