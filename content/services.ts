export type ServiceGroup = "Build" | "Connect" | "Launch" | "Improve" | "Care";

export type ServiceEngagement = "new" | "existing" | "ongoing";

export type ServiceIconName =
  | "Globe"
  | "Boxes"
  | "Plug"
  | "Server"
  | "Wrench"
  | "LifeBuoy";

export interface ServiceDetailData {
  slug: string;
  title: string;
  shortTitle: string;
  group: ServiceGroup;
  engagements: ServiceEngagement[];
  icon: ServiceIconName;
  headline: string;
  outcome: string;
  outcomeShort: string;
  bullets: [string, string, string];
  timeline: string;
  billing: string;
  startingPrice: string;
  priceNote: string;
  pricingTierIds: string[];
  existingSystemNote: string;
  existingSystemBullets: [string, string, string];
  previewTab: "leads" | "appointments" | "orders";
  whoItIsFor: string[];
  includedChecklist: string[];
  process: Array<{ step: string; title: string; detail: string }>;
  techUsed: string[];
  sampleDeliverables: Array<{ title: string; format: string; summary: string }>;
  faqs: Array<{ question: string; answer: string }>;
}

export const SUPPORTED_EXISTING_STACKS_NOTE =
  "We are strongest with Next.js and React projects. Tell us what yours runs on and we will say honestly whether we can help.";

export const SERVICES_PAGE_FAQS: Array<{ question: string; answer: string }> = [
  {
    question: "Can you work on a website or software you did not build?",
    answer:
      "Yes, after a short review. We are strongest with modern React and Next.js projects and will tell you honestly if yours is outside what we can support.",
  },
  {
    question: "Who owns the hosting, domain and accounts?",
    answer:
      "You do. Your domain, hosting and database accounts stay in your name.",
  },
  {
    question: "How are bug fixes and new features priced?",
    answer:
      "Quoted in writing before work starts. Small edits are included in the Growth and Pro care plans.",
  },
  {
    question: "Can you add a chatbot or integrations to my current website?",
    answer:
      "Yes. The assistant is added to your existing site and limited to your approved services, pricing and FAQs.",
  },
  {
    question: "What is the difference between a project and a care plan?",
    answer:
      "A project is a one-time scope at an agreed price. A care plan is monthly with no lock-in and covers hosting oversight, backups, updates and edits.",
  },
];

export const SERVICES_DATA: ServiceDetailData[] = [
  {
    slug: "web-development",
    title: "Website Design & Development",
    shortTitle: "Websites",
    group: "Build",
    engagements: ["new"],
    icon: "Globe",
    headline:
      "Custom websites and online stores built for local search, enquiries and direct checkout",
    outcome:
      "Give your business a trusted online presence or direct online store with mobile-first pages, booking forms, Razorpay UPI payments and automated GST invoicing.",
    outcomeShort:
      "Custom websites and online stores designed around how your customers find you.",
    bullets: [
      "Designed for your business, not a template",
      "Starter, Business and online-store scopes",
      "Search-ready, mobile-first, with booking and payments built in",
    ],
    timeline: "2 to 4 weeks",
    billing: "One-time",
    startingPrice: "From ₹9,999",
    priceNote:
      "Starter (up to 5 pages) from ₹9,999, Business (up to 10 pages + CMS/booking) from ₹24,999, E-commerce store from ₹34,999.",
    pricingTierIds: [
      "website-starter",
      "website-business",
      "website-ecommerce",
    ],
    existingSystemNote:
      "If you already have a website, we can review it for speed fixes, new pages or checkout upgrades instead of a full rebuild.",
    existingSystemBullets: [
      "Keep your current domain, URLs and search rankings intact during upgrades",
      "Add booking forms, Razorpay checkout or new pages to an existing site when the codebase allows",
      "Honest advice on whether targeted fixes or a fresh build will cost less",
    ],
    previewTab: "orders",
    whoItIsFor: [
      "Local businesses, clinics and firms relying only on word-of-mouth or Instagram.",
      "Growing companies whose current website is slow, outdated on mobile or invisible on Google.",
      "Retail shops, D2C brands and wholesalers ready to take direct orders with Razorpay UPI and GST invoices.",
      "Service providers who need online appointment booking or structured enquiry forms.",
    ],
    includedChecklist: [
      "Custom mobile-first responsive design in light and dark themes",
      "Modern Next.js build with on-page SEO, clean URLs, sitemap and structured data",
      "Lead capture forms with spam protection and Google Calendar & Google Meet booking",
      "E-commerce option: searchable catalogue with product variants and stock tracking",
      "E-commerce option: Razorpay checkout (UPI, cards, netbanking) and automated GST invoices",
      "Google Analytics 4 setup with cookie consent and WhatsApp order or enquiry alerts",
    ],
    process: [
      { step: "01", title: "Discover", detail: "Clarify your customer questions, search keywords, catalogue structure and main goal for the site." },
      { step: "02", title: "Design", detail: "Plan page layouts, content order, mobile navigation and checkout or booking flows." },
      { step: "03", title: "Build", detail: "Build the site or storefront, connect forms, booking or Razorpay payments, and test on real phones." },
      { step: "04", title: "Launch", detail: "Connect your domain, run live test transactions, submit to Google Search Console and hand over access." },
    ],
    techUsed: ["Next.js", "React", "TypeScript", "Tailwind CSS", "PostgreSQL", "Prisma", "Razorpay", "Cloudflare DNS", "Google Calendar API", "Google Analytics 4"],
    sampleDeliverables: [
      { title: "Business Website or Online Store", format: "Next.js Web App", summary: "5 to 10 page business site with booking, or a full storefront with catalogue and mobile UPI checkout." },
      { title: "Order, Inventory & Content Admin", format: "Admin Views", summary: "Editable content sections, stock tracking, GST invoice generation and order fulfilment controls." },
      { title: "Search, Analytics & Alert Setup", format: "SEO + Webhooks", summary: "Sitemap, local business structured data, GA4 consent mode and instant email or WhatsApp alerts." },
    ],
    faqs: [
      {
        question: "What is the difference between Starter, Business and E-commerce scopes?",
        answer:
          "Starter (from ₹9,999) covers up to 5 pages with a contact form and basic SEO. Business (from ₹24,999) covers up to 10 pages, CMS and booking, while E-commerce (from ₹34,999) adds a product catalogue, Razorpay checkout, inventory and GST invoices.",
      },
      {
        question: "Which payment methods are supported for online stores?",
        answer:
          "Through Razorpay, customers can pay via UPI (GPay, PhonePe, Paytm), credit and debit cards, netbanking and wallets. Razorpay's standard per-transaction fee is billed directly by Razorpay.",
      },
    ],
  },
  {
    slug: "custom-software",
    title: "Custom Software",
    shortTitle: "Custom Software",
    group: "Build",
    engagements: ["new"],
    icon: "Boxes",
    headline:
      "Custom CRM, billing, inventory and internal dashboards built around your team",
    outcome:
      "Replace scattered spreadsheets and rigid ready-made software with a web application built around your team's roles, stages and daily reports.",
    outcomeShort:
      "CRM, ERP modules, inventory, billing and dashboards built around your team's workflow.",
    bullets: [
      "Custom PostgreSQL database and role permissions",
      "Pipeline boards, tables and PDF or CSV exports",
      "Connected to WhatsApp, Razorpay and email",
    ],
    timeline: "3 to 6 weeks",
    billing: "One-time (quoted after discovery)",
    startingPrice: "From ₹49,999",
    priceNote:
      "CRM or business dashboard from ₹49,999 (quoted in writing after discovery).",
    pricingTierIds: ["software-crm-dashboard"],
    existingSystemNote:
      "We import your existing Excel or Google Sheets records and connect to tools your staff already use.",
    existingSystemBullets: [
      "Clean and import existing customer, stock or invoice spreadsheets before launch",
      "Match your team's current terminology and approval stages so staff adopt it quickly",
      "Connect with your current website forms, WhatsApp number and accounting exports",
    ],
    previewTab: "leads",
    whoItIsFor: [
      "Growing teams that have outgrown Excel or Google Sheets for lead tracking, quotations or inventory.",
      "Businesses paying per-user monthly fees for bulky software their staff barely use.",
      "Operations managers who need separate views for sales reps, dispatchers or branch staff.",
      "Companies that want one portal connecting website enquiries, WhatsApp and billing.",
    ],
    includedChecklist: [
      "A custom PostgreSQL database designed for your business workflow",
      "Secure logins and role permissions for admins, staff and partners",
      "Pipeline boards, data tables, filters and CSV or PDF exports",
      "Connections to WhatsApp, Razorpay and email notifications",
      "Mobile-responsive interface so field staff can update records from phones",
      "Full source-code ownership and handover documentation",
    ],
    process: [
      { step: "01", title: "Discover", detail: "Study your current spreadsheet or manual process and define user roles and permissions." },
      { step: "02", title: "Design", detail: "Prototype the key screens and database structure for your team's approval." },
      { step: "03", title: "Build", detail: "Build in weekly stages so your team can test with real sample records." },
      { step: "04", title: "Hand over", detail: "Import your existing data, train staff and deploy to cloud accounts in your name." },
    ],
    techUsed: ["Next.js", "TypeScript", "PostgreSQL", "Prisma", "Auth.js", "Tailwind CSS", "Cloudflare R2"],
    sampleDeliverables: [
      { title: "Custom Lead & Sales CRM", format: "Web Application", summary: "Pipeline stages, follow-up reminders, role views and conversion reporting." },
      { title: "Inventory & Quotation Module", format: "Operations Portal", summary: "SKU tracking, branch stock levels and GST quotation or invoice PDF exports." },
      { title: "Database & API Layer", format: "PostgreSQL + Prisma", summary: "Documented schema and backups hosted in your own cloud account." },
    ],
    faqs: [
      {
        question: "Do you charge per-user monthly licence fees for custom software?",
        answer:
          "No. You pay for the build and own the application. Your only mandatory ongoing cost is cloud hosting.",
      },
      {
        question: "Can you import our existing Excel or Google Sheets data?",
        answer:
          "Yes. We clean, check and import your existing customer, product or order spreadsheets into the new database before launch.",
      },
    ],
  },
  {
    slug: "integrations-automation",
    title: "Integrations, Chatbots & Automation",
    shortTitle: "Integrations & AI",
    group: "Connect",
    engagements: ["new", "existing"],
    icon: "Plug",
    headline:
      "WhatsApp flows, grounded AI assistants and tool integrations that cut manual follow-ups",
    outcome:
      "Reply to customer enquiries in seconds, send appointment reminders and keep your website, WhatsApp, Google Sheets, calendar and CRM in sync.",
    outcomeShort:
      "Connect your tools and answer customers automatically on WhatsApp and your website.",
    bullets: [
      "WhatsApp flows, reminders and lead capture",
      "AI chatbot that answers only from your approved information",
      "Payments, calendars, sheets, CRM and email connected",
    ],
    timeline: "2 to 3 weeks",
    billing: "One-time",
    startingPrice: "From ₹12,999",
    priceNote:
      "WhatsApp automation from ₹12,999 setup, 24/7 AI customer-support assistant from ₹14,999 setup.",
    pricingTierIds: ["automation-whatsapp", "automation-ai-assistant"],
    existingSystemNote:
      "Plugs into the website, CRM or spreadsheets you already use.",
    existingSystemBullets: [
      "Embed the AI assistant or WhatsApp flow on your current website without rebuilding it",
      "Route enquiries directly into your existing Google Sheets, CRM or email inbox",
      "Connect Razorpay payment links and Google Calendar slots to your current workflow",
    ],
    previewTab: "appointments",
    whoItIsFor: [
      "Clinics, salons and consultants losing bookings to missed calls or forgotten appointments.",
      "Sales teams spending hours replying to the same pricing, timing and brochure requests.",
      "Businesses running ads that need instant WhatsApp follow-up while buyer intent is high.",
      "Operations teams manually copying lead details from chat or forms into spreadsheets.",
    ],
    includedChecklist: [
      "Structured WhatsApp Business greeting, menu and lead-qualification flows",
      "24/7 AI customer-support assistant restricted strictly to your approved services, pricing and FAQs",
      "Appointment confirmations and reminders sent two hours before scheduled slots",
      "Automated workflows (n8n) syncing leads with Google Sheets, your CRM and email",
      "Instant alerts to your team on WhatsApp or email when a customer needs a person",
      "Rate limits, conversation logs and fallback to direct WhatsApp or booking links",
    ],
    process: [
      { step: "01", title: "Discover", detail: "Review your top customer questions, current tools and where follow-ups get delayed." },
      { step: "02", title: "Design", detail: "Write clear conversation flows, AI grounding rules and handoff triggers for your team." },
      { step: "03", title: "Connect", detail: "Integrate WhatsApp, the AI assistant, calendars, payment links and your sheet or CRM." },
      { step: "04", title: "Refine", detail: "Test real conversation paths with your team and tune replies before going live." },
    ],
    techUsed: ["WhatsApp click-to-chat & Business API", "n8n", "Gemini API", "Next.js API Routes", "Google Calendar & Sheets API", "Razorpay Webhooks"],
    sampleDeliverables: [
      { title: "Automated Booking & Lead Flow", format: "WhatsApp Flow", summary: "Interactive menu collecting customer name, requirement and preferred time slot." },
      { title: "Grounded AI Support Assistant", format: "Website Chat Widget", summary: "Answers visitor questions using only your approved business details and captures leads." },
      { title: "Tool Sync Pipeline", format: "n8n Automation", summary: "Routes qualified leads and payment events to your sheet or CRM and alerts your staff." },
    ],
    faqs: [
      {
        question: "Will the AI chatbot ever invent discounts or unapproved promises?",
        answer:
          "No. We restrict it strictly to your written services, pricing and FAQs, and it hands over to WhatsApp or booking whenever a question falls outside that scope.",
      },
      {
        question: "Are there ongoing WhatsApp or third-party fees?",
        answer:
          "WhatsApp click-to-chat links are free. If you use the official WhatsApp Business API, Meta's per-conversation charges and any third-party tool fees are billed directly by those providers at actual cost.",
      },
    ],
  },
  {
    slug: "deployment-hosting",
    title: "Deployment & Hosting",
    shortTitle: "Deployment & Hosting",
    group: "Launch",
    engagements: ["new", "existing"],
    icon: "Server",
    headline:
      "Production hosting, DNS, SSL, email authentication and backups on accounts you own",
    outcome:
      "Launch a finished build or move an existing website or application onto reliable cloud infrastructure with clean DNS, authenticated business email and automated backups.",
    outcomeShort:
      "Get your website or software live, secure and backed up on accounts you own.",
    bullets: [
      "Domain, DNS, SSL and email authentication set up",
      "Hosting, database and automated backups configured",
      "Moves from your current host planned to avoid downtime",
    ],
    timeline: "Scoped after review",
    billing: "One-time",
    startingPrice: "Scoped after review",
    priceNote:
      "Included in our build projects. Standalone setup or migration is quoted after a short review.",
    pricingTierIds: [],
    existingSystemNote:
      "We audit your current domain, DNS records, hosting and database before planning a low-risk cutover.",
    existingSystemBullets: [
      "Inspect existing DNS records first so Google Workspace or Microsoft 365 email is never disrupted",
      "Stage and test your site on the new host before switching traffic over",
      "Set up every cloud, domain and database account directly in your business name",
    ],
    previewTab: "leads",
    whoItIsFor: [
      "Businesses with a finished website or web app that need clean production deployment.",
      "Companies moving away from slow shared hosting or an unresponsive developer's account.",
      "Teams whose business emails land in spam because SPF, DKIM and DMARC are missing.",
      "Founders who want their domain, hosting and database in accounts they control directly.",
    ],
    includedChecklist: [
      "Cloudflare DNS setup, SSL certificates and www-to-root HTTPS redirects",
      "Production hosting and managed PostgreSQL database configuration",
      "Google Workspace email authentication (MX, SPF, DKIM and DMARC records)",
      "Automated database and file backup schedules with restore verification",
      "Uptime monitoring and alert configuration",
      "Written account inventory and handover notes so you hold every login",
    ],
    process: [
      { step: "01", title: "Review", detail: "Inspect your current domain registrar, DNS records, email setup, app build and database." },
      { step: "02", title: "Prepare", detail: "Provision hosting, database and backup schedules in accounts registered in your name." },
      { step: "03", title: "Cut over", detail: "Verify SSL and staging URLs, then update DNS records with a rollback plan ready." },
      { step: "04", title: "Hand over", detail: "Confirm email deliverability, uptime alerts and backup restores, and hand over all documentation." },
    ],
    techUsed: ["Cloudflare DNS & SSL", "Vercel", "Neon / Supabase PostgreSQL", "Cloudflare R2", "Google Workspace DNS", "GitHub Actions", "Uptime Monitoring"],
    sampleDeliverables: [
      { title: "Domain, DNS & Email Auth Setup", format: "Cloudflare Config", summary: "Verified SSL, redirect rules and SPF, DKIM and DMARC records for reliable business email." },
      { title: "Production Hosting & Backups", format: "Cloud Environment", summary: "Live deployment pipeline connected to your repository with scheduled database backups." },
      { title: "Ownership & Access Ledger", format: "Handover Document", summary: "Clear record of your domain, hosting, database and DNS accounts and recovery steps." },
    ],
    faqs: [
      {
        question: "Is deployment and hosting setup included when you build a new website or software for us?",
        answer:
          "Yes. Deployment, DNS configuration and initial hosting setup on your accounts are included in our website and custom software build projects. Standalone hosting setup or migration for an existing system is quoted after a short review.",
      },
      {
        question: "Will moving to a new host take our current website or email offline?",
        answer:
          "We keep your existing email records untouched and verify the new deployment on a staging address before switching DNS, so cutovers happen with minimal or zero interruption.",
      },
    ],
  },
  {
    slug: "upgrades-and-fixes",
    title: "Upgrades, Fixes & New Features",
    shortTitle: "Upgrades & Fixes",
    group: "Improve",
    engagements: ["existing", "ongoing"],
    icon: "Wrench",
    headline:
      "We start with a review, not a rebuild — fix bugs and add features to what you already run",
    outcome:
      "Resolve broken forms, slow mobile pages, outdated dependencies or missing features on your current website or software with a written scope before any work starts.",
    outcomeShort:
      "Fix bugs, modernise and add features to a website or software you already run.",
    bullets: [
      "Bug fixing, security and dependency updates",
      "Speed, mobile and SEO improvements",
      "New features added without a full rebuild",
    ],
    timeline: "Scoped after review",
    billing: "Fixed scope or monthly",
    startingPrice: "Scoped after review",
    priceNote:
      "Quoted in writing after a short review of your existing website or software.",
    pricingTierIds: [],
    existingSystemNote:
      "Share what is broken, slow or missing; we review your codebase and send written findings with a fixed-scope plan.",
    existingSystemBullets: [
      "Written review findings before you commit to any development work",
      "Urgent bugs, broken forms and security issues prioritised first",
      "Honest feedback if your stack is outside our React and Next.js focus",
    ],
    previewTab: "leads",
    whoItIsFor: [
      "Businesses whose previous developer or agency is no longer available to fix issues.",
      "Websites with broken contact forms, slow mobile load times or layout issues on phones.",
      "Teams running a React or Next.js application that needs new modules, payment links or reports.",
      "Founders who want practical improvements to their current system rather than paying for a full rebuild.",
    ],
    includedChecklist: [
      "Codebase and live-site review covering bugs, mobile usability, speed and security",
      "Written review findings and a prioritised, fixed-scope plan before work starts",
      "Bug fixes for broken forms, checkout steps, login flows or dashboard errors",
      "Core Web Vitals, mobile layout and on-page SEO improvements",
      "Framework, package and security dependency updates tested in a staging branch",
      "New pages, integrations or dashboard features added cleanly to your existing repo",
    ],
    process: [
      { step: "01", title: "Review", detail: "Inspect your live site, repository and error logs to understand what is failing or slowing you down." },
      { step: "02", title: "Plan", detail: "Send written findings with a prioritised fix list, clear timeline and fixed-scope quote." },
      { step: "03", title: "Fix", detail: "Apply approved fixes and new features on a staging branch and test on real devices." },
      { step: "04", title: "Hand over", detail: "Deploy the verified changes to production with release notes, with optional monthly care after." },
    ],
    techUsed: ["Next.js", "React", "TypeScript", "Node.js", "Tailwind CSS", "PostgreSQL", "Prisma", "GitHub"],
    sampleDeliverables: [
      { title: "Written Review Findings", format: "Audit Summary", summary: "Plain-language breakdown of root causes, security risks and performance bottlenecks." },
      { title: "Prioritised Fix Plan", format: "Scoped Proposal", summary: "Ordered list separating urgent fixes from optional upgrades, with fixed pricing." },
      { title: "Release Notes & Updated Code", format: "Pull Request + Deploy", summary: "Tested code changes merged to your repository with a clear summary of what was fixed." },
    ],
    faqs: [
      {
        question: "Which existing websites or software stacks can you take on?",
        answer:
          "We are strongest with modern React, Next.js, TypeScript and PostgreSQL projects. Tell us what yours runs on and we will tell you honestly after a short review whether we are the right team to help.",
      },
      {
        question: "Will you push us to rebuild our site from scratch?",
        answer:
          "No. We start with a review and fix what is already there whenever the existing codebase is sound. We only suggest a rebuild if fixing the old code would cost you more than starting clean.",
      },
    ],
  },
  {
    slug: "ongoing-support",
    title: "Ongoing Support & Care",
    shortTitle: "Support & Care",
    group: "Care",
    engagements: ["existing", "ongoing"],
    icon: "LifeBuoy",
    headline:
      "Monthly monitoring, backups, security updates and content edits without hiring in-house IT",
    outcome:
      "Keep your website, database and automation workflows monitored, backed up and up to date every month, whether we built them or onboarded them after a review.",
    outcomeShort:
      "Monitoring, backups, updates and edits for what we built or what you already have.",
    bullets: [
      "Uptime monitoring, daily backups and security updates",
      "Small copy, image and section edits on Growth and Pro plans",
      "Monthly billing with no long-term lock-in",
    ],
    timeline: "48 hours onboarding",
    billing: "Monthly",
    startingPrice: "From ₹1,499/mo",
    priceNote:
      "Essential ₹1,499/mo, Growth ₹2,999/mo, Pro ₹5,999/mo. Monthly billing with no lock-in.",
    pricingTierIds: ["care-essential", "care-growth", "care-pro"],
    existingSystemNote:
      "We can add existing sites built with modern React or Next.js to a monthly care plan after a code review.",
    existingSystemBullets: [
      "Code and hosting review before onboarding an existing React or Next.js site",
      "Uptime monitors and verified backup schedules configured within 48 hours",
      "Switch tiers or cancel any month with no long-term contract",
    ],
    previewTab: "leads",
    whoItIsFor: [
      "Business owners who want their website, SSL certificate and database monitored and backed up automatically.",
      "Teams that need regular copy, banner, pricing or page updates without hiring a full-time developer.",
      "Companies running WhatsApp or CRM workflows that need periodic checks and improvements.",
      "Businesses with an existing React or Next.js site looking for dependable monthly technical care.",
    ],
    includedChecklist: [
      "Automated uptime monitoring with incident alerts; we respond during business hours",
      "Scheduled database and content backups with tested restore points",
      "Hosting, deployment and SSL certificate oversight",
      "Monthly software, dependency and security updates",
      "Small copy, image and section edits plus monthly speed checks (Growth and Pro plans)",
      "Priority technical support, workflow tuning and monthly reporting (Pro plan)",
    ],
    process: [
      { step: "01", title: "Review", detail: "Check your repository, hosting, DNS records and current backup status." },
      { step: "02", title: "Onboard", detail: "Connect uptime monitors, backup schedules and error alerts within 48 hours." },
      { step: "03", title: "Maintain", detail: "Apply monthly security updates and verify that forms, alerts and backups work." },
      { step: "04", title: "Support", detail: "Complete requested edits and send monthly health and performance summaries." },
    ],
    techUsed: ["Cloudflare", "Vercel", "Neon / Supabase PostgreSQL", "Uptime Monitoring", "GitHub Actions", "Google Analytics 4"],
    sampleDeliverables: [
      { title: "Uptime & Backup Pipeline", format: "Monitoring Setup", summary: "Automated health checks, incident alerts and verified database restore points." },
      { title: "Monthly Updates & Edits", format: "Managed Releases", summary: "Security patches plus requested text, image or section updates deployed cleanly." },
      { title: "Monthly Health Report", format: "Summary Report", summary: "Uptime log, speed checks, completed updates and conversion summary on Pro plans." },
    ],
    faqs: [
      {
        question: "Can we cancel or switch monthly care plans at any time?",
        answer:
          "Yes. Care plans are billed monthly with no long-term lock-in, and you can upgrade, downgrade or cancel as your needs change.",
      },
      {
        question: "Do you support websites that were not originally built by EliavaTech?",
        answer:
          "Yes, if your site is built with modern React or Next.js, we can review the code and add it to a care plan.",
      },
    ],
  },
];




