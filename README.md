# EliavaTech Website

Production marketing and lead-generation platform for **EliavaTech** (*Building What's Next.*): built with Next.js (App Router), TypeScript, Tailwind CSS v4, Prisma + PostgreSQL, Google Calendar & Google Meet booking, Gemini AI chat assistant, and Cloudflare Turnstile spam protection.

---

## Quick Start

```bash
npm ci
cp .env.example .env.local   # fill in optional keys as needed
npm run dev                  # http://localhost:3000
```

The site runs locally with zero environment variables configured:
- Forms and booking degrade gracefully when database, email, or Google Calendar keys are unset.
- The AI chat assistant requires `GEMINI_API_KEY` and offers direct WhatsApp and consultation booking fallbacks if unconfigured.

---

## Scripts & Quality Gates

| Command | Description |
| --- | --- |
| `npm run dev` | Start the local Next.js development server (`http://localhost:3000`). |
| `npm run typecheck` | Run TypeScript type checking (`tsc --noEmit`). |
| `npm run lint` | Run ESLint across the repository. |
| `npm run build` | Create an optimized production build (`output: "standalone"`) and sync `public/` + `.next/static/` into `.next/standalone/`. |
| `npm run test:smoke` | Launch the standalone production server and verify all 20 routes + `/api/health` + `/sitemap.xml` + `308` redirects in both light and dark themes at `375px` and `1440px` using Playwright. |
| `npm run db:migrate:deploy` | Apply committed Prisma migrations to PostgreSQL (`DATABASE_URL`). |
| `npm run db:migrate:status` | Check Prisma migration status. |
| `npm run db:migrate:dev` | Create and apply a new development migration. |

---

## Content Editing Guide (Single Source of Truth)

All marketing copy, pricing, services, industries, founders, and legal text live in typed files under `content/`:

- **`content/site.ts`**: Public business name, email, phone (`+91`), WhatsApp digits, service area, and social profile links.
- **`content/services.ts`**: All 6 lifecycle services (`Build`, `Connect`, `Launch`, `Improve`, `Care`), timelines, starting prices, checklists, FAQs, and `SUPPORTED_EXISTING_STACKS_NOTE`. `SERVICE_ITEMS` in `content/navigation.ts` and the AI system prompt in `lib/gemini.ts` derive automatically from `SERVICES_DATA`.
- **`content/pricing.ts`**: Founding client pricing tiers (`One-time Setup` and `Monthly Care`), disclaimer, and pricing FAQs.
- **`content/industries.ts` & `content/industry-showcase.ts`**: The 7 industry bundles, workflow diagrams, and copyable brief examples.
- **`content/work.ts`**: The 3 interactive concept projects labelled `Concept project`.
- **`content/founders.ts` & `content/about.ts`**: Co-founder names, focus areas, bios, and company story/values.
- **`content/blog/*.mdx`**: MDX guides. Set `draft: false` and a valid past `publishedAt` (`YYYY-MM-DD`) to publish an article to `/blog` and `/sitemap.xml`.
- **`content/legal.ts`**: DPDP Act 2023 Privacy Policy, Terms of Service, and Cookie Policy.

---

## Architecture & Documentation

- **`docs/DESIGN-LANGUAGE.md`**: Visual tokens, typography, surfaces, layout patterns, and accessibility standards.
- **`docs/REDESIGN.md`**: Audience, positioning, sitemap IA, and conversion strategy.
- **`docs/AUDIT.md`**: Full technical, UX, accessibility, and SEO audit with before/after verification results.
- **`docs/DECISIONS.md`**: Architectural and product decision log.
- **`docs/CHANGELOG-REDESIGN.md`**: Complete redesign summary and owner launch checklist.

