import { createRequire } from "node:module";
import { spawn, execFileSync } from "node:child_process";
import { mkdirSync, statSync } from "node:fs";
import { dirname, join, resolve } from "node:path";

const require = createRequire(import.meta.url);
let playwrightCore;
try {
  playwrightCore = require("playwright-core");
} catch {
  playwrightCore = require("/home/racharlaneeraj/gstack/node_modules/playwright-core");
}
const { chromium } = playwrightCore;

const ROOT = resolve(dirname(new URL(import.meta.url).pathname), "..");
const OUT_DIR = join(ROOT, "public", "videos", "industries");
const SAMPLE_DIR = "/tmp/industry-video-samples";

mkdirSync(OUT_DIR, { recursive: true });
mkdirSync(SAMPLE_DIR, { recursive: true });

const BASE_URL = process.env.RECORD_BASE_URL || "http://127.0.0.1:3055";
const FPS = 30;
const DURATION_S = 10;
const TOTAL_FRAMES = FPS * DURATION_S; // 300 frames (10.0s)

const CLIPS = [
  {
    industrySlug: "clinics",
    workSlug: "clinic-booking-system",
    posterTimeSec: 7.4,
    events: [
      { time: 0.0, type: "move", target: "manual-btn", offsetX: -120, offsetY: 140 },
      { time: 1.0, type: "move", target: "working-btn" },
      { time: 1.15, type: "click", target: "working-btn" },
      { time: 2.6, type: "move", target: "slot-0" },
      { time: 2.8, type: "click", target: "slot-0" },
      { time: 4.3, type: "move", target: "slot-1" },
      { time: 4.5, type: "click", target: "slot-1" },
      { time: 6.0, type: "move", target: "confirm-btn" },
      { time: 6.2, type: "click", target: "confirm-btn" },
      { time: 7.4, type: "move", target: "confirm-btn", offsetX: 90, offsetY: 16 },
      { time: 8.9, type: "move", target: "manual-btn" },
      { time: 9.15, type: "click", target: "manual-btn" },
      { time: 10.0, type: "move", target: "manual-btn", offsetX: -120, offsetY: 140 },
    ],
  },
  {
    industrySlug: "retail",
    workSlug: "retail-store-ecommerce",
    posterTimeSec: 7.4,
    events: [
      { time: 0.0, type: "move", target: "manual-btn", offsetX: -120, offsetY: 140 },
      { time: 1.0, type: "move", target: "working-btn" },
      { time: 1.15, type: "click", target: "working-btn" },
      { time: 2.6, type: "move", target: "qty-1" },
      { time: 2.8, type: "click", target: "qty-1" },
      { time: 4.3, type: "move", target: "qty-3" },
      { time: 4.5, type: "click", target: "qty-3" },
      { time: 6.0, type: "move", target: "pay-btn" },
      { time: 6.2, type: "click", target: "pay-btn" },
      { time: 7.4, type: "move", target: "pay-btn", offsetX: 110, offsetY: 16 },
      { time: 8.9, type: "move", target: "manual-btn" },
      { time: 9.15, type: "click", target: "manual-btn" },
      { time: 10.0, type: "move", target: "manual-btn", offsetX: -120, offsetY: 140 },
    ],
  },
  {
    industrySlug: "real-estate",
    workSlug: "real-estate-lead-crm",
    posterTimeSec: 7.4,
    events: [
      { time: 0.0, type: "move", target: "manual-btn", offsetX: -120, offsetY: 140 },
      { time: 1.0, type: "move", target: "working-btn" },
      { time: 1.15, type: "click", target: "working-btn" },
      { time: 2.5, type: "move", target: "crm-0" },
      { time: 2.7, type: "click", target: "crm-0" },
      { time: 4.2, type: "move", target: "crm-2" },
      { time: 4.4, type: "click", target: "crm-2" },
      { time: 6.0, type: "move", target: "crm-3" },
      { time: 6.2, type: "click", target: "crm-3" },
      { time: 7.4, type: "move", target: "crm-2", offsetX: 30, offsetY: 12 },
      { time: 8.9, type: "move", target: "manual-btn" },
      { time: 9.15, type: "click", target: "manual-btn" },
      { time: 10.0, type: "move", target: "manual-btn", offsetX: -120, offsetY: 140 },
    ],
  },
];

function easeInOutCubic(x) {
  return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;
}

async function recordClip(browser, clip, theme) {
  const baseName = `${clip.industrySlug}-${theme}`;
  const mp4Path = join(OUT_DIR, `${baseName}.mp4`);
  const webmPath = join(OUT_DIR, `${baseName}.webm`);
  const posterPath = join(OUT_DIR, `${baseName}-poster.webp`);

  console.log(`\nRecording [${baseName}] (${TOTAL_FRAMES} frames @ ${FPS}fps)...`);

  const context = await browser.newContext({
    viewport: { width: 1280, height: 800 },
    deviceScaleFactor: 1,
    colorScheme: theme === "light" ? "light" : "dark",
  });

  const page = await context.newPage();

  await page.addInitScript((th) => {
    try {
      window.localStorage.setItem("theme", th);
      window.localStorage.setItem("eliavatech-cookie-consent", "declined");
      window.localStorage.setItem("cookie-consent", "declined");
      window.sessionStorage.setItem("eliavatech_intro_seen", "1");
    } catch {
      // ignore storage errors
    }
  }, theme);

  await page.goto(`${BASE_URL}/work/${clip.workSlug}`, {
    waitUntil: "networkidle",
  });

  await page.evaluate(async (th) => {
    document.documentElement.setAttribute("data-theme", th);
    document.documentElement.style.colorScheme = th;
    await document.fonts.ready;

    const style = document.createElement("style");
    style.textContent = `
      header,
      footer,
      .fixed:not(#__fake-cursor-root),
      [aria-label*="Cookie" i],
      [role="dialog"],
      [aria-label*="chat" i],
      [aria-label*="WhatsApp" i] {
        display: none !important;
        opacity: 0 !important;
        visibility: hidden !important;
        pointer-events: none !important;
      }
      * {
        cursor: none !important;
      }
      [style*="opacity: 0"] {
        opacity: 1 !important;
        transform: none !important;
      }
    `;
    document.head.appendChild(style);

    const previewGroup = document.querySelector('[role="group"][aria-label="Preview state"]');
    const demoSection = previewGroup ? previewGroup.closest("section") : null;
    if (demoSection) {
      const rect = demoSection.getBoundingClientRect();
      const targetScrollY = window.scrollY + rect.top - 24;
      window.scrollTo(0, Math.max(0, targetScrollY));
    }

    const cursorRoot = document.createElement("div");
    cursorRoot.id = "__fake-cursor-root";
    cursorRoot.style.cssText =
      "position:fixed;left:0;top:0;width:0;height:0;z-index:999999;pointer-events:none;";
    cursorRoot.innerHTML = `
      <div id="__fake-ring" style="position:absolute;left:-18px;top:-18px;width:36px;height:36px;border-radius:999px;border:2px solid var(--primary);opacity:0;transform:scale(0.5);"></div>
      <svg id="__fake-pointer" width="24" height="24" viewBox="0 0 24 24" style="position:absolute;left:-2px;top:-2px;filter:drop-shadow(0 2px 4px rgba(0,0,0,0.28));">
        <path d="M4 2L20 11L12.5 13L9.5 21L4 2Z" fill="var(--text)" stroke="var(--surface)" stroke-width="1.75" stroke-linejoin="round"/>
      </svg>
    `;
    document.body.appendChild(cursorRoot);
  }, theme);

  await page.waitForTimeout(250);

  async function getTargetPoint(targetName, offsetX = 0, offsetY = 0) {
    return page.evaluate(
      ({ name, ox, oy }) => {
        const group = document.querySelector('[role="group"][aria-label="Preview state"]');
        const stageRoot = group ? group.closest("div.relative.flex.flex-col") : null;
        let el = null;

        if (name === "manual-btn" && group) {
          el = group.querySelectorAll("button")[0] || null;
        } else if (name === "working-btn" && group) {
          el = group.querySelectorAll("button")[1] || null;
        } else if (name.startsWith("slot-") && stageRoot) {
          const idx = Number(name.split("-")[1]);
          const btns = Array.from(stageRoot.querySelectorAll("button")).filter((b) =>
            (b.textContent || "").includes("Tomorrow")
          );
          el = btns[idx] || null;
        } else if (name === "confirm-btn" && stageRoot) {
          el =
            Array.from(stageRoot.querySelectorAll("button")).find((b) =>
              /Confirm|Slot Confirmed/i.test(b.textContent || "")
            ) || null;
        } else if (name.startsWith("qty-") && stageRoot) {
          const qtyNum = name.split("-")[1];
          el = stageRoot.querySelector(`button[aria-label="Quantity ${qtyNum}"]`);
        } else if (name === "pay-btn" && stageRoot) {
          el =
            Array.from(stageRoot.querySelectorAll("button")).find((b) =>
              /Razorpay/i.test(b.textContent || "")
            ) || null;
        } else if (name.startsWith("crm-") && stageRoot) {
          const idx = Number(name.split("-")[1]);
          const stages = [
            "New Enquiry",
            "Brochure Sent",
            "Site Visit Scheduled",
            "Negotiation",
          ];
          const label = stages[idx];
          el =
            Array.from(stageRoot.querySelectorAll("button")).find(
              (b) => (b.textContent || "").trim() === label
            ) || null;
        }

        if (!el) {
          return { x: 640 + ox, y: 420 + oy };
        }
        const r = el.getBoundingClientRect();
        return {
          x: r.left + r.width / 2 + ox,
          y: r.top + r.height / 2 + oy,
        };
      },
      { name: targetName, ox: offsetX, oy: offsetY }
    );
  }

  async function triggerClickOnTarget(targetName) {
    await page.evaluate((name) => {
      const group = document.querySelector('[role="group"][aria-label="Preview state"]');
      const stageRoot = group ? group.closest("div.relative.flex.flex-col") : null;
      let el = null;

      if (name === "manual-btn" && group) {
        el = group.querySelectorAll("button")[0] || null;
      } else if (name === "working-btn" && group) {
        el = group.querySelectorAll("button")[1] || null;
      } else if (name.startsWith("slot-") && stageRoot) {
        const idx = Number(name.split("-")[1]);
        const btns = Array.from(stageRoot.querySelectorAll("button")).filter((b) =>
          (b.textContent || "").includes("Tomorrow")
        );
        el = btns[idx] || null;
      } else if (name === "confirm-btn" && stageRoot) {
        el =
          Array.from(stageRoot.querySelectorAll("button")).find((b) =>
            /Confirm|Slot Confirmed/i.test(b.textContent || "")
          ) || null;
      } else if (name.startsWith("qty-") && stageRoot) {
        const qtyNum = name.split("-")[1];
        el = stageRoot.querySelector(`button[aria-label="Quantity ${qtyNum}"]`);
      } else if (name === "pay-btn" && stageRoot) {
        el =
          Array.from(stageRoot.querySelectorAll("button")).find((b) =>
            /Razorpay/i.test(b.textContent || "")
          ) || null;
      } else if (name.startsWith("crm-") && stageRoot) {
        const idx = Number(name.split("-")[1]);
        const stages = [
          "New Enquiry",
          "Brochure Sent",
          "Site Visit Scheduled",
          "Negotiation",
        ];
        const label = stages[idx];
        el =
          Array.from(stageRoot.querySelectorAll("button")).find(
            (b) => (b.textContent || "").trim() === label
          ) || null;
      }

      if (el instanceof HTMLElement) {
        el.click();
      }
    }, targetName);
  }

  const ff = spawn(
    "ffmpeg",
    [
      "-y",
      "-f",
      "image2pipe",
      "-vcodec",
      "mjpeg",
      "-framerate",
      String(FPS),
      "-i",
      "-",
      "-c:v",
      "libx264",
      "-preset",
      "medium",
      "-crf",
      "21",
      "-pix_fmt",
      "yuv420p",
      "-movflags",
      "+faststart",
      mp4Path,
    ],
    { stdio: ["pipe", "ignore", "inherit"] }
  );

  const moveEvents = clip.events.filter((e) => e.type === "move");
  const clickEvents = clip.events.filter((e) => e.type === "click");
  const triggeredClicks = new Set();

  let currentFromPt = await getTargetPoint(
    moveEvents[0].target,
    moveEvents[0].offsetX || 0,
    moveEvents[0].offsetY || 0
  );
  let currentToPt = currentFromPt;
  let activeSegIdx = -1;
  let lastClickTime = -10;
  const posterFrameIdx = Math.round(clip.posterTimeSec * FPS);

  for (let frame = 0; frame < TOTAL_FRAMES; frame++) {
    const t = frame / FPS;

    for (let cIdx = 0; cIdx < clickEvents.length; cIdx++) {
      const ce = clickEvents[cIdx];
      if (!triggeredClicks.has(cIdx) && t >= ce.time) {
        triggeredClicks.add(cIdx);
        lastClickTime = t;
        await triggerClickOnTarget(ce.target);
      }
    }

    let segIdx = 0;
    for (let i = 0; i < moveEvents.length - 1; i++) {
      if (t >= moveEvents[i].time && t <= moveEvents[i + 1].time) {
        segIdx = i;
        break;
      }
    }

    if (segIdx !== activeSegIdx) {
      activeSegIdx = segIdx;
      const evFrom = moveEvents[segIdx];
      const evTo = moveEvents[segIdx + 1] || evFrom;
      currentFromPt = await getTargetPoint(
        evFrom.target,
        evFrom.offsetX || 0,
        evFrom.offsetY || 0
      );
      currentToPt = await getTargetPoint(
        evTo.target,
        evTo.offsetX || 0,
        evTo.offsetY || 0
      );
    } else {
      const evTo = moveEvents[segIdx + 1] || moveEvents[segIdx];
      currentToPt = await getTargetPoint(
        evTo.target,
        evTo.offsetX || 0,
        evTo.offsetY || 0
      );
    }

    const evFrom = moveEvents[segIdx];
    const evTo = moveEvents[segIdx + 1] || evFrom;
    const span = Math.max(0.001, evTo.time - evFrom.time);
    const rawProgress = Math.min(1, Math.max(0, (t - evFrom.time) / span));
    const eased = easeInOutCubic(rawProgress);

    const cx = currentFromPt.x + (currentToPt.x - currentFromPt.x) * eased;
    const cy = currentFromPt.y + (currentToPt.y - currentFromPt.y) * eased;

    const sinceClick = t - lastClickTime;
    const ringActive = sinceClick >= 0 && sinceClick <= 0.35;
    const ringProgress = ringActive ? sinceClick / 0.35 : 0;

    await page.evaluate(
      ({ x, y, rActive, rProg }) => {
        const root = document.getElementById("__fake-cursor-root");
        const ring = document.getElementById("__fake-ring");
        const pointer = document.getElementById("__fake-pointer");
        if (root) {
          root.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0)`;
        }
        if (ring) {
          if (rActive) {
            ring.style.opacity = String((1 - rProg) * 0.9);
            ring.style.transform = `scale(${(0.5 + rProg * 1.1).toFixed(2)})`;
          } else {
            ring.style.opacity = "0";
          }
        }
        if (pointer) {
          const pressScale = rActive && rProg < 0.4 ? 0.88 : 1;
          pointer.style.transform = `scale(${pressScale})`;
        }
      },
      { x: cx, y: cy, rActive: ringActive, rProg: ringProgress }
    );

    if (frame === posterFrameIdx) {
      const posterPng = join(SAMPLE_DIR, `${baseName}-poster.png`);
      await page.screenshot({ path: posterPng, type: "png" });
      execFileSync("ffmpeg", [
        "-y",
        "-i",
        posterPng,
        "-c:v",
        "libwebp",
        "-quality",
        "88",
        posterPath,
      ]);
    }

    if (frame === 15 || frame === 96 || frame === posterFrameIdx) {
      await page.screenshot({
        path: join(SAMPLE_DIR, `${baseName}-frame-${frame}.png`),
        type: "png",
      });
    }

    const buf = await page.screenshot({ type: "jpeg", quality: 92 });
    const canWrite = ff.stdin.write(buf);
    if (!canWrite) {
      await new Promise((r) => ff.stdin.once("drain", r));
    }
  }

  ff.stdin.end();
  await new Promise((res, rej) => {
    ff.on("close", (code) =>
      code === 0 ? res() : rej(new Error(`ffmpeg exited ${code}`))
    );
  });

  execFileSync("ffmpeg", [
    "-y",
    "-i",
    mp4Path,
    "-c:v",
    "libvpx-vp9",
    "-b:v",
    "0",
    "-crf",
    "30",
    "-row-mt",
    "1",
    "-an",
    webmPath,
  ]);

  const mp4SizeKB = (statSync(mp4Path).size / 1024).toFixed(1);
  const webmSizeKB = (statSync(webmPath).size / 1024).toFixed(1);
  const posterSizeKB = (statSync(posterPath).size / 1024).toFixed(1);
  console.log(
    `[${baseName}] Done -> MP4: ${mp4SizeKB} KB | WebM: ${webmSizeKB} KB | Poster: ${posterSizeKB} KB`
  );

  await context.close();
}

const browser = await chromium.launch({
  executablePath: "/usr/bin/google-chrome",
  args: ["--no-sandbox", "--disable-gpu-vsync"],
});

try {
  for (const clip of CLIPS) {
    for (const theme of ["dark", "light"]) {
      await recordClip(browser, clip, theme);
    }
  }
  console.log("\nALL_INDUSTRY_VIDEOS_COMPLETE");
} finally {
  await browser.close();
}
