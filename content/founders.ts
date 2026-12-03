export type FounderAccent = "gold" | "primary" | "success";

export interface Founder {
  id: string;
  name: string;
  role: string;
  /** Short responsibility label shown under the name. */
  focus: string;
  bio: string;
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
    initials: "KG",
    accent: "gold",
  },
  {
    id: "founder-2",
    name: "Neeraj Racharla",
    role: "Co-founder",
    focus: "Engineering & Automation",
    bio: "Architects cloud infrastructure, custom databases, and automated workflows built for reliability.",
    initials: "NR",
    accent: "primary",
  },
  {
    id: "founder-3",
    name: "Satish Ramagalla",
    role: "Co-founder",
    focus: "Product Design & UX",
    bio: "Designs intuitive, accessible interfaces that customers and front-desk teams adopt effortlessly.",
    initials: "SR",
    accent: "success",
  },
];
