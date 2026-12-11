export type ServiceComparisonIconName =
  | "Globe"
  | "ShoppingCart"
  | "Bot"
  | "Code2"
  | "ShieldCheck";

export interface ServiceComparisonItem {
  id: string;
  slug: string;
  name: string;
  icon: ServiceComparisonIconName;
  outcome: string;
  launchTime: string;
  /** Relative launch speed (0..100) for the visual timeline bar: 48h fastest (94%), 3-6w shortest (36%). */
  speedScore: number;
  /** Exact full price string from the specification. */
  priceLabel: string;
  /** Numeric INR amount used for the count-up hero price. */
  priceAmount: number;
  pricePrefix: string;
  priceSuffix?: string;
  isPopular?: boolean;
  popularBadge?: string;
  href: string;
}

export const SERVICE_COMPARISON_ITEMS: ServiceComparisonItem[] = [
  {
    id: "websites",
    slug: "web-development",
    name: "Websites",
    icon: "Globe",
    outcome: "Search visibility and enquiries",
    launchTime: "2 to 3 weeks",
    speedScore: 74,
    priceLabel: "From ₹9,999",
    priceAmount: 9999,
    pricePrefix: "Starting from",
    href: "/contact?service=web-development",
  },
  {
    id: "ecommerce",
    slug: "ecommerce",
    name: "E-commerce",
    icon: "ShoppingCart",
    outcome: "Direct online sales with UPI payments",
    launchTime: "2 to 4 weeks",
    speedScore: 58,
    priceLabel: "From ₹34,999",
    priceAmount: 34999,
    pricePrefix: "Starting from",
    href: "/contact?service=ecommerce",
  },
  {
    id: "whatsapp-ai",
    slug: "whatsapp-ai-automation",
    name: "WhatsApp & AI",
    icon: "Bot",
    outcome: "24/7 instant lead and booking flows",
    launchTime: "2 to 3 weeks",
    speedScore: 76,
    priceLabel: "From ₹12,999",
    priceAmount: 12999,
    pricePrefix: "Starting from",
    isPopular: true,
    popularBadge: "Most popular",
    href: "/contact?service=whatsapp-ai-automation",
  },
  {
    id: "custom-software",
    slug: "custom-software",
    name: "Custom Software",
    icon: "Code2",
    outcome: "Centralised internal operations",
    launchTime: "3 to 6 weeks",
    speedScore: 36,
    priceLabel: "From ₹49,999",
    priceAmount: 49999,
    pricePrefix: "Starting from",
    href: "/contact?service=custom-software",
  },
  {
    id: "cloud-care",
    slug: "cloud-support",
    name: "Cloud & Care",
    icon: "ShieldCheck",
    outcome: "Uptime, backups, and security monitoring",
    launchTime: "48 hours onboarding",
    speedScore: 95,
    priceLabel: "From ₹1,499/mo",
    priceAmount: 1499,
    pricePrefix: "Starting from",
    priceSuffix: "/mo",
    href: "/contact?service=cloud-support",
  },
];
