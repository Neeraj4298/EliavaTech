export interface ProblemCardData {
  id: string;
  title: string;
  promise: string;
  outcome: string;
  icon: "SearchX" | "ClipboardList" | "UserMinus" | "MessageCircleQuestion" | "Workflow";
  serviceLabel: string;
  serviceHref: string;
}

export interface ProcessStepData {
  step: string;
  title: string;
  summary: string;
  deliverable: string;
}

export interface WhatsAppChatMessage {
  id: string;
  sender: "customer" | "bot";
  text: string;
  time: string;
  meta?: string;
}

export interface StatPointData {
  id: string;
  value: number;
  suffix: string;
  /** Optional static range suffix rendered at the same scale as the number (e.g. "–3"). */
  numberSuffix?: string;
  /** Compact baseline unit label (e.g. "lines", "h", "weeks"). */
  unit?: string;
  label: string;
  description: string;
}

export interface FAQItemData {
  question: string;
  answer: string;
}

export type HeroAppId =
  | "whatsapp"
  | "google-calendar"
  | "google-meet"
  | "gmail"
  | "google-sheets"
  | "razorpay"
  | "n8n";

export interface HeroSceneItem {
  id: string;
  app: HeroAppId;
  appLabel: string;
  sender: string;
  time: string;
  text: string;
  chip?: string;
  highlights?: readonly string[];
  showTypingBefore?: boolean;
}

export const HERO_CONTENT = {
  label: "Digital solutions for growing businesses",
  title: "Building What's Next.",
  subtext:
    "We design websites, automate operations and build custom software for businesses that want to grow without a technical team.",
  primaryCta: { label: "Book a Free Consultation", href: "/contact" },
  secondaryCta: { label: "See Our Work", href: "/work" },
  trustLine: "Websites. Automation. Software. Support.",
  layers: [
    { id: "top", badge: "03", label: "WhatsApp & AI Automation", tone: "gold" },
    { id: "middle", badge: "02", label: "Custom Software", tone: "primary" },
    { id: "bottom", badge: "01", label: "Websites & E-commerce", tone: "primary" },
  ],
} as const;

export const HERO_SCENES: readonly HeroSceneItem[] = [
  {
    id: "whatsapp-customer",
    app: "whatsapp",
    appLabel: "WhatsApp",
    sender: "Priya Nair",
    time: "10:14 AM",
    text: "Hi, can I book a dental check-up for tomorrow evening?",
    chip: "via WhatsApp Business",
  },
  {
    id: "whatsapp-assistant",
    app: "whatsapp",
    appLabel: "WhatsApp",
    sender: "CarePlus Assistant",
    time: "10:14 AM",
    text: "Dr. Rao has 5:30 PM and 6:15 PM. Which suits you?",
    highlights: ["5:30 PM", "6:15 PM"],
    showTypingBefore: true,
  },
  {
    id: "google-calendar-booked",
    app: "google-calendar",
    appLabel: "Google Calendar",
    sender: "Booking confirmed",
    time: "10:15 AM",
    text: "Tomorrow, 6:15 PM with Dr. Rao. Google Meet link added.",
    highlights: ["6:15 PM"],
  },
  {
    id: "razorpay-paid",
    app: "razorpay",
    appLabel: "Razorpay",
    sender: "Payment received",
    time: "10:15 AM",
    text: "UPI payment received. GST invoice generated.",
    highlights: ["UPI"],
  },
  {
    id: "gmail-confirmation",
    app: "gmail",
    appLabel: "Gmail",
    sender: "Confirmation sent",
    time: "10:16 AM",
    text: "Priya gets a confirmation email and a reminder two hours before.",
    highlights: ["two hours before"],
  },
  {
    id: "google-sheets-crm",
    app: "google-sheets",
    appLabel: "Google Sheets",
    sender: "Lead saved",
    time: "10:16 AM",
    text: "Priya Nair, via WhatsApp. Saved to your CRM.",
    highlights: ["Saved"],
  },
] as const;

export const HERO_WORKS_WITH_APPS: readonly {
  id: HeroAppId;
  label: string;
}[] = [
  { id: "whatsapp", label: "WhatsApp" },
  { id: "google-calendar", label: "Google Calendar" },
  { id: "google-meet", label: "Google Meet" },
  { id: "gmail", label: "Gmail" },
  { id: "google-sheets", label: "Google Sheets" },
  { id: "razorpay", label: "Razorpay" },
  { id: "n8n", label: "n8n" },
] as const;

export const PROBLEM_CARDS: ProblemCardData[] = [
  {
    id: "not-found-online",
    title: "Invisible online",
    promise: "Show up when local customers search.",
    outcome: "Visible in local search",
    icon: "SearchX",
    serviceLabel: "Websites",
    serviceHref: "/services/web-development",
  },
  {
    id: "manual-orders",
    title: "Orders on paper",
    promise: "Take orders and UPI payments online.",
    outcome: "Paid by UPI",
    icon: "ClipboardList",
    serviceLabel: "Websites & Stores",
    serviceHref: "/services/web-development",
  },
  {
    id: "lost-leads",
    title: "Lost enquiries",
    promise: "Every website and WhatsApp lead saved in one inbox.",
    outcome: "Every enquiry saved",
    icon: "UserMinus",
    serviceLabel: "Integrations & AI",
    serviceHref: "/services/integrations-automation",
  },
  {
    id: "repeated-questions",
    title: "Same questions",
    promise: "Answer timings and pricing automatically, any hour.",
    outcome: "Instant replies",
    icon: "MessageCircleQuestion",
    serviceLabel: "Integrations & AI",
    serviceHref: "/services/integrations-automation",
  },
  {
    id: "inefficient-processes",
    title: "Scattered tools",
    promise: "Billing, stock and tasks in one dashboard.",
    outcome: "One dashboard",
    icon: "Workflow",
    serviceLabel: "Custom Software",
    serviceHref: "/services/custom-software",
  },
];

export const TECH_CAPABILITIES = [
  { name: "Next.js", category: "Websites" },
  { name: "React", category: "User Interface" },
  { name: "Node", category: "Backend" },
  { name: "PostgreSQL", category: "Database" },
  { name: "WhatsApp", category: "Business Automation" },
  { name: "Razorpay", category: "Indian Payments" },
  { name: "Google Cloud", category: "Cloud and AI" },
  { name: "n8n", category: "Workflow Automation" },
] as const;

export const PROCESS_STEPS: ProcessStepData[] = [
  {
    step: "01",
    title: "Discover",
    summary:
      "We map your customer journey and operational bottlenecks first.",
    deliverable: "Fixed scope & timeline",
  },
  {
    step: "02",
    title: "Design",
    summary:
      "We structure pages, data models, and WhatsApp flows for clarity.",
    deliverable: "Interactive wireframes",
  },
  {
    step: "03",
    title: "Build",
    summary:
      "We build your website, automation or software, add payment links and test everything live.",
    deliverable: "Typically live in 2 to 3 weeks, confirmed in writing",
  },
  {
    step: "04",
    title: "Support",
    summary:
      "We manage backups, uptime monitoring, and ongoing improvements.",
    deliverable: "Monthly care & backups",
  },
];

export const WHATSAPP_DEMO_MESSAGES: WhatsAppChatMessage[] = [
  {
    id: "m1",
    sender: "customer",
    text: "Hi, I'd like to book a dental consultation for tomorrow evening.",
    time: "10:14 AM",
  },
  {
    id: "m2",
    sender: "bot",
    text: "Welcome to CarePlus Clinic. Dr. Rao has two slots tomorrow: 5:30 PM and 6:15 PM. Which suits you?",
    time: "10:14 AM",
  },
  {
    id: "m3",
    sender: "customer",
    text: "6:15 PM please. I'm Priya Nair.",
    time: "10:15 AM",
  },
  {
    id: "m4",
    sender: "bot",
    text: "Confirmed, Priya. Tomorrow at 6:15 PM with Dr. Rao. We'll remind you 2 hours before.",
    time: "10:15 AM",
  },
];

export const WHY_ELIAVA_STATS: StatPointData[] = [
  {
    id: "service-lines",
    value: 6,
    suffix: " Lines",
    numberSuffix: "",
    unit: "stages",
    label: "Complete Lifecycle Coverage",
    description:
      "Websites and stores, custom software, integrations and AI, deployment and hosting, upgrades and fixes, and ongoing care.",
  },
  {
    id: "response-time",
    value: 1,
    suffix: " Day",
    numberSuffix: "",
    unit: "business day",
    label: "Direct Founder Reply",
    description:
      "Every enquiry is reviewed directly by our founding team, with a clear reply within one business day.",
  },
  {
    id: "typical-launch",
    value: 2,
    suffix: "–3 Weeks",
    numberSuffix: "–3",
    unit: "weeks",
    label: "Predictable Written Timelines",
    description:
      "Standard websites and WhatsApp flows typically launch in 2 to 3 weeks, confirmed in writing before work starts.",
  },
  {
    id: "transparent-scope",
    value: 100,
    suffix: "%",
    label: "Client Account Ownership",
    description:
      "Written scope and fixed or agreed pricing up front. After full payment, the domain, hosting, code and customer data are yours.",
  },
];

export const WHY_ELIAVA_LEDGER: StatPointData[] = WHY_ELIAVA_STATS.slice(0, 3);

export const WHY_ELIAVA_OWNERSHIP = {
  label: WHY_ELIAVA_STATS[3].label,
  description: WHY_ELIAVA_STATS[3].description,
  items: ["Domain", "Code", "Customer data"] as const,
};

export const HOME_FAQS: FAQItemData[] = [
  {
    question: "How long does a launch take?",
    answer:
      "A standard business website or WhatsApp workflow launches in 2 to 3 weeks once scope is confirmed. E-commerce stores and custom CRM modules take 3 to 6 weeks.",
  },
  {
    question: "Do we need a technical person?",
    answer:
      "No. We give you a simple dashboard and short recorded walkthroughs. Optional monthly care plans start at ₹1,499/month.",
  },
  {
    question: "How does WhatsApp automation work, and what does it cost?",
    answer:
      "We set up WhatsApp Business flows connected to your calendar, Google Sheet or CRM. Setup starts at ₹12,999; Meta's per-conversation charges are billed at actuals.",
  },
  {
    question: "Who owns the domain, code and customer data?",
    answer:
      "You do. Your domain, database and customer records stay in your own accounts. We never hold them back.",
  },
  {
    question: "Can we start with a simple website and add more later?",
    answer:
      "Yes. Most clients begin with a website or WhatsApp booking flow and add e-commerce or a CRM as they grow.",
  },
  {
    question: "Why are your launch prices lower than agencies?",
    answer:
      "Founding Client Pricing for our first 10 clients, in exchange for honest feedback and permission to publish a real case study.",
  },
];

export const FINAL_CTA_CONTENT = {
  heading: "Have a business problem? Let's work out how technology can solve it",
  subtext:
    "Tell us what is slowing your team down. We will reply within one business day with a practical recommendation and clear pricing.",
  primaryCta: { label: "Book a Free Consultation", href: "/contact" },
  secondaryCta: { label: "View Founding Pricing", href: "/pricing" },
} as const;

