# EliavaTech Redesign Changelog & Handover Report (`docs/CHANGELOG-REDESIGN.md`)

**Branch:** `redesign`  
**Date:** 11 December 2026

---

## 1. What Was Wrong (Root Causes Confirmed in Phase 0)

1. **Blank & Ghosted Pages on Initial Paint (`BUG-02`)**:
   - `Reveal`, `SplitHeading`, `StaggerGroup`, and `HeroSection` rendered with `initial={{ opacity: 0, y: 24 }}` (115–128 hidden elements per page). On initial load or fast scroll, the Home hero was completely blank and inner-page heroes showed only the `h1` while eyebrows, descriptions, and CTAs were invisible.
   - `PageTransition` added a 500ms full-screen purple wipe on every route change, and `SmoothScroll` hijacked desktop wheel events with Lenis.
2. **Broken Blog in Production (`BUG-01`, `SEO-01`)**:
   - All 4 MDX articles in `content/blog/*.mdx` had `draft: true` and future `publishedAt` dates (`2026-12-22` to `2027-01-19`). In production builds (`NODE_ENV=production`), `/blog` was empty ("New guides are coming soon"), every `/blog/[slug]` returned HTTP `404`, and `/sitemap.xml` excluded all blog posts.
3. **Theme-Mismatched Hero Video & Fake URLs (`AST-01`, `CNT-01`)**:
   - `HeroSection.tsx` loaded a dark-only video (`/videos/hero.mp4`) inside a browser mockup displaying a fake `demo.eliavatech.com` URL, while `public/videos/` held 18 MB of duplicate video files. `DashboardPreview` and `WORK_PROJECTS` also displayed non-existent `portal.eliavatech.app` and `demo.eliavatech.com` URLs.
4. **Invalid Gemini Model Default (`BUG-04`)**:
   - `lib/gemini.ts` and `.env.example` defaulted `GEMINI_MODEL` to `"gemini-3.6-flash"` (which does not exist), causing every chat request to fail its first API call before falling back to `gemini-2.5-flash`.
5. **Inconsistent Card Physics, Dead 3D/GSAP Code & Missing Routes (`VIS-01`, `PERF-01`, `BUG-03`, `BUG-05`)**:
   - `WorkPreviewSection` used 3D `TiltCard`, `ProcessTimelineSection` loaded 110 KB of GSAP for a 2px line, and `components/three/*`, `Cursor.tsx`, `PlaceholderPageShell.tsx`, `components/brand/apps/*`, and `lib/tokens.ts` were dead code.
   - `app/not-found.tsx`, `app/error.tsx`, and `app/api/health/route.ts` were missing.

---

## 2. What Changed & Why

- **Instant SSR & Paint Visibility**: Updated `Reveal`, `SplitHeading`, `StaggerGroup`, `PageTransition`, and `WhyEliavaSection` so all server-rendered content paints at `opacity: 1` immediately with zero content hiding, zero word clipping, and zero full-screen wipes.
- **Interactive Theme-Adaptive Hero Workflow Stage**: Rebuilt `HeroSection.tsx` with a live 3-tab **Concept Workflow Preview** (*Website + WhatsApp Booking*, *Online Store + GST Billing*, *Custom Lead & Sales CRM*) that adapts to both light and dark themes with zero video weight, and deleted 16 MB of unused duplicate hero video files.
- **6-Stage Lifecycle Services Architecture**: Rebuilt `/services` and `/services/[slug]` around the 6 lifecycle stages (`01 Website Design & Development`, `02 Custom Software`, `03 Integrations, Chatbots & Automation`, `04 Deployment & Hosting`, `05 Upgrades, Fixes & New Features`, `06 Ongoing Support & Care`) with a horizontal 3-way intent selector, Framer-style sticky chapter titles with overlapping scroll-stacking cards, existing-systems review section, hairline comparison table, and permanent `308` redirects from legacy slugs.
- **Published All 4 Blog Guides**: Set `draft: false` and valid past dates (`2026-10-14` to `2026-11-25`) on all 4 MDX articles so `/blog` and all 4 guides render `200 OK` and appear in `/sitemap.xml` in production.
- **Honest Demo Chrome & Unified Card System**: Replaced fake `demo.eliavatech.com` and `portal.eliavatech.app` URLs with honest labels (`Interactive concept demo · ...`, `Sample view · ...`), aligned `/work` filters with the new service names, removed `TiltCard`/`MagneticButton`/GSAP/3D dead files, and standardised all interactive icon buttons to `40–44px` hit areas.
- **Operational Hardening & Automated Smoke Suite**: Fixed `GEMINI_MODEL` to `gemini-2.5-flash`, created `app/not-found.tsx`, `app/error.tsx`, and `app/api/health/route.ts`, added automatic `postbuild` standalone asset syncing, and added `scripts/smoke-test.mjs` (`npm run test:smoke`).

---

## 3. Owner Launch Checklist (Manual Items Only You Can Provide)

- [ ] **Environment Variables on Production Host**: Set `DATABASE_URL`, `GEMINI_API_KEY`, `NOTIFY_EMAIL`, `GMAIL_APP_PASSWORD` (or `RESEND_API_KEY` + `RESEND_FROM_EMAIL`), `TURNSTILE_SECRET_KEY`, and `GOOGLE_CLIENT_ID` / `GOOGLE_CLIENT_SECRET` / `GOOGLE_REFRESH_TOKEN`.
- [ ] **Founder Photos (Optional)**: When real headshots are ready, place them in `public/team/` and add `photo: "/team/<name>.webp"` to `content/founders.ts` (the 64px monogram avatars automatically upgrade to photos).
- [ ] **Registered Business Address / GSTIN**: Update `content/site.ts` and `content/legal.ts` once your physical office address or GSTIN is finalised.
- [ ] **Replace Concept Projects with Real Case Studies**: As your first founding-client projects launch, replace or supplement the 3 `Concept project` entries in `content/work.ts` with real client case studies (with written client permission).
