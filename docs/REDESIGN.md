# EliavaTech Redesign Strategy & Design System (`docs/REDESIGN.md`)

## 1. Target Audience & Positioning

- **Primary Audience:** Owners, managing partners, and operations heads of growing Indian small and mid-sized businesses (multi-doctor clinics, retail & D2C brands, real estate builders/agencies, coaching institutes, B2B manufacturers, and professional service firms).
- **Core Buyer Mindset:** Time-poor, practical, and sceptical of agency jargon. They want to know three things within 10 seconds:
  1. *Can you solve my actual operational bottleneck (missed enquiries, manual orders, scattered spreadsheets, or a broken existing site)?*
  2. *How much does it cost and how long will it take?*
  3. *Will I own my domain, code, and customer data without lock-in?*
- **Positioning Statement:** *Websites, custom software, and WhatsApp/AI automation built, improved, and looked after for growing Indian businesses—with written scopes, transparent founding pricing, and 100% client account ownership.*

---

## 2. Final Information Architecture (Sitemap & Conversion Flow)

| Route | Page Purpose | Primary CTA | Secondary CTA |
| --- | --- | --- | --- |
| `/` | Problem-first overview: Hero + Live Operations Preview, Problem-to-Solution Stage, 6 Lifecycle Services, Interactive WhatsApp & Concept Demos, Founding Pricing & 4-Step Process, Founders & Ownership Guarantee, FAQ. | `Book a Free Consultation` (`/contact`) | `View Founding Pricing` (`/pricing`) |
| `/services` | Capability lifecycle page (`Build`, `Connect`, `Launch`, `Improve`, `Care`): 3-way horizontal intent selector, sticky chapter capability stack, existing-systems review band, comparison table, FAQ. | `Book a Free Consultation` (`/contact`) | `Send us what you have` (`/contact?service=existing-system`) |
| `/services/[slug]` | Deep scope for each of the 6 lifecycle services: Who it is for, Pricing tiers, "If you already have this", Included checklist, 4-step delivery process, Tech stack, Sample deliverables, FAQ, Related services. | `Book a Free Consultation` (`/contact?service={slug}`) | `All services` (`/services`) |
| `/industries` | 7 sector solution bundles (`clinics`, `real-estate`, `restaurants`, `education`, `retail`, `manufacturing`, `professional-services`) with workflow diagrams and copyable brief examples. | `Book a Free Consultation` (`/contact`) | `Explore {Sector}` (`/industries/{slug}`) |
| `/industries/[slug]` | Sector-specific bottlenecks, deployed bundle, 4-step automated workflow, and linked working concept project demo. | `Book a Free Consultation` (`/contact`) | `Open Working Concept Demo` (`/work/{slug}`) |
| `/work` | Filterable showcase of 3 interactive concept projects clearly labelled `Concept project`. | `Open concept demo` (`/work/{slug}`) | `Book a Free Consultation` (`/contact`) |
| `/work/[slug]` | Interactive before/after working demo (`Manual process` vs `Working demo`), challenge & solution, features, capabilities proven, tech stack. | `Build a Similar System` (`/contact`) | `All concept projects` (`/work`) |
| `/pricing` | Transparent founding-client pricing with One-time Setup vs Monthly Care toggle, expandable feature checklists, and custom quote request form. | `Choose {Tier}` (`/contact?service={mapped}`) | `Request a Custom Quote` (`#custom-quote`) |
| `/about` | Story & mission, heritage of the name Eliava, 4 operating principles, and the 3 co-founders across strategy, engineering, and design. | `Book a Free Consultation` (`/contact`) | `View Our Work` (`/work`) |
| `/blog` & `/blog/[slug]` | 4 published, practical guides answering real Indian SMB questions on website costs, clinic WhatsApp automation, custom CRMs, and website vs Instagram. | `Book a Free Consultation` (`/contact`) | `Compare Packages` (`/pricing`) |
| `/contact` | Frictionless 2-mode conversion workspace: 3-step Project Brief form OR live IST Google Calendar & Google Meet 30-minute discovery call scheduler, plus direct WhatsApp, phone, and email. | `Send request` / `Schedule Call` | `Chat on WhatsApp` |
| `/privacy`, `/terms`, `/cookies` | DPDP Act 2023 compliant legal policies with interactive Google Analytics 4 consent controls on `/cookies`. | `Contact Us` (`/contact`) | Policy cross-links |

---

## 3. Visual Direction & Design System Rules

1. **Instant Visibility (Zero `opacity: 0` Content Hiding):**
   - Server-rendered HTML is 100% visible (`opacity: 1`) on initial paint. Scroll and tab transitions use subtle, non-blocking micro-motion without hiding text or delaying LCP.
2. **Architectural Surfaces & Hairline Ledgers:**
   - **Light Theme:** Cool alabaster canvas (`#F6F7FA`), pure white primary cards (`#FFFFFF`), soft slate secondary panels (`#EEF0F5`), crisp `1px` borders (`#DCE0EB`), deep ink typography (`#0B1020`), and high-contrast indigo accent (`#4338CA`).
   - **Dark Theme:** Deep obsidian canvas (`#060912`), navy-slate cards (`#0D1322`), raised panels (`#141C31`), subtle `1px` borders (`#222C47`), crisp off-white text (`#EEF1F8`), and luminous indigo accent (`#6A5AF9` fill / `#9185FF` text).
   - **No AI-Slop Tells:** No 3D card tilt (`TiltCard` removed), no cursor-chasing glows, no floating blur blobs, no vertical bounce (`-translate-y-0.5` removed), and no fake URLs (`demo.eliavatech.com` / `portal.eliavatech.app` replaced with honest descriptive labels).
3. **Typography & Hierarchy:**
   - **Headings (`--font-sora`, 600 weight):** Tight tracking (`-0.02em`), balanced wrapping.
   - **Body & UI (`--font-inter`, 400/500/600 weight):** `17px`/`28px` desktop, `15px`/`24px` mobile. Minimum text size `12px` (`0.75rem`) across all UI and SVG diagrams.
   - **Monospace (`--font-jetbrains-mono`, `tabular-nums`):** Strictly reserved for index numerals (`01`–`06`), INR prices (`From ₹9,999`), and reference IDs.
4. **Accessibility & Touch Ergonomics (WCAG 2.2 AA):**
   - Every interactive control meets a `40–44px` minimum hit target on mobile (`h-10` / `h-11`).
   - Visible `:focus-visible` rings (`2px solid var(--primary)`) on every link, button, tab, and form field.
