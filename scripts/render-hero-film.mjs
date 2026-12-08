import { chromium } from "playwright-core";
import { spawn, execFileSync } from "node:child_process";
import { mkdirSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { pathToFileURL } from "node:url";

const ROOT = resolve(dirname(new URL(import.meta.url).pathname), "..");
const STAGE_HTML = join(ROOT, "scripts", "hero-film-stage.html");
const OUT_DIR = join(ROOT, "public", "videos");
const SAMPLE_DIR = "/tmp/hero-film-samples";

mkdirSync(OUT_DIR, { recursive: true });
mkdirSync(SAMPLE_DIR, { recursive: true });

const FPS = 60;
const DURATION_S = 20;
const TOTAL_FRAMES = FPS * DURATION_S; // 1200 frames

async function renderTheme(browser, theme, mp4Path, posterPath, saveSamples = false) {
  console.log(`Rendering [${theme}] 60fps film (${TOTAL_FRAMES} frames)...`);
  const context = await browser.newContext({
    viewport: { width: 1280, height: 540 },
    deviceScaleFactor: 1.5, // 1920x810 crisp HD output
  });
  const page = await context.newPage();
  await page.goto(pathToFileURL(STAGE_HTML).href, { waitUntil: "networkidle" });
  await page.evaluate(async (th) => {
    document.documentElement.setAttribute("data-theme", th);
    await document.fonts.ready;
  }, theme);

  // Save crisp WebP poster at t = 2.1s (Scene 1 full 2-turn thread landed)
  await page.evaluate(() => window.__setTime(2.1));
  const posterPng = join(SAMPLE_DIR, `poster-${theme}.png`);
  await page.screenshot({ path: posterPng, type: "png" });
  execFileSync("ffmpeg", [
    "-y",
    "-i",
    posterPng,
    "-c:v",
    "libwebp",
    "-quality",
    "90",
    posterPath,
  ]);

  if (saveSamples) {
    const sampleTimes = [0.35, 2.1, 4.5, 5.45, 7.4, 9.5, 11.6, 18.8];
    for (let idx = 0; idx < sampleTimes.length; idx++) {
      await page.evaluate((t) => window.__setTime(t), sampleTimes[idx]);
      await page.screenshot({
        path: join(SAMPLE_DIR, `clip-${idx + 1}.png`),
        type: "png",
      });
    }
  }

  // Stream 1200 frames at 60fps directly into ffmpeg stdin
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
      "fast",
      "-crf",
      "17",
      "-pix_fmt",
      "yuv420p",
      "-movflags",
      "+faststart",
      mp4Path,
    ],
    { stdio: ["pipe", "ignore", "inherit"] }
  );

  for (let frame = 0; frame < TOTAL_FRAMES; frame++) {
    const t = frame / FPS;
    await page.evaluate((timeSec) => window.__setTime(timeSec), t);
    const buf = await page.screenshot({ type: "jpeg", quality: 96 });
    const canWrite = ff.stdin.write(buf);
    if (!canWrite) {
      await new Promise((r) => ff.stdin.once("drain", r));
    }
  }

  ff.stdin.end();
  await new Promise((resolvePromise, rejectPromise) => {
    ff.on("close", (code) =>
      code === 0 ? resolvePromise() : rejectPromise(new Error(`ffmpeg exited ${code}`))
    );
  });

  await context.close();
}

const browser = await chromium.launch({
  executablePath: "/usr/bin/google-chrome",
  args: ["--no-sandbox", "--disable-gpu-vsync"],
});

try {
  const darkMp4 = join(OUT_DIR, "hero-workflow-film.mp4");
  const darkWebm = join(OUT_DIR, "hero-workflow-film.webm");
  const darkPoster = join(OUT_DIR, "hero-workflow-poster.webp");

  const lightMp4 = join(OUT_DIR, "hero-workflow-film-light.mp4");
  const lightWebm = join(OUT_DIR, "hero-workflow-film-light.webm");
  const lightPoster = join(OUT_DIR, "hero-workflow-poster-light.webp");

  await renderTheme(browser, "dark", darkMp4, darkPoster, true);
  execFileSync("ffmpeg", ["-y", "-i", darkMp4, "-c:v", "copy", "-f", "matroska", darkWebm]);

  await renderTheme(browser, "light", lightMp4, lightPoster, false);
  execFileSync("ffmpeg", ["-y", "-i", lightMp4, "-c:v", "copy", "-f", "matroska", lightWebm]);
  console.log("HERO_FILM_RENDER_COMPLETE");
} finally {
  await browser.close();
}
