# EliavaTech Design Language

This document codifies the visual, structural, typographic, and interaction rules established on the redesigned Home page (`app/page.tsx` and `components/sections/home/*`). Every inner page (`/services`, `/industries`, `/work`, `/pricing`, `/about`, `/blog`, `/contact`, and legal routes) must adhere to these rules.

---

## 1. Section Anatomy

- **Section Wrapper (`components/layout/Section.tsx`)**:
  - Uses `.section-spacing`: vertical padding `--section-py-desktop: 6.75rem` (`108px`) on `>=768px` and `--section-py-mobile: 3.5rem` (`56px`) on `<768px`.
  - Inner content uses `.container-max`: `max-width: 76rem` (`1216px`), horizontal padding `1.5rem` (`24px`) on desktop/tablet and `1.25rem` (`20px`) on `<768px`.
- **Section Background Alternation**:
  - **`bg-bg`**: Default canvas (`#F6F7FA` light / `#060912` dark). Used on Hero, ProblemStrip, ServicesOverview, IndustriesShowcase, and FoundersPreview.
  - **`bg-surface/40` with `border-y border-border/60` (or `border-t border-border/60`)**: Separates adjacent bands cleanly (ProcessTimeline, WhatsAppDemo, WhyEliava, WorkPreview, FAQ). Never force `data-theme="dark"` on a section; all sections must adapt to the visitor's active theme.
- **Eyebrow (`components/ui/Eyebrow.tsx` & `SectionHeading.tsx`)**:
  - `inline-flex items-center gap-2.5` with a `1px` line (`<span aria-hidden="true" className="h-px w-5 bg-primary/70 shrink-0" />`) + `<p className="text-xs font-medium text-text-muted">`.
- **`SectionHeading` (`components/ui/SectionHeading.tsx`)**:
  - Eyebrow + `SplitHeading` H2 (`text-h2 block text-balance`) + optional one-sentence description (`text-body text-text-muted max-w-2xl text-pretty`, $\le 20$ words) + optional right-aligned `action` slot (`md:flex-row md:items-end justify-between`).

---

## 2. Layout Patterns Used on Home

1. **Tablist + Single Guided Stage (`ProblemStripSection`, `IndustriesShowcaseSection`, `TabStage`)**:
   - **Vertical (`ProblemStripSection`)**: 12-col grid (`lg:grid-cols-12 items-stretch gap-6 lg:gap-16`). Left (`lg:col-span-5`) is a vertical `role="tablist"` (`border-t border-border`) with `py-4 border-b border-border` rows showing `font-mono text-xs text-text-muted` index (`01`–`05`) + `font-heading text-lg` title; only the active row expands with a one-sentence outcome and `"See {service}"` link. Right (`lg:col-span-7`) is a fixed-height stage (`h-[320px] md:h-[380px] lg:h-[440px] rounded-card border bg-surface-2/40`). On `<1024px`, tabs become a horizontal snap-scroll chip bar above the stage.
   - **Horizontal (`IndustriesShowcaseSection`)**: Full-width segmented tab bar (`rounded-card border border-border bg-surface-2/60 p-1.5`, 7 tabs with `16px` icon + `tabLabel`) above one `Card` (`lg:grid-cols-12 lg:h-[460px]`, shared `p-6 sm:p-8 lg:p-10` padding on both columns, left `bg-surface justify-between`, right `bg-surface-2/40` with a unified preview card).
   - *When to use*: Comparing 4–7 categories, problems, or workflows where showing all items at once creates clutter.
2. **Ledger with Hairline Rows (`WhyEliavaSection`, `LedgerList`)**:
   - 12-col grid (`lg:grid-cols-12 items-stretch gap-12 lg:gap-20`). Left (`lg:col-span-5 flex flex-col justify-between`) holds `SectionHeading` at top and secondary CTA + 36px founder avatars at bottom. Right (`lg:col-span-7`) is a semantic `<dl>` (`border-t border-border`) where each row (`flex-1 min-h-[112px] border-b border-border grid grid-cols-1 md:grid-cols-12 items-center gap-2 md:gap-4 py-6`) pairs a number/label cell (`md:col-span-5`) with a `<dt>` title + `<dd>` description cell (`md:col-span-7`). Left and right columns share top and bottom edges.
   - *When to use*: Proof points, deliverables, timelines, or structured comparisons where card boxes add noise.
3. **Split Header / Sticky Left Column + Right Detail List (`FAQSection`, `ServicesCapabilityLedger`)**:
   - 12-col grid (`lg:grid-cols-12 gap-10 lg:gap-20 items-start`). Left (`lg:col-span-5 lg:sticky lg:top-28 space-y-8`) stacks `SectionHeading` above a compact help/action `Card` (ordered below the list on `<1024px` via `contents lg:block` + `order-*`). Right (`lg:col-span-7`) holds a hairline-divided `FAQAccordion` (`border-t border-border divide-y divide-border`).
   - On `/services`, the **Intent Selector (`ServicesIntentSelector`) + Scroll-Spy Capability Ledger (`ServicesCapabilityLedger`)** pairs a 3-way vertical `TabStage` intent selector with a sticky scroll-spy lifecycle index (`lg:col-span-4`) and six hairline capability blocks (`lg:col-span-8`).
   - *When to use*: FAQs, scope checklists, capability ledgers, or long-form lists needing a persistent action or scroll-spy anchor.
4. **Contained 12-Column CTA Band (`CTABandSection`)**:
   - `rounded-card border border-border bg-surface p-8 sm:p-12 md:p-14` with `lg:grid-cols-12 gap-8 items-center`: left `lg:col-span-8` (eyebrow, H2, subtext), right `lg:col-span-4` (primary + secondary full-width buttons).
   - *When to use*: End-of-page conversion bands.

---

## 3. Typography

- **`font-heading` (`--font-sora`)**: H1–H4, ledger numerals, and monogram initials (`font-semibold`, tracking `-0.02em`, `text-wrap: balance`).
- **`font-sans` (`--font-inter`)**: Body copy, buttons, tab labels, form inputs, and FAQ questions (`17px` medium).
- **`font-mono` (`--font-jetbrains-mono`, `tabular-nums`)**: **ONLY** for index numerals (`01`–`05`), prices (`From ₹9,999`), reference IDs (`#L-104`), and compact technical tags. Never use monospace for prose, subheadings, or status badges.
- **Scale**:
  - `.text-h1`: `clamp(2.375rem, 1.6rem + 3.4vw, 3.75rem)` (`30px` mobile / up to `60px` desktop), line-height `1.08`.
  - `.text-h2`: `clamp(1.75rem, 1.35rem + 1.9vw, 2.5rem)` (`24px` mobile / up to `40px` desktop), line-height `1.15`.
  - `.text-h3`: `clamp(1.25rem, 1.1rem + 0.75vw, 1.5rem)` (`18px` mobile / up to `24px` desktop), line-height `1.28`.
  - `.text-body`: `1.0625rem` (`17px` desktop / `15px` mobile), line-height `1.75rem` (`28px`).
  - `.text-small`: `0.875rem` (`14px` desktop / `13px` mobile), line-height `1.375rem` (`22px`).
  - `text-xs`: `0.75rem` (`12px`). **Minimum text size is `12px`** (`13px` inside stage scenes); never use `10px` or `11px`.


---

## 4. Colour Discipline

- **Primary (`--primary` / `--primary-text`)**: Used **only** for primary buttons (`bg-primary text-on-primary`), text links (`text-primary hover:underline`), focus rings (`:focus-visible`), active-tab signals (`text-primary` icon / `border-primary/40` stage border), plain check icons (`Check` in `text-primary`), and at most one highlight per view.
- **Semantic Colours (`success`, `gold`, `danger`)**: Appear **only** as `6px` status dots (`h-1.5 w-1.5 rounded-full`) or a single semantic icon (`Check` in `text-success`). No coloured fills or borders behind status words in previews.
- **Gold (`--gold`)**: At most once per screen.
- **No Gradients or Glows**: `--shadow-card`, `--shadow-card-hover`, and `--glow-primary` are `none`. Do not add radial spotlights, glows, or drop shadows to cards or stages.
- **Contrast**: Must pass WCAG 2.2 AA (`4.5:1` body, `3:1` UI) in both light and dark themes.

---

## 5. Surfaces & Elevation

- **Cards (`components/ui/Card.tsx`)**:
  - `bg-surface border border-border rounded-card` (`12px` radius), `shadow-none`.
  - Interactive/link cards use a plain border transition on hover: `hover:border-primary/40 transition-colors duration-200` (no 3D tilt, no shadow, no vertical bounce).
- **Stages & Secondary Panels**:
  - Use flat `bg-surface-2/40` (or `bg-surface-2/50` for promise strips) separated by a `1px` `border-border`.
  - When a `bg-surface` card sits inside a `bg-surface-2/40` stage, add `ring-1 ring-inset ring-border/60` for crisp separation in dark mode.
- **Hairline Dividers Instead of Nested Boxes**:
  - Separate rows with `divide-y divide-border` and `border-t border-border` rather than wrapping each row in a bordered box.
  - **Max one level of container nesting** (e.g. Stage -> Preview Card -> Hairline Rows).

---

## 6. Motion Rules

- **Tokens (`lib/motion.ts`)**:
  - `MOTION_DURATION`: `fast: 0.15s`, `base: 0.25s`, `slow: 0.4s`, `hero: 0.8s`.
  - `EASE_STANDARD`: `[0.22, 1, 0.36, 1]`.
  - `STAGGER_SIBLINGS`: `0.07s` (`70ms`, or `80ms` for ledger rows).
- **Scroll Reveal**:
  - `Reveal` and `StaggerGroup` trigger **once** on scroll (`once: true`, `amount: 0.2`), animating only `transform` (`translateY`) and `opacity`.
  - `StatCounter` counts up once (`800ms`) when in view.
- **Interactive State Transitions (`ProblemStripSection`)**:
  - Animate **only `transform` and `opacity`** (`600ms`–`900ms`, `1100ms` on the focal story element, `120ms` stagger).
  - Hover intent delay: `150ms` enter, `250ms` leave. One-time peek on first viewport entry (`amount: 0.5`).
- **Reduced Motion (`usePrefersReducedMotion()`)**:
  - Renders final values immediately (`duration: 0`), disables peeks and loops, and keeps manual toggles instant.
- **What Is NOT Allowed**:
  - **No `TiltCard` on content cards** (keep `TiltCard.tsx` in the repo, but use plain `Card` hover `border-primary/40 duration-200`).
  - **No unrequested looping animations** outside `WhatsAppDemoSection` (which has a 44px Pause/Play button).
  - **No hover glows, radial spotlights, or cursor-chasing gradients**.
  - **No `MagneticButton` on secondary or inline actions**.

---

## 7. Component Inventory

- **Reuse Existing**: `Section`, `Container`, `SectionHeading`, `Card`, `Button`, `Badge` (top-level category tags only), `StatCounter`, `FAQAccordion`, `DeviceMockup`, `DashboardPreview`, `CTABandSection`, `Reveal`, `StaggerGroup`, `StaggerItem`, `SplitHeading`.
- **New Shared Primitives**:
  1. **`Eyebrow` (`components/ui/Eyebrow.tsx`)**: `h-px w-5 bg-primary/70` + `text-xs font-medium text-text-muted`.
  2. **`PageHero` (`components/layout/PageHero.tsx`)**: Inner-page hero with `border-b border-border/60`, `Eyebrow`, `h1.text-h1`, one-sentence description ($\le 20$ words), optional actions, and optional right-side slot.
  3. **`CheckList` (`components/ui/CheckList.tsx`)**: Plain `16px` `Check` icon in `text-primary` (no circle background) + short text items.
  4. **`LedgerList` (`components/ui/LedgerList.tsx`)**: `<dl>` hairline rows pairing a number/label cell (`md:col-span-5`) with a `<dt>` + `<dd>` text cell (`md:col-span-7`).
  5. **`TabStage` (`components/ui/TabStage.tsx`)**: Accessible WAI-ARIA `tablist` (horizontal segmented or vertical hairline) paired with a fixed-height `bg-surface-2/40` stage.

---

## 8. Copy Voice

- **Tone**: Formal, calm, direct, written for Indian SMB owners who skim in 5 seconds.
- **Customer Problem First**: Lead with the business problem or outcome before naming the technology.
- **Concise**: Descriptions $\le 20$ words; card promises $\le 12$ words; FAQ answers $\le 2$ short sentences.
- **No Hype or Fake Proof**: No buzzwords (*revolutionary*, *cutting-edge*), no invented metrics, client names, star ratings, or testimonials. Label demos **`Concept project`** and launch rates **`Founding client pricing`**.

---

## 9. Slop Checklist (Reject in Review)

- [ ] Identical 3–5 card rows repeating icon-in-box + bold title + long muted paragraph.
- [ ] Double active-state indicators (e.g. bordered surface fill + bottom underline bar on the same tab).
- [ ] Triple-styled status pills (dot + tinted fill + border on a single status word inside a preview).
- [ ] Decorative dot grids or radial colour glows behind cards or stages.
- [ ] Sub-12px micro-text (`10px`, `11px`) inside mockups or cards.
- [ ] Overlapping floating cards (`-mt-4`, `ml-8`) covering rows or breaking grid alignment.
- [ ] Mismatched top/bottom column edges in 2-column splits.
- [ ] Forced dark sections (`data-theme="dark"`) ignoring the active theme.
- [ ] `TiltCard` or hover lift (`-translate-y-0.5`) on content cards.
- [ ] Repeated eyebrows duplicating the active tab label above a heading.
- [ ] `opacity: 0` initial paint wrappers hiding SSR content or delaying LCP.
- [ ] Full-screen route wipes (`PageTransition`) or wheel-hijacking scroll libraries (`Lenis`).
- [ ] Non-existent external URLs (`demo.eliavatech.com`, `portal.eliavatech.app`) inside preview chrome.

