export type ShowcaseData = {
  promise: string;
  points: [string, string, string];
  preview: {
    title: string;
    rows: Array<{
      title: string;
      meta: string;
      status: string;
      tone: "success" | "primary" | "gold";
    }>;
    message: { text: string; note: string };
  };
};

export const INDUSTRY_SHOWCASE: Record<string, ShowcaseData> = {
  clinics: {
    promise: "Fewer missed calls. Fewer no-shows.",
    points: ["Clinic website", "Online slot booking", "WhatsApp reminders"],
    preview: {
      title: "Sample Clinic",
      rows: [
        { title: "Dr. Rao", meta: "6:15 PM", status: "Confirmed", tone: "success" },
        { title: "Dr. Menon", meta: "5:30 PM", status: "Reminder sent", tone: "primary" },
        { title: "Physio session", meta: "Fri 10:30 AM", status: "Rescheduled", tone: "gold" },
      ],
      message: {
        text: "Reminder: your appointment is today at 6:15 PM. Tap to confirm or reschedule.",
        note: "Sent automatically 2 hours before",
      },
    },
  },
  "real-estate": {
    promise: "Every enquiry followed up in seconds.",
    points: [
      "Property listings",
      "Instant WhatsApp brochure",
      "Lead and site-visit tracker",
    ],
    preview: {
      title: "Sample Realty",
      rows: [
        { title: "3BHK Whitefield", meta: "Brochure sent", status: "New", tone: "gold" },
        { title: "Office lease", meta: "Site visit Sat 11:00 AM", status: "Visit booked", tone: "success" },
        { title: "Villa plot", meta: "Assigned to sales", status: "Follow-up", tone: "primary" },
      ],
      message: {
        text: "Thanks for your interest. Here is the floor plan and pricing sheet.",
        note: "Sent within seconds of the enquiry",
      },
    },
  },
  restaurants: {
    promise: "Direct orders, without 30% commissions.",
    points: ["Digital menu", "UPI ordering", "WhatsApp order alerts"],
    preview: {
      title: "Sample Cafe",
      rows: [
        { title: "Table 04", meta: "2 items", status: "Paid by UPI", tone: "success" },
        { title: "Pickup order", meta: "3 items", status: "Preparing", tone: "gold" },
        { title: "Table 07", meta: "Reservation 8:00 PM", status: "Confirmed", tone: "primary" },
      ],
      message: {
        text: "Your order is ready for pickup. See you soon!",
        note: "Sent when the kitchen marks it ready",
      },
    },
  },
  education: {
    promise: "More enquiries turned into admissions.",
    points: [
      "Course website",
      "Demo class booking",
      "Fee and batch reminders",
    ],
    preview: {
      title: "Sample Institute",
      rows: [
        { title: "Batch A syllabus", meta: "Enquiry received", status: "New", tone: "gold" },
        { title: "Demo class", meta: "Tomorrow 5:00 PM", status: "Booked", tone: "success" },
        { title: "Fee instalment", meta: "Due Friday", status: "Reminder sent", tone: "primary" },
      ],
      message: {
        text: "Your demo class starts in 1 hour. Join link inside.",
        note: "Sent automatically before every demo",
      },
    },
  },
  retail: {
    promise: "Sell online. Stock and GST handled.",
    points: ["Online store", "UPI checkout", "Automatic GST invoices"],
    preview: {
      title: "Sample Store",
      rows: [
        { title: "Order #882", meta: "2 items", status: "Paid", tone: "success" },
        { title: "Order #881", meta: "Courier booked", status: "Dispatched", tone: "primary" },
        { title: "Order #880", meta: "Packing", status: "Processing", tone: "gold" },
      ],
      message: {
        text: "Your order has shipped. Track it here.",
        note: "Sent when the courier is assigned",
      },
    },
  },
  manufacturing: {
    promise: "Quote faster. Fewer status calls.",
    points: ["Product catalogue", "Dealer quote requests", "Order tracking"],
    preview: {
      title: "Sample Manufacturer",
      rows: [
        { title: "RFQ 2041", meta: "12 items", status: "New request", tone: "gold" },
        { title: "Order 1187", meta: "In production", status: "On track", tone: "primary" },
        { title: "Order 1179", meta: "Dispatched", status: "Delivered soon", tone: "success" },
      ],
      message: {
        text: "Your order has been dispatched. Details attached.",
        note: "Sent to the dealer automatically",
      },
    },
  },
  "professional-services": {
    promise: "Book consultations without the back-and-forth.",
    points: [
      "Professional website",
      "Calendar and Meet booking",
      "Client intake form",
    ],
    preview: {
      title: "Sample Firm",
      rows: [
        { title: "Tax consultation", meta: "Tue 11:00 AM", status: "Confirmed", tone: "success" },
        { title: "Legal review", meta: "Wed 4:30 PM", status: "Intake sent", tone: "primary" },
        { title: "Advisory call", meta: "Thu 2:00 PM", status: "Pending", tone: "gold" },
      ],
      message: {
        text: "Your consultation is in 2 hours. Please share your documents here.",
        note: "Sent automatically before every meeting",
      },
    },
  },
};
