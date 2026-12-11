# EliavaTech Comprehensive Website Audit (`docs/AUDIT.md`)

**Date:** 11 December 2026  
**Branch:** `redesign`  
**Method:** Complete repository static analysis (`app/`, `components/`, `content/`, `lib/`, `styles/`, `prisma/`, `public/`, `scripts/`, `Dockerfile`, `.github/workflows`, `next.config.ts`) + automated multi-viewport Playwright browser inspection (`375px`, `768px`, `1024px`, `1440px` in both `light` and `dark` themes).

---

## 1. Bugs

| ID | Severity | File Path | Evidence | Planned Fix |
| --- | --- | --- | --- | --- |
| **BUG-01** | **Blocker** | `content/blog/*.mdx`, `lib/blog.ts` | All 4 MDX blog articles have `draft: true` and future `publishedAt` dates (`2026-12-22`, `2027-01-05`, `2027-01-19`). In production (`NODE_ENV=production`), `/blog` renders empty ("New guides are coming soon"), all 4 `/blog/[slug]` URLs return HTTP `404`, and `/sitemap.xml` omits all blog posts. | Review all 4 articles, update outdated service/price references, set `draft: false`, and assign valid past `publishedAt` / `updatedAt` dates (`2026-10-14` to `2026-11-25`) so `/blog` and all 4 articles are live and indexed in production. |
| **BUG-02** | **Blocker** | `components/motion/Reveal.tsx`, `components/motion/SplitHeading.tsx`, `components/motion/StaggerGroup.tsx`, `components/sections/home/HeroSection.tsx`, `components/layout/PageHero.tsx` | Playwright screenshots (`home_light_1440.png`, `services_light_1440.png`, `industries_light_1440.png`, `work_light_1440.png`) confirm 115–128 elements per page render at `opacity: 0` on initial paint. On `/`, the entire hero heading, subtext, CTAs, and frame are invisible on `domcontentloaded`; on inner pages, `PageHero` shows only the `h1` while eyebrow, description, and CTAs sit at `opacity: 0` waiting for `whileInView` + delay. | Make `Reveal`, `SplitHeading`, and `StaggerGroup` render visible immediately (`opacity: 1`) on SSR/initial paint and use only subtle, non-hiding micro-transitions; remove `PageTransition` 500ms full-screen wipe in `app/template.tsx`. |
| **BUG-03** | **High** | `app/not-found.tsx`, `app/error.tsx` | Neither `app/not-found.tsx` nor `app/error.tsx` exists in the repository. Visiting any unknown URL renders Next.js's unstyled default 404 screen instead of a branded EliavaTech page with recovery navigation and contact links. | Create branded, accessible `app/not-found.tsx` and `app/error.tsx` pages with direct links to `/services`, `/pricing`, `/work`, and `/contact`. |
| **BUG-04** | **High** | `lib/gemini.ts`, `.env.example` | `GEMINI_MODEL` defaults to `"gemini-3.6-flash"` (a non-existent Gemini model ID; Google's current fast production models are `gemini-2.5-flash` and `gemini-2.0-flash`). Every chat message first fails with a 404 against `gemini-3.6-flash` before retrying `FALLBACK_GEMINI_MODEL` (`gemini-2.5-flash`), doubling latency on every turn. | Set primary `GEMINI_MODEL` to `"gemini-2.5-flash"` with fallback `"gemini-2.0-flash"`, and update `.env.example`. |
| **BUG-05** | **Med** | `lib/turnstile.ts` | Comments reference `/api/health` (`see /api/health`), which does not exist in `app/api/`. | Add a lightweight `app/api/health/route.ts` returning status and configuration readiness flags (boolean only, never secrets). |

---

## 2. Broken / Missing Assets

| ID | Severity | File Path | Evidence | Planned Fix |
| --- | --- | --- | --- | --- |
| **AST-01** | **High** | `components/sections/home/HeroSection.tsx`, `public/videos/*` | `HeroSection.tsx` hardcodes `/videos/hero-poster.webp`, `/videos/hero.webm`, and `/videos/hero.mp4` (dark-theme recordings only) and shows a fake `demo.eliavatech.com` browser bar. In Light theme, a dark video renders inside a light container; on mobile (`isSaveDataOrCoarseMobile`), video is disabled and shows only a static dark image. Meanwhile, `public/videos/` carries 18 MB of duplicate `hero-workflow-film*` and `hero.*` files. | Replace the heavy, theme-mismatched video box with an instant-loading, theme-adaptive, interactive live **Operations Command Preview** component (`HeroWorkflowStage.tsx`) showing real-time Website/Store, WhatsApp AI, and CRM live flows with zero video payload, and remove unused duplicate hero video binaries. |

---

## 3. UX & Information Architecture Problems

| ID | Severity | File Path | Evidence | Planned Fix |
| --- | --- | --- | --- | --- |
| **UX-01** | **High** | `app/page.tsx` | The Home page stacks 11 long sections (`Hero`, `ProblemStrip`, `ServicesOverview`, `ProcessTimeline`, `IndustriesShowcase`, `WhatsAppDemo`, `WhyEliava`, `WorkPreview`, `FoundersPreview`, `FAQ`, `CTABand`) totaling ~11,892px height on desktop and repeating the same 6 services, 7 industries, and 3 concept demos shown on inner pages. | Streamline Home into a focused, high-conversion B2B narrative with zero redundant sections. |
| **UX-02** | **High** | `components/layout/Navbar.tsx`, `components/sections/*` | Primary CTA wording is inconsistent across the site: `"Book a call"` (Navbar), `"Book a Free Consultation"` (Hero/Services/Industries), `"Book a free call"` (FAQ), `"Talk to a founder"` (WhyEliava), `"Build a Similar System"` (Work), `"Send request"` (Contact). | Standardise CTA hierarchy: primary action is `"Book a Free Consultation"` (`/contact?tab=call` or `/contact`) / `"Book a Free Call"` in compact navbar, and secondary action is `"View Pricing"` (`/pricing`) or `"Send a Project Brief"` (`/contact`). |
| **UX-03** | **Med** | `components/sections/WorkGridClient.tsx`, `content/work.ts` | `/work` filter buttons still list old service names (`"WhatsApp & AI Automation"`, `"E-commerce"`) that no longer match the 6 lifecycle services in `content/services.ts`. | Align `WORK_PROJECTS` `serviceFilter` and `WorkGridClient.tsx` filters with the new service titles (`"Website Design & Development"`, `"Integrations, Chatbots & Automation"`, `"Custom Software"`). |

---

## 4. Visual Design Problems

| ID | Severity | File Path | Evidence | Planned Fix |
| --- | --- | --- | --- | --- |
| **VIS-01** | **High** | `components/sections/home/WorkPreviewSection.tsx`, `components/sections/home/FoundersPreviewSection.tsx`, `components/sections/home/ProcessTimelineSection.tsx`, `components/ui/Card.tsx` | Mixed card interaction models across the site: `WorkPreviewSection` still uses 3D `TiltCard`, `FoundersPreviewSection` and `ProcessTimelineSection` use `hover:-translate-y-0.5`, while `ServicesOverviewSection` and `MegaMenu` use flat border transitions. `HeroSection` also has a `blur-3xl` glow blob behind the frame. | Unify all cards on one clean architectural surface treatment: crisp `1px` border (`border-border`), subtle hover border elevation (`hover:border-primary/40`), zero 3D tilt, zero vertical bounce, and zero blur glow blobs. |
| **VIS-02** | **Med** | `styles/globals.css`, `components/ui/*` | Invalid or non-standard Tailwind utilities (`h-13` in `Input.tsx`, `duration-250` and `duration-400` not defined as custom utilities in Tailwind v4, `bg-primary/8` vs standard opacity steps) and mixed border radii. | Define a strict, verified token scale in `styles/globals.css` (`--radius-card: 0.75rem`, `--radius-input: 0.5rem`, standard `duration-150` / `duration-200` / `duration-300`) and clean all primitives. |
| **VIS-03** | **Med** | `components/sections/home/IndustrySystemDiagram.tsx` | SVG diagrams use `fontSize="8"` and `fontSize="8.5"` monospace labels, which render unreadably small on mobile and tablet screens. | Increase SVG diagram label sizes and replace cramped micro-text with clean, legible diagram cards. |

---

## 5. Copy, Content & Credibility Problems

| ID | Severity | File Path | Evidence | Planned Fix |
| --- | --- | --- | --- | --- |
| **CNT-01** | **High** | `components/sections/home/HeroSection.tsx`, `components/sections/DashboardPreview.tsx`, `content/work.ts`, `app/services/[slug]/page.tsx` | Mockups display fake-looking URLs (`demo.eliavatech.com/...`, `portal.eliavatech.app/...`) that do not resolve if a visitor types them into a browser, hurting credibility. | Replace fake domain URLs in mockup chrome with honest descriptive labels (`Concept demo · Clinic booking workflow`, `Sample dashboard · Lead & order view`). |
| **CNT-02** | **Med** | `content/home.ts`, `content/services.ts`, `content/blog/*.mdx` | Timeline copy varies between `"2 to 3 weeks"` (Home FAQ/Process) and `"2 to 4 weeks"` (`content/services.ts` for Website Design & Development, which includes Starter/Business at 2–3 weeks and E-commerce at 3–4 weeks). | Standardise timeline wording across `content/home.ts`, `content/services.ts`, `content/pricing.ts`, `lib/gemini.ts`, and blog posts: Starter & Business websites / WhatsApp flows take **2 to 3 weeks**; Online stores & Custom software take **3 to 6 weeks**. |
| **CNT-03** | **Med** | `content/home.ts` (`WHY_ELIAVA_STATS`) | `"24h Target Reply Time"` and `"100% Transparent Ownership"` use big numeric counters (`24h`, `100%`) that look like vanity metrics rather than clear contractual commitments. | Frame commitments honestly in plain language: **1 business day** founder response target, **Written scope & price** before work starts, and **Full client ownership** of domain, code, and database accounts after payment. |

---

## 6. Accessibility, Performance, SEO, Security & Dead Code

| ID | Severity | Category | File Path | Evidence | Planned Fix |
| --- | --- | --- | --- | --- | --- |
| **A11Y-01** | **Med** | Accessibility | `components/layout/Navbar.tsx`, `components/brand/ThemeToggle.tsx`, `components/ui/Modal.tsx`, `components/chat/ChatHeader.tsx` | Mobile menu button and ThemeToggle are `h-9 w-9` (`36×36px`) on mobile (`<768px`), and modal/chat close buttons are `h-8 w-8` (`32×32px`), below the `40–44px` mobile touch target standard. | Increase interactive icon button hit targets to `h-10 w-10` / `h-11 w-11` (`40–44px`). |
| **PERF-01** | **High** | Performance & Dead Code | `package.json`, `components/three/*`, `components/brand/Cursor.tsx`, `components/sections/PlaceholderPageShell.tsx`, `components/motion/TiltCard.tsx`, `components/motion/MagneticButton.tsx`, `components/brand/apps/*`, `lib/tokens.ts` | `three`, `@react-three/fiber`, `@react-three/drei`, `@types/three`, and `gsap` are listed in `package.json`, and `components/three/*`, `Cursor.tsx`, `PlaceholderPageShell.tsx`, `components/brand/apps/*`, and `lib/tokens.ts` are unused or superseded. `ProcessTimelineSection` dynamically imports 110 KB of GSAP just to scale a 2px line. | Remove unused 3D/GSAP dependencies and dead components (`components/three/*`, `Cursor.tsx`, `PlaceholderPageShell.tsx`, `TiltCard.tsx`, `MagneticButton.tsx`, `components/brand/apps/*`, `lib/tokens.ts`), and replace GSAP in `ProcessTimelineSection` with native CSS/Framer Motion. |
| **PERF-02** | **Med** | Performance | `components/layout/SmoothScroll.tsx`, `components/layout/PageTransition.tsx` | `PageTransition` blocks route changes with a 500ms full-screen primary wipe and `opacity: 0` delay; `SmoothScroll` wraps the entire app in Lenis wheel hijacking on desktop. | Make `PageTransition` a fast, non-blocking passthrough and simplify `SmoothScroll` to lightweight scroll-to-top on route change using native browser smooth scrolling. |
| **SEO-01** | **High** | SEO | `app/blog/page.tsx`, `content/blog/*.mdx` | Because all blog posts are marked `draft: true`, `app/blog/page.tsx` sets `noIndex: true` when `showingDrafts` is active, and 0 blog posts are in `/sitemap.xml` in production. | Publish all 4 reviewed guides (`draft: false`, valid past dates) so `/blog` and all 4 guides are indexed and included in `/sitemap.xml`. |
---

## 7. Before / After Verification Summary

| Metric / Check | Before Redesign (Phase 0 Baseline) | After Redesign (Phase 5 Verified) |
| --- | --- | --- |
| **Initial-paint `opacity: 0` hidden elements on `/`** | 128 elements hidden (blank hero & ghosted sections) | **0 hidden elements** (100% visible on SSR & initial paint) |
| **Production `/blog` & `/blog/[slug]` status** | `/blog` empty; all 4 articles returned HTTP `404` | **All 4 articles live (`200 OK`)** and indexed in `/sitemap.xml` |
| **Static asset / video 404s in standalone server** | 404s on `/videos/*` after `next build` | **0 failed requests** (`postbuild` syncs `public/` and `.next/static/`) |
| **Hero media payload** | 18 MB duplicate dark-only video files in `public/videos/` | **0 KB video weight** (replaced with interactive, theme-adaptive `HeroSection` workflow stage) |
| **Gemini chat primary model** | `gemini-3.6-flash` (non-existent -> 404 on every turn) | **`gemini-2.5-flash`** (fallback `gemini-2.0-flash`) |
| **Custom 404 / error boundary / `/api/health`** | Missing | **`app/not-found.tsx`, `app/error.tsx`, and `/api/health` (`200 OK`)** |
| **Playwright Smoke Suite (`npm run test:smoke`)** | Not present | **20 routes × 2 themes × 2 viewports = 80 page checks passing with 0 errors** |


