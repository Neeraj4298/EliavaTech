export type FounderAccent = "gold" | "primary" | "success";

export interface Founder {
  id: string;
  name: string;
  role: string;
  /** Short responsibility label shown under the name. */
  focus: string;
  bio: string;
  /** One plain customer-facing sentence shown on the home page. */
  youllWorkWith: string;
  /** Optional photo path (e.g. "/team/karunya.jpg"). */
  photo?: string;
  initials: string;
  accent: FounderAccent;
}

/**
 * Single source of truth for the founding team. The About page and the home
 * page founders section both read from here, so names, roles and bios can
 * never drift apart.
 */
export const FOUNDERS: Founder[] = [
  {
    id: "founder-1",
    name: "Karunya Gotru",
    role: "Co-founder",
    focus: "Strategy & Client Partnerships",
    bio: "Translates operational bottlenecks and business goals into clear project scopes and measurable outcomes.",
    youllWorkWith:
      "Understands your business problem and agrees a clear scope and price.",
    initials: "KG",
    accent: "gold",
  },
  {
    id: "founder-2",
    name: "Neeraj Racharla",
    role: "Co-founder",
    focus: "Engineering & Automation",
    bio: "Architects cloud infrastructure, custom databases, and automated workflows built for reliability.",
    youllWorkWith:
      "Builds your systems and automations so they run reliably every day.",
    initials: "NR",
    accent: "primary",
  },
  {
    id: "founder-3",
    name: "Satish Ramagalla",
    role: "Co-founder",
    focus: "Product Design & UX",
    bio: "Designs clear, accessible interfaces that customers and front-desk teams can use right away.",
    youllWorkWith:
      "Designs screens your customers and staff understand without training.",
    initials: "SR",
    accent: "success",
  },
];
