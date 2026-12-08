"use client";

import * as React from "react";
import { motion } from "framer-motion";
import { Check, RefreshCw } from "lucide-react";
import { DeviceMockup } from "@/components/ui/DeviceMockup";
import {
  EASE_STANDARD,
  MOTION_DURATION,
  usePrefersReducedMotion,
} from "@/lib/motion";
import { cn } from "@/lib/utils";

export type DashboardTab = "leads" | "appointments" | "orders";

type StageTone = "success" | "primary" | "gold";

interface MockRecord {
  id: string;
  title: string;
  channel: string;
  stage: string;
  stageTone: StageTone;
  meta: string;
}

const DOT_TONE: Record<StageTone, string> = {
  success: "bg-success",
  primary: "bg-primary",
  gold: "bg-gold",
};

const RECORDS: Record<DashboardTab, MockRecord[]> = {
  leads: [
    {
      id: "L-104",
      title: "3BHK Floor Plan, Whitefield",
      channel: "WhatsApp Bot",
      stage: "Site Visit Booked",
      stageTone: "success",
      meta: "Brochure PDF sent, Sat 11:00 AM",
    },
    {
      id: "L-103",
      title: "Office Lease, Indiranagar",
      channel: "Website Form",
      stage: "Brochure Sent",
      stageTone: "primary",
      meta: "Assigned to Sales Desk, 14m ago",
    },
    {
      id: "L-102",
      title: "2BHK Villa Plot, Sarjapur",
      channel: "WhatsApp Bot",
      stage: "New Enquiry",
      stageTone: "gold",
      meta: "Budget qualified, awaiting slot",
    },
  ],
  appointments: [
    {
      id: "A-209",
      title: "Dr. Rao, Dental Checkup",
      channel: "Online Booking",
      stage: "Confirmed",
      stageTone: "success",
      meta: "Tomorrow 6:15 PM, reminder set for two hours before",
    },
    {
      id: "A-208",
      title: "Dr. Menon, Consultation",
      channel: "WhatsApp Flow",
      stage: "Reminder Sent",
      stageTone: "primary",
      meta: "Today 5:30 PM, location pin sent",
    },
    {
      id: "A-207",
      title: "Physiotherapy Session",
      channel: "Front Desk",
      stage: "Rescheduled",
      stageTone: "gold",
      meta: "Moved to Fri 10:30 AM via WhatsApp",
    },
  ],
  orders: [
    {
      id: "ORD-882",
      title: "Handloom Kurta, Size M (x2)",
      channel: "Razorpay UPI",
      stage: "GST Invoice Ready",
      stageTone: "success",
      meta: "₹3,498 paid, stock synced (-2)",
    },
    {
      id: "ORD-881",
      title: "Brass Corporate Gift Box",
      channel: "Store Checkout",
      stage: "Dispatched",
      stageTone: "primary",
      meta: "Tracking link sent on WhatsApp, ₹12,400",
    },
    {
      id: "ORD-880",
      title: "Organic Spice Assortment",
      channel: "Razorpay Card",
      stage: "Packing",
      stageTone: "gold",
      meta: "HSN 0910, CGST/SGST calculated",
    },
  ],
};

export interface DashboardPreviewProps {
  initialTab?: DashboardTab;
  title?: string;
  url?: string;
  className?: string;
}

export function DashboardPreview({
  initialTab = "leads",
  title = "Concept CRM",
  url = "portal.eliavatech.app/dashboard",
  className,
}: DashboardPreviewProps) {
  const [tab, setTab] = React.useState<DashboardTab>(initialTab);
  const reduced = usePrefersReducedMotion();
  const records = RECORDS[tab];

  return (
    <DeviceMockup type="browser" url={url} title={title} className={className}>
      <div className="space-y-3 p-1">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border pb-2.5">
          <div className="inline-flex flex-wrap items-center gap-1 rounded-input border border-border bg-surface-2/80 p-1" role="tablist" aria-label="Dashboard module">
            {(
              [
                { id: "leads", label: "Lead CRM" },
                { id: "appointments", label: "Clinic Bookings" },
                { id: "orders", label: "E-commerce and GST" },
              ] as const
            ).map((t) => (
              <button
                key={t.id}
                type="button"
                role="tab"
                aria-selected={tab === t.id}
                onClick={() => setTab(t.id)}
                className={cn(
                  "rounded-md border px-2.5 py-1 text-xs font-medium transition-colors",
                  tab === t.id
                    ? "border-border/80 bg-surface text-text"
                    : "border-transparent bg-transparent text-text-muted hover:text-text"
                )}
              >
                {t.label}
              </button>
            ))}
          </div>
          <span className="inline-flex items-center gap-1 text-xs text-success">
            <RefreshCw strokeWidth={1.5} className="h-3 w-3" />
            <span>n8n + PostgreSQL</span>
          </span>
        </div>

        <div className="divide-y divide-border rounded-lg border border-border bg-surface px-3.5">
          {records.map((rec, idx) => (
            <motion.div
              key={rec.id}
              initial={reduced ? { opacity: 1 } : { opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: MOTION_DURATION.base,
                delay: idx * 0.05,
                ease: EASE_STANDARD,
              }}
              className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 py-3"
            >
              <div>
                <div className="flex items-center gap-2">
                  <span className="font-mono text-xs font-medium text-text-muted tabular-nums">
                    {rec.id}
                  </span>
                  <span className="font-heading text-small font-semibold text-text">
                    {rec.title}
                  </span>
                </div>
                <p className="mt-0.5 text-xs text-text-muted">{rec.meta}</p>
              </div>
              <div className="flex items-center gap-3 text-xs">
                <span className="text-text-muted">{rec.channel}</span>
                <span className="inline-flex items-center gap-1.5 font-medium text-text">
                  <span
                    aria-hidden="true"
                    className={cn(
                      "h-1.5 w-1.5 rounded-full shrink-0",
                      DOT_TONE[rec.stageTone]
                    )}
                  />
                  <span>{rec.stage}</span>
                </span>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="flex items-center justify-between pt-1 text-xs text-text-muted">
          <span className="inline-flex items-center gap-1.5">
            <Check strokeWidth={1.75} className="h-3.5 w-3.5 text-primary" />
            <span>Concept project preview</span>
          </span>
          <span>Live activity feed</span>
        </div>
      </div>
    </DeviceMockup>
  );
}

export default DashboardPreview;
