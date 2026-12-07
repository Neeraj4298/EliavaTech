export interface ServiceNavItem {
  slug: string;
  title: string;
  shortTitle: string;
  href: string;
  description: string;
  startingPrice: string;
  icon: "Globe" | "ShoppingBag" | "MessageSquareCode" | "Boxes" | "CloudCog";
}

export interface IndustryNavItem {
  slug: string;
  title: string;
  tabLabel: string;
  href: string;
  summary: string;
  bundle: string[];
}

export interface ConceptProjectItem {
  slug: string;
  title: string;
  href: string;
  category: string;
  industry: string;
  summary: string;
}

export const SERVICE_ITEMS: ServiceNavItem[] = [
  {
    slug: "web-development",
    title: "Web Development",
    shortTitle: "Websites",
    href: "/services/web-development",
    description:
      "Fast, search-ready websites and booking portals built on Next.js.",
    startingPrice: "From ₹9,999",
    icon: "Globe",
  },
  {
    slug: "ecommerce",
    title: "E-commerce",
    shortTitle: "E-commerce",
    href: "/services/ecommerce",
    description:
      "Direct online storefronts with Razorpay UPI checkout and GST billing.",
    startingPrice: "From ₹34,999",
    icon: "ShoppingBag",
  },
  {
    slug: "whatsapp-ai-automation",
    title: "WhatsApp & AI Automation",
    shortTitle: "WhatsApp & AI",
    href: "/services/whatsapp-ai-automation",
    description:
      "WhatsApp click-to-chat, instant lead capture, 24/7 AI customer support, appointment reminders and automated workflows.",
    startingPrice: "From ₹12,999",
    icon: "MessageSquareCode",
  },
  {
    slug: "custom-software",
    title: "Custom Software",
    shortTitle: "Custom Software",
    href: "/services/custom-software",
    description:
      "Custom CRM pipelines, inventory tracking, and internal dashboards.",
    startingPrice: "From ₹49,999",
    icon: "Boxes",
  },
  {
    slug: "cloud-support",
    title: "Cloud & Support",
    shortTitle: "Cloud & Care",
    href: "/services/cloud-support",
    description:
      "Managed hosting, daily backups, uptime monitoring, and monthly care.",
    startingPrice: "From ₹1,499/mo",
    icon: "CloudCog",
  },
];

export const INDUSTRY_ITEMS: IndustryNavItem[] = [
  {
    slug: "clinics",
    title: "Clinics & Healthcare",
    tabLabel: "Clinics",
    href: "/industries/clinics",
    summary:
      "Doctor slot booking websites with automated WhatsApp patient reminders.",
    bundle: ["Website", "Appointment Booking", "WhatsApp Reminders"],
  },
  {
    slug: "real-estate",
    title: "Real Estate",
    tabLabel: "Real Estate",
    href: "/industries/real-estate",
    summary:
      "Fast property listings paired with instant WhatsApp brochures and lead CRM.",
    bundle: ["Property Listings", "Lead CRM", "WhatsApp Follow-ups"],
  },
  {
    slug: "restaurants",
    title: "Restaurants & Cafes",
    tabLabel: "Restaurants",
    href: "/industries/restaurants",
    summary:
      "QR digital menus, direct UPI ordering, and instant WhatsApp table alerts.",
    bundle: ["Website & Menu", "Online Ordering", "WhatsApp Alerts"],
  },
  {
    slug: "education",
    title: "Education & Coaching",
    tabLabel: "Education",
    href: "/industries/education",
    summary:
      "Course catalogues, admission enquiry pipelines, and demo class reminders.",
    bundle: ["Course Website", "Enquiry Pipeline", "Automated Reminders"],
  },
  {
    slug: "retail",
    title: "Retail & D2C Stores",
    tabLabel: "Retail",
    href: "/industries/retail",
    summary:
      "D2C storefronts with Razorpay UPI checkout, stock sync, and GST invoices.",
    bundle: ["E-commerce Store", "Inventory Sync", "GST Invoicing"],
  },
  {
    slug: "manufacturing",
    title: "Manufacturing & B2B",
    tabLabel: "Manufacturing",
    href: "/industries/manufacturing",
    summary:
      "Searchable specification catalogues, dealer RFQ portals, and order tracking.",
    bundle: ["B2B Catalogue", "RFQ Portal", "Order Dashboard"],
  },
  {
    slug: "professional-services",
    title: "Professional Services",
    tabLabel: "Professional Services",
    href: "/industries/professional-services",
    summary:
      "Credible authority websites with Google Meet booking and automated intake.",
    bundle: ["Authority Website", "Consultation Booking", "Client Intake"],
  },
];

export const CONCEPT_PROJECTS: ConceptProjectItem[] = [
  {
    slug: "clinic-booking-system",
    title: "Clinic Booking System",
    href: "/work/clinic-booking-system",
    category: "Web + WhatsApp Automation",
    industry: "Clinics & Healthcare",
    summary:
      "Online doctor slot booking, a daily schedule view and automated WhatsApp reminders.",
  },
  {
    slug: "retail-store-ecommerce",
    title: "Retail Store E-commerce",
    href: "/work/retail-store-ecommerce",
    category: "E-commerce + Custom Dashboard",
    industry: "Retail & D2C Stores",
    summary:
      "Product catalogue, Razorpay UPI checkout, GST invoicing, and stock dashboard.",
  },
  {
    slug: "real-estate-lead-crm",
    title: "Real Estate Lead CRM",
    href: "/work/real-estate-lead-crm",
    category: "Custom Software + Automation",
    industry: "Real Estate",
    summary:
      "Property listings, 4-stage buyer pipeline, and automated WhatsApp brochures.",
  },
];

export const MAIN_NAV_LINKS = [
  { label: "Services", href: "/services", hasMegaMenu: true },
  { label: "Industries", href: "/industries", hasMegaMenu: false },
  { label: "Work", href: "/work", hasMegaMenu: false },
  { label: "Pricing", href: "/pricing", hasMegaMenu: false },
  { label: "About", href: "/about", hasMegaMenu: false },
  { label: "Blog", href: "/blog", hasMegaMenu: false },
] as const;

export const LEGAL_NAV_LINKS = [
  { label: "Privacy Policy", href: "/privacy" },
  { label: "Terms of Service", href: "/terms" },
  { label: "Cookie Policy", href: "/cookies" },
] as const;

