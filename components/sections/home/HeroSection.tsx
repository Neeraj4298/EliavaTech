"use client";

import * as React from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowRight,
  CalendarCheck,
  Check,
  FileText,
  Globe,
  MessageCircle,
  Plug,
  Server,
} from "lucide-react";
import { HERO_CONTENT } from "@/content/home";
import { Button } from "@/components/ui/Button";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { EASE_STANDARD, usePrefersReducedMotion } from "@/lib/motion";
import { cn } from "@/lib/utils";

type HeroTabId = "booking" | "store" | "crm";

interface HeroWorkflowTab {
  id: HeroTabId;
  label: string;
  serviceTag: string;
  headline: string;
  steps: Array<{
    channel: string;
    event: string;
    detail: string;
    status: string;
    tone: "primary" | "success" | "gold";
  }>;
  summaryLeft: string;
  summaryRight: string;
  href: string;
}

const HERO_WORKFLOW_TABS: readonly HeroWorkflowTab[] = [
  {
    id: "booking",
    label: "Website + WhatsApp Booking",
    serviceTag: "01 Build · 03 Connect",
    headline: "CarePlus Clinic — Patient appointment & reminder pipeline",
    steps: [
      {
        channel: "Website Slot Picker",
        event: "Priya Nair selects Dr. Rao · Tomorrow, 6:15 PM",
        detail: "Mobile-first booking form reserves the slot in real time",
        status: "Slot reserved",
        tone: "primary",
      },
      {
        channel: "WhatsApp Automation",
        event: "Instant confirmation + clinic Google Maps pin sent",
        detail: "Automated reminder scheduled 2 hours before appointment",
        status: "WhatsApp sent",
        tone: "success",
      },
      {
        channel: "Front-Desk Schedule",
        event: "Reception day-sheet & Google Calendar updated",
        detail: "Zero phone calls needed; 1-tap reschedule handled automatically",
        status: "Synced",
        tone: "success",
      },
    ],
    summaryLeft: "Typical launch: 2 to 3 weeks · From ₹9,999",
    summaryRight: "Try the Clinic concept demo",
    href: "/work/clinic-booking-system",
  },
  {
    id: "store",
    label: "Online Store + GST Billing",
    serviceTag: "01 Build · 03 Connect",
    headline: "Indigo Handloom Store — Direct UPI checkout & GST invoice flow",
    steps: [
      {
        channel: "D2C Storefront",
        event: "Customer selects Handloom Kurta (Size M × 2)",
        detail: "Live variant stock checked across store and warehouse",
        status: "In stock (14)",
        tone: "primary",
      },
      {
        channel: "Razorpay Checkout",
        event: "₹3,358 paid via UPI (GPay / PhonePe)",
        detail: "Payment webhook verified automatically; stock deducted (-2)",
        status: "UPI verified",
        tone: "success",
      },
      {
        channel: "GST & Dispatch",
        event: "Tax invoice PDF (HSN 6205 · 12% GST) sent on WhatsApp",
        detail: "Order added to merchant dispatch queue with tracking alert",
        status: "Invoice ready",
        tone: "success",
      },
    ],
    summaryLeft: "Online store tier: From ₹34,999 · 0% marketplace commission",
    summaryRight: "Try the E-commerce concept demo",
    href: "/work/retail-store-ecommerce",
  },
  {
    id: "crm",
    label: "Custom Lead & Sales CRM",
    serviceTag: "02 Build · 03 Connect",
    headline: "Skyline Realty — Enquiry capture, brochure bot & site-visit CRM",
    steps: [
      {
        channel: "Property Portal Form",
        event: "Buyer requests 3BHK Whitefield floor plan & pricing",
        detail: "Lead #L-104 created in PostgreSQL CRM and assigned to sales rep",
        status: "Lead #L-104",
        tone: "gold",
      },
      {
        channel: "WhatsApp Brochure Bot",
        event: "Verified PDF floor plan delivered in 5 seconds",
        detail: "Interactive prompt offers Saturday 11:00 AM site-visit slot",
        status: "Brochure sent",
        tone: "primary",
      },
      {
        channel: "Sales Pipeline Board",
        event: "Stage moved to Site Visit Booked · Follow-up reminder set",
        detail: "Full conversation and visit history visible to management",
        status: "Visit booked",
        tone: "success",
      },
    ],
    summaryLeft: "Custom CRM / Dashboard: From ₹49,999 · No per-user monthly fee",
    summaryRight: "Try the Real Estate CRM demo",
    href: "/work/real-estate-lead-crm",
  },
];

const TONE_DOT: Record<"primary" | "success" | "gold", string> = {
  primary: "bg-primary",
  success: "bg-success",
  gold: "bg-gold",
};

const STEP_ICONS = [Globe, MessageCircle, CalendarCheck] as const;

const TRUST_COMMITMENTS = [
  { icon: FileText, text: "Written scope & fixed price before we start" },
  { icon: Server, text: "You own your domain, hosting & code accounts" },
  { icon: Plug, text: "Works with your new or existing systems" },
] as const;

export function HeroSection() {
  const [activeTabId, setActiveTabId] = React.useState<HeroTabId>("booking");
  const [hoverPaused, setHoverPaused] = React.useState(false);
  const prefersReducedMotion = usePrefersReducedMotion();
  const tabRefs = React.useRef<(HTMLButtonElement | null)[]>([]);

  const selectedIndex = Math.max(
    0,
    HERO_WORKFLOW_TABS.findIndex((t) => t.id === activeTabId)
  );
  const activeTab =
    HERO_WORKFLOW_TABS[selectedIndex] ?? HERO_WORKFLOW_TABS[0];

  React.useEffect(() => {
    if (prefersReducedMotion || hoverPaused) return;
    const timer = window.setInterval(() => {
      setActiveTabId((prev) => {
        const idx = HERO_WORKFLOW_TABS.findIndex((t) => t.id === prev);
        const nextIdx = (idx + 1) % HERO_WORKFLOW_TABS.length;
        return HERO_WORKFLOW_TABS[nextIdx].id;
      });
    }, 6500);
    return () => window.clearInterval(timer);
  }, [prefersReducedMotion, hoverPaused]);

  const handleKeyDown = (
    e: React.KeyboardEvent<HTMLButtonElement>,
    idx: number
  ) => {
    const count = HERO_WORKFLOW_TABS.length;
    if (e.key === "ArrowRight" || e.key === "ArrowDown") {
      e.preventDefault();
      const next = (idx + 1) % count;
      setActiveTabId(HERO_WORKFLOW_TABS[next].id);
      tabRefs.current[next]?.focus();
    } else if (e.key === "ArrowLeft" || e.key === "ArrowUp") {
      e.preventDefault();
      const prev = (idx - 1 + count) % count;
      setActiveTabId(HERO_WORKFLOW_TABS[prev].id);
      tabRefs.current[prev]?.focus();
    } else if (e.key === "Home") {
      e.preventDefault();
      setActiveTabId(HERO_WORKFLOW_TABS[0].id);
      tabRefs.current[0]?.focus();
    } else if (e.key === "End") {
      e.preventDefault();
      setActiveTabId(HERO_WORKFLOW_TABS[count - 1].id);
      tabRefs.current[count - 1]?.focus();
    }
  };

  return (
    <section className="relative overflow-hidden border-b border-border/70 bg-bg pt-12 md:pt-20 pb-14 md:pb-20">
      <div className="container-max relative z-10 space-y-12 md:space-y-14">
        <div className="mx-auto max-w-3xl text-center space-y-5">
          <div className="flex justify-center">
            <Eyebrow align="center">{HERO_CONTENT.label}</Eyebrow>
          </div>

          <h1 className="text-h1 text-balance text-center block">
            {HERO_CONTENT.title}
          </h1>

          <p className="text-body text-text-muted max-w-2xl mx-auto">
            {HERO_CONTENT.subtext}
          </p>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3 pt-1">
            <Button
              href={HERO_CONTENT.primaryCta.href}
              variant="primary"
              size="lg"
              withArrow
              className="w-full sm:w-auto"
            >
              {HERO_CONTENT.primaryCta.label}
            </Button>

            <Button
              href="/pricing"
              variant="secondary"
              size="lg"
              className="w-full sm:w-auto"
            >
              View Founding Pricing
            </Button>
          </div>

          <ul className="pt-2 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs text-text-muted">
            {TRUST_COMMITMENTS.map((item) => {
              const Icon = item.icon;
              return (
                <li key={item.text} className="inline-flex items-center gap-1.5">
                  <Icon
                    strokeWidth={1.5}
                    aria-hidden="true"
                    className="h-3.5 w-3.5 shrink-0 text-primary"
                  />
                  <span>{item.text}</span>
                </li>
              );
            })}
          </ul>
        </div>

        <div
          onMouseEnter={() => setHoverPaused(true)}
          onMouseLeave={() => setHoverPaused(false)}
          onFocusCapture={() => setHoverPaused(true)}
          onBlurCapture={() => setHoverPaused(false)}
          className="mx-auto max-w-5xl rounded-card border border-border bg-surface overflow-hidden"
        >
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 border-b border-border bg-surface-2/60 px-4 py-3 sm:px-6">
            <div className="flex items-center gap-2 text-xs text-text-muted">
              <span className="inline-flex items-center rounded-md border border-border bg-surface px-2.5 py-0.5 font-medium text-text">
                Concept workflow preview
              </span>
              <span className="hidden sm:inline">·</span>
              <span className="hidden sm:inline font-mono tabular-nums">
                {activeTab.serviceTag}
              </span>
            </div>

            <div
              role="tablist"
              aria-label="Example business workflows"
              className="flex items-center gap-1 overflow-x-auto no-scrollbar rounded-lg border border-border bg-surface p-1"
            >
              {HERO_WORKFLOW_TABS.map((tab, idx) => {
                const isSelected = tab.id === activeTab.id;
                return (
                  <button
                    key={tab.id}
                    ref={(el) => {
                      tabRefs.current[idx] = el;
                    }}
                    type="button"
                    role="tab"
                    id={`hero-wf-tab-${tab.id}`}
                    aria-selected={isSelected}
                    aria-controls={`hero-wf-panel-${tab.id}`}
                    tabIndex={isSelected ? 0 : -1}
                    onClick={() => setActiveTabId(tab.id)}
                    onKeyDown={(e) => handleKeyDown(e, idx)}
                    className={cn(
                      "relative shrink-0 rounded-md px-3 py-1.5 text-xs font-medium whitespace-nowrap transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary",
                      isSelected
                        ? "text-on-primary"
                        : "text-text-muted hover:text-text"
                    )}
                  >
                    {isSelected && (
                      <motion.span
                        layoutId="hero-wf-active-pill"
                        transition={{
                          duration: prefersReducedMotion ? 0 : 0.25,
                          ease: EASE_STANDARD,
                        }}
                        className="absolute inset-0 rounded-md bg-primary"
                      />
                    )}
                    <span className="relative z-10">{tab.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={activeTab.id}
              id={`hero-wf-panel-${activeTab.id}`}
              role="tabpanel"
              aria-labelledby={`hero-wf-tab-${activeTab.id}`}
              initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: -4 }}
              transition={{
                duration: prefersReducedMotion ? 0 : 0.22,
                ease: EASE_STANDARD,
              }}
              className="p-5 sm:p-8 space-y-6"
            >
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h2 className="font-heading text-lg sm:text-xl font-semibold text-text">
                {activeTab.headline}
              </h2>
              <span className="inline-flex items-center gap-1.5 text-xs font-medium text-success">
                <Check strokeWidth={2} className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Automated end-to-end</span>
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {activeTab.steps.map((step, idx) => {
                const StepIcon = STEP_ICONS[idx] ?? Globe;
                return (
                  <div
                    key={step.channel}
                    className="flex flex-col justify-between gap-4 rounded-card border border-border bg-surface-2/40 p-4 sm:p-5"
                  >
                    <div className="space-y-3">
                      <div className="flex items-center justify-between gap-2">
                        <span className="inline-flex items-center gap-2 text-xs font-medium text-text-muted">
                          <span className="font-mono tabular-nums">
                            0{idx + 1}
                          </span>
                          <span>·</span>
                          <span>{step.channel}</span>
                        </span>
                        <StepIcon
                          strokeWidth={1.5}
                          aria-hidden="true"
                          className="h-4 w-4 shrink-0 text-primary"
                        />
                      </div>

                      <p className="font-heading text-small font-semibold text-text leading-snug">
                        {step.event}
                      </p>

                      <p className="text-xs text-text-muted leading-relaxed">
                        {step.detail}
                      </p>
                    </div>

                    <div className="border-t border-border/60 pt-3 flex items-center justify-between text-xs">
                      <span className="text-text-muted">Status</span>
                      <span className="inline-flex items-center gap-1.5 font-medium text-text">
                        <span
                          aria-hidden="true"
                          className={cn(
                            "h-1.5 w-1.5 rounded-full shrink-0",
                            TONE_DOT[step.tone]
                          )}
                        />
                        <span>{step.status}</span>
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4 border-t border-border pt-4 text-xs">
              <p className="font-mono text-text-muted tabular-nums">
                {activeTab.summaryLeft}
              </p>

              <Link
                href={activeTab.href}
                className="group inline-flex items-center gap-1.5 text-small font-medium text-primary hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-xs"
              >
                <span>{activeTab.summaryRight}</span>
                <ArrowRight
                  strokeWidth={1.5}
                  aria-hidden="true"
                  className="h-4 w-4 shrink-0 transition-transform duration-150 group-hover:translate-x-1"
                />
              </Link>
            </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}

export default HeroSection;
