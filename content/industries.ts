export type IndustryPanelLabel =
  | "Website"
  | "Booking and payments"
  | "WhatsApp and automation";

export interface IndustryPanel {
  label: IndustryPanelLabel;
  items: [string, string, string];
}

export interface IndustryDetailData {
  slug: string;
  title: string;
  headline: string;
  summary: string;
  typicalProblems: Array<{ title: string; detail: string }>;
  bundle: Array<{ item: string; description: string }>;
  workflowDiagram: Array<{
    step: string;
    trigger: string;
    action: string;
    outcome: string;
  }>;
  panels: [IndustryPanel, IndustryPanel, IndustryPanel];
  conceptProjectSlug?: string;
}

export const INDUSTRIES_DATA: IndustryDetailData[] = [
  {
    slug: "clinics",
    title: "Clinics & Healthcare",
    headline: "Patient booking websites and automated WhatsApp reminders for clinics",
    summary:
      "Reduce front-desk phone calls and appointment no-shows with a fast clinic website, doctor slot picker, and automated WhatsApp patient reminders.",
    typicalProblems: [
      { title: "Missed reception calls", detail: "Patients call during busy clinic hours and book elsewhere when lines are engaged." },
      { title: "Appointment no-shows", detail: "Patients forget evening or next-day slots without a timely WhatsApp reminder." },
      { title: "Scattered patient enquiries", detail: "Treatment questions on WhatsApp and Google Maps are not logged in one place." },
    ],
    bundle: [
      { item: "Clinic & Doctor Website", description: "Mobile-first profiles for doctors, treatments, timings, and Google Maps directions." },
      { item: "Online Slot Booking", description: "Patients pick a doctor, date, and time window in under 60 seconds." },
      { item: "WhatsApp Reminders", description: "Instant booking confirmation plus a reminder sent two hours before the appointment, with a location pin." },
    ],
    workflowDiagram: [
      { step: "01", trigger: "Patient visits clinic site", action: "Selects doctor and time slot", outcome: "Slot reserved in clinic schedule" },
      { step: "02", trigger: "Booking submitted", action: "n8n triggers WhatsApp API", outcome: "Patient receives instant confirmation and location pin" },
      { step: "03", trigger: "Two hours before visit", action: "Automated reminder sent", outcome: "Patient confirms or reschedules in 1 tap" },
      { step: "04", trigger: "Consultation complete", action: "Follow-up check-in message", outcome: "Improved patient retention and trust" },
    ],
    panels: [
      {
        label: "Website",
        items: [
          "Doctor profiles with specialities, consultation timings, and clinic Google Maps directions.",
          "Treatment pages written clearly for patients searching on mobile phones.",
          "Direct reception contact bar with click-to-call and WhatsApp enquiry links.",
        ],
      },
      {
        label: "Booking and payments",
        items: [
          "Online doctor slot picker showing available morning and evening consultation windows.",
          "Patient booking form that reserves a time slot in the clinic schedule.",
          "Front-desk daily schedule view listing confirmed, rescheduled, and walk-in visits.",
        ],
      },
      {
        label: "WhatsApp and automation",
        items: [
          "Instant WhatsApp booking confirmation sent with the clinic location pin.",
          "Automated reminder message sent before the scheduled appointment.",
          "One-tap confirm or reschedule reply that updates the reception schedule.",
        ],
      },
    ],
    conceptProjectSlug: "clinic-booking-system",
  },
  {
    slug: "real-estate",
    title: "Real Estate",
    headline: "Clear property listings and an automated lead follow-up CRM",
    summary:
      "Capture every buyer enquiry from your website and ad campaigns, send project brochures on WhatsApp automatically, and track every site visit in a clean CRM.",
    typicalProblems: [
      { title: "Delayed brochure delivery", detail: "Buyers enquire late at night and lose interest if the floor plan arrives the next afternoon." },
      { title: "Forgotten site-visit follow-ups", detail: "Sales agents juggle dozens of leads in notebooks or disconnected Excel sheets." },
      { title: "Hard-to-browse project PDFs", detail: "Heavy 30MB PDF brochures fail to load cleanly on mobile data." },
    ],
    bundle: [
      { item: "Property Listing Portal", description: "Fast project pages with BHK filters, floor plans, amenities, and locality maps." },
      { item: "Instant WhatsApp Brochure Bot", description: "Sends the verified project brochure and pricing sheet immediately after an enquiry." },
      { item: "Lead & Site-Visit CRM", description: "Pipeline board tracking New Enquiry, Brochure Sent, Site Visit, and Booking." },
    ],
    workflowDiagram: [
      { step: "01", trigger: "Buyer requests floor plan", action: "Form captures name and WhatsApp number", outcome: "Lead created in Real Estate CRM" },
      { step: "02", trigger: "New lead webhook", action: "WhatsApp sends PDF brochure", outcome: "Buyer views floor plan within 5 seconds" },
      { step: "03", trigger: "Buyer picks site-visit date", action: "Assigned to sales manager", outcome: "Calendar invite & reminder scheduled" },
      { step: "04", trigger: "Post-visit +24h", action: "Automated follow-up prompt", outcome: "No interested buyer is forgotten" },
    ],
    panels: [
      {
        label: "Website",
        items: [
          "Project listing pages with BHK filters, floor plans, amenities, and locality maps.",
          "Mobile-friendly unit configuration tables that replace heavy PDF downloads.",
          "Enquiry forms that capture buyer name, project interest, and WhatsApp number.",
        ],
      },
      {
        label: "Booking and payments",
        items: [
          "Site-visit date and time picker assigned directly to a sales manager.",
          "Lead pipeline board tracking new enquiry, brochure sent, site visit, and booking.",
          "Calendar invite and visit confirmation logged automatically on the buyer record.",
        ],
      },
      {
        label: "WhatsApp and automation",
        items: [
          "Verified project brochure and pricing sheet sent on WhatsApp after an enquiry.",
          "Automated site-visit reminder sent to the buyer before the scheduled tour.",
          "Post-visit follow-up prompt so every interested buyer receives a timely callback.",
        ],
      },
    ],
    conceptProjectSlug: "real-estate-lead-crm",
  },
  {
    slug: "restaurants",
    title: "Restaurants & Cafes",
    headline: "Digital menus, direct online ordering, and WhatsApp table and order alerts",
    summary:
      "Let regular customers browse your live menu, reserve tables, and place direct pickup or delivery orders without paying 30% commissions to delivery apps.",
    typicalProblems: [
      { title: "High aggregator commissions", detail: "Third-party delivery apps take a large cut even from your loyal neighbourhood regulars." },
      { title: "Slow PDF menus on phones", detail: "QR code menus that download large PDFs frustrate diners at the table." },
      { title: "Manual table reservation calls", detail: "Peak-hour phone calls interrupt staff during dinner service." },
    ],
    bundle: [
      { item: "Interactive Mobile Menu & Site", description: "Fast category-wise menu with dietary tags, photos, and instant search." },
      { item: "Direct Ordering & Razorpay UPI", description: "Pickup and local delivery checkout with instant UPI payment." },
      { item: "WhatsApp Order & Table Alerts", description: "Kitchen and manager alerts for new orders, plus customer status updates." },
    ],
    workflowDiagram: [
      { step: "01", trigger: "Guest scans QR or visits site", action: "Adds items or picks table slot", outcome: "Structured cart / reservation created" },
      { step: "02", trigger: "UPI payment via Razorpay", action: "Order verified automatically", outcome: "Instant kitchen dashboard notification" },
      { step: "03", trigger: "Order marked Ready", action: "WhatsApp status alert sent", outcome: "Customer receives pickup/dispatch update" },
      { step: "04", trigger: "Next-week repeat nudge", action: "Optional loyalty offer message", outcome: "Direct repeat orders with 0% commission" },
    ],
    panels: [
      {
        label: "Website",
        items: [
          "Interactive QR mobile menu with categories, dietary tags, photos, and search.",
          "Fast dish pages that open at the table without heavy PDF downloads.",
          "Restaurant timings, location map, and direct ordering links for regular guests.",
        ],
      },
      {
        label: "Booking and payments",
        items: [
          "Direct pickup and local delivery checkout built into your restaurant website.",
          "Instant UPI payment checkout via Razorpay with automatic order verification.",
          "Table reservation slot picker that reduces dinner-service phone interruptions.",
        ],
      },
      {
        label: "WhatsApp and automation",
        items: [
          "Kitchen and manager alerts triggered whenever a new paid order arrives.",
          "WhatsApp status message sent when the kitchen marks an order ready.",
          "Table reservation confirmation and arrival reminder sent automatically to guests.",
        ],
      },
    ],
  },
  {
    slug: "education",
    title: "Education & Coaching",
    headline: "Admission enquiry portals, course catalogues, and counsellor automation",
    summary:
      "Help students and parents explore courses, download syllabi, book counselling sessions, and pay fees online with automated WhatsApp reminders.",
    typicalProblems: [
      { title: "Unanswered admission queries", detail: "Parents enquire during admission season and wait days for a callback." },
      { title: "Manual fee & batch tracking", detail: "Batch schedules and fee receipts are managed across multiple spreadsheets." },
      { title: "Counselling session drop-offs", detail: "Prospective students miss demo classes without timely reminders." },
    ],
    bundle: [
      { item: "Course & Admission Website", description: "Structured course pages, batch timings, faculty profiles, and syllabus downloads." },
      { item: "Enquiry & Demo Class Pipeline", description: "Automated lead assignment and counsellor follow-up dashboard." },
      { item: "WhatsApp Batch & Fee Alerts", description: "Demo class links, admission confirmations, and fee instalment reminders." },
    ],
    workflowDiagram: [
      { step: "01", trigger: "Student downloads syllabus", action: "Enquiry form captures batch interest", outcome: "Lead logged in Admissions CRM" },
      { step: "02", trigger: "Instant WhatsApp flow", action: "Sends syllabus PDF and demo slot link", outcome: "Student books demo session" },
      { step: "03", trigger: "1 hour before demo class", action: "Automated WhatsApp reminder", outcome: "Higher demo class attendance" },
      { step: "04", trigger: "Enrolment and Razorpay fee payment", action: "Receipt generated automatically", outcome: "Student added to batch roster" },
    ],
    panels: [
      {
        label: "Website",
        items: [
          "Structured course pages with batch timings, faculty profiles, and syllabus downloads.",
          "Admission enquiry forms that capture student course and batch preferences.",
          "Clear fee structure and upcoming intake schedules for parents and students.",
        ],
      },
      {
        label: "Booking and payments",
        items: [
          "Demo class booking flow that assigns enquiries to an admissions counsellor.",
          "Online admission fee and instalment payment via Razorpay with automatic receipts.",
          "Admissions pipeline tracking new enquiries, demo bookings, and enrolled students.",
        ],
      },
      {
        label: "WhatsApp and automation",
        items: [
          "Automated WhatsApp message sending the syllabus PDF and demo slot link.",
          "Reminder notification sent on WhatsApp before the scheduled demo class.",
          "Fee instalment due-date alerts and payment receipt confirmations on WhatsApp.",
        ],
      },
    ],
  },
  {
    slug: "retail",
    title: "Retail & D2C Stores",
    headline: "Online storefronts with Razorpay checkout, inventory sync, and GST billing",
    summary:
      "Bring your physical retail catalogue online with variant-level stock sync, UPI checkout, automated GST invoices, and WhatsApp dispatch alerts.",
    typicalProblems: [
      { title: "Manual DM order taking", detail: "Staff spend hours confirming stock and checking payment screenshots on WhatsApp." },
      { title: "Stock discrepancies", detail: "Items sold in-store remain listed online, causing order cancellations." },
      { title: "Manual GST billing", detail: "Writing tax invoices and entering courier tracking numbers by hand slows dispatch." },
    ],
    bundle: [
      { item: "E-commerce Storefront", description: "Searchable product catalogue with categories, variants, and mobile cart." },
      { item: "Razorpay & GST Invoicing", description: "Instant UPI/card checkout with automated CGST/SGST/IGST PDF bills." },
      { item: "Inventory & Dispatch Dashboard", description: "Central stock control with WhatsApp shipping notifications." },
    ],
    workflowDiagram: [
      { step: "01", trigger: "Customer browses catalogue", action: "Selects variant and pays via UPI", outcome: "Order confirmed via Razorpay" },
      { step: "02", trigger: "Payment webhook", action: "Stock deducted and GST invoice created", outcome: "Merchant dispatch queue updated" },
      { step: "03", trigger: "Parcel packed & shipped", action: "Courier tracking link entered", outcome: "Customer gets WhatsApp tracking alert" },
      { step: "04", trigger: "Stock falls below set level", action: "Automated restock alert", outcome: "Zero overselling across channels" },
    ],
    panels: [
      {
        label: "Website",
        items: [
          "Searchable product catalogue with categories, size variants, and live stock labels.",
          "Mobile shopping cart designed for customers browsing from search and social links.",
          "Storefront product listings synced with your in-store and warehouse inventory.",
        ],
      },
      {
        label: "Booking and payments",
        items: [
          "Razorpay checkout supporting UPI, cards, and automatic payment verification.",
          "Automated GST tax invoice PDF generation with CGST, SGST, and IGST.",
          "Merchant dispatch queue deducting stock as soon as an order is paid.",
        ],
      },
      {
        label: "WhatsApp and automation",
        items: [
          "Order confirmation and GST invoice PDF sent to the buyer on WhatsApp.",
          "Courier tracking link shared automatically when the parcel is packed and shipped.",
          "Low-stock alert sent when a product variant falls below your reorder level.",
        ],
      },
    ],
    conceptProjectSlug: "retail-store-ecommerce",
  },
  {
    slug: "manufacturing",
    title: "Manufacturing & B2B",
    headline: "Product specification catalogues, dealer RFQ portals, and order tracking",
    summary:
      "Make it effortless for B2B buyers and distributors to search product specifications, submit bulk RFQ enquiries, and track order production status.",
    typicalProblems: [
      { title: "Outdated PDF product catalogues", detail: "Distributors work off old spec sheets and call to check current SKUs." },
      { title: "Slow RFQ quotation turnaround", detail: "Bulk enquiries arrive via email with missing quantity or specification details." },
      { title: "Repeated order status calls", detail: "Dealers call sales reps daily to ask if their batch has been dispatched." },
    ],
    bundle: [
      { item: "Searchable B2B Spec Catalogue", description: "Filterable product specifications, datasheets, and compliance certificates." },
      { item: "Structured RFQ & Dealer Portal", description: "Quote request carts for multiple products that capture exact quantities and delivery pin codes." },
      { item: "Order & Dispatch Dashboard", description: "Internal pipeline tracking RFQ, Quotation, Production, and Dispatched stages." },
    ],
    workflowDiagram: [
      { step: "01", trigger: "Buyer filters product specifications", action: "Adds SKUs to RFQ list", outcome: "Structured RFQ logged in B2B CRM" },
      { step: "02", trigger: "RFQ notification", action: "Sales team receives alert + specs", outcome: "Fast, accurate quotation sent" },
      { step: "03", trigger: "Order enters production", action: "Milestone updated in dashboard", outcome: "Dealer receives automated status update" },
      { step: "04", trigger: "Lorry receipt (LR) or dispatch details uploaded", action: "WhatsApp and email dispatch alert", outcome: "Fewer inbound status phone calls" },
    ],
    panels: [
      {
        label: "Website",
        items: [
          "Searchable B2B specification catalogue with datasheets and compliance certificates.",
          "Filterable SKU tables that replace outdated PDF catalogues for distributors.",
          "Structured product pages built for industrial buyers and dealer networks.",
        ],
      },
      {
        label: "Booking and payments",
        items: [
          "Multi-product RFQ cart capturing exact quantities and delivery pin codes.",
          "Dealer enquiry portal that logs structured quote requests into the B2B pipeline.",
          "Order dashboard tracking RFQ, quotation, production, and dispatched milestones.",
        ],
      },
      {
        label: "WhatsApp and automation",
        items: [
          "Sales team notification with SKU specifications sent when an RFQ arrives.",
          "Automated status update sent to the dealer when an order enters production.",
          "Dispatch alert with lorry receipt details sent on WhatsApp and email.",
        ],
      },
    ],
  },
  {
    slug: "professional-services",
    title: "Professional Services",
    headline: "Credible authority websites, consultation booking, and client intake automation",
    summary:
      "Designed for CA firms, legal practices, consultants, and agencies that need a high-trust web presence, structured appointment booking, and automated client intake.",
    typicalProblems: [
      { title: "Back-and-forth scheduling", detail: "Scheduling a 30-minute consultation takes five phone calls or emails." },
      { title: "Unprepared discovery calls", detail: "Clients book meetings without sharing their context or required documents." },
      { title: "Outdated online image", detail: "Referrals look up your firm online and find an inactive or broken website." },
    ],
    bundle: [
      { item: "Authority Website & Insights", description: "Practice area pages, partner profiles, and SEO-ready advisory articles." },
      { item: "Google Calendar & Meet Booking", description: "Real-time calendar booking synced with Google Calendar and Google Meet." },
      { item: "Automated Intake & Reminders", description: "Pre-call questionnaire and WhatsApp reminder two hours before the meeting." },
    ],
    workflowDiagram: [
      { step: "01", trigger: "Prospect reads practice page", action: "Picks consultation slot", outcome: "Calendar event & Meet link created" },
      { step: "02", trigger: "Booking confirmed", action: "Intake checklist sent on WhatsApp", outcome: "Client submits context before call" },
      { step: "03", trigger: "Two hours before meeting", action: "Automated reminder sent", outcome: "High show-up rate on consultations" },
      { step: "04", trigger: "Post-consultation", action: "Proposal and next-step summary", outcome: "Structured client onboarding" },
    ],
    panels: [
      {
        label: "Website",
        items: [
          "Credible practice area pages, partner profiles, and search-ready advisory articles.",
          "Clear service overviews built for prospective clients researching your firm online.",
          "Structured enquiry forms for accounting, legal, consulting, and advisory practices.",
        ],
      },
      {
        label: "Booking and payments",
        items: [
          "Real-time consultation calendar synced with Google Calendar and Google Meet.",
          "Automated calendar event and meeting link created when a client books.",
          "Post-consultation proposal summary and structured client onboarding checklist.",
        ],
      },
      {
        label: "WhatsApp and automation",
        items: [
          "Pre-call intake questionnaire sent on WhatsApp once a booking is confirmed.",
          "Document collection prompt so clients share context before the meeting.",
          "Automated consultation reminder sent on WhatsApp before the scheduled call.",
        ],
      },
    ],
  },
];


