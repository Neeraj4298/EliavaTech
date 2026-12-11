"use client";

import * as React from "react";
import { useSearchParams } from "next/navigation";
import { Calendar, FileText } from "lucide-react";
import { SERVICE_OPTIONS } from "@/lib/contact-schema";
import { usePrefersReducedMotion } from "@/lib/motion";
import { ContactForm } from "./ContactForm";
import { BookingEmbed } from "./BookingEmbed";
import { cn } from "@/lib/utils";

export interface BookingPrefill {
  name?: string;
  email?: string;
  service?: string;
}

const LEGACY_SERVICE_PARAM_MAP: Record<string, string> = {
  ecommerce: "web-development",
  "whatsapp-ai-automation": "integrations-automation",
  "cloud-support": "ongoing-support",
};

function getValidServiceParam(raw: string | null): string | undefined {
  if (!raw) return undefined;
  const normalized = LEGACY_SERVICE_PARAM_MAP[raw] ?? raw;
  const match = SERVICE_OPTIONS.find((opt) => opt.value === normalized);
  return match ? match.value : undefined;
}

export function ContactWorkspace() {
  const prefersReducedMotion = usePrefersReducedMotion();
  const searchParams = useSearchParams();
  const tabParam = searchParams.get("tab");
  const serviceParam = getValidServiceParam(searchParams.get("service"));

  const [manualMode, setManualMode] = React.useState<"brief" | "call" | null>(
    null
  );
  const [bookingPrefill, setBookingPrefill] = React.useState<
    BookingPrefill | undefined
  >(undefined);

  const mode: "brief" | "call" =
    manualMode ?? (tabParam === "call" ? "call" : "brief");

  const effectivePrefill = React.useMemo<BookingPrefill | undefined>(() => {
    if (!bookingPrefill && !serviceParam) return undefined;
    return {
      service: serviceParam,
      ...bookingPrefill,
    };
  }, [bookingPrefill, serviceParam]);

  const updateTabUrl = (nextMode: "brief" | "call") => {
    if (typeof window === "undefined") return;
    try {
      const url = new URL(window.location.href);
      if (nextMode === "call") {
        url.searchParams.set("tab", "call");
      } else {
        url.searchParams.delete("tab");
      }
      window.history.replaceState(
        null,
        "",
        `${url.pathname}${url.search}${url.hash}`
      );
    } catch {
      // ignore URL update error
    }
  };

  const handleSelectMode = (nextMode: "brief" | "call") => {
    setManualMode(nextMode);
    updateTabUrl(nextMode);
  };

  const handleBookFromBriefSuccess = (prefill: {
    name: string;
    email: string;
    service: string;
  }) => {
    setBookingPrefill(prefill);
    setManualMode("call");
    updateTabUrl("call");
  };

  const isCall = mode === "call";

  return (
    <div className="w-full space-y-4">
      <div
        role="tablist"
        aria-label="Contact method"
        className="relative grid grid-cols-2 items-center rounded-card border border-border bg-surface-2/60 p-1 text-small font-medium"
      >
        <span
          aria-hidden="true"
          className={cn(
            "pointer-events-none absolute inset-y-1 left-1 w-[calc(50%-4px)] rounded-lg border border-border bg-surface transition-transform",
            prefersReducedMotion
              ? "duration-0"
              : "duration-400 ease-[cubic-bezier(0.22,1,0.36,1)]",
            isCall ? "translate-x-full" : "translate-x-0"
          )}
        />
        <button
          type="button"
          role="tab"
          aria-selected={!isCall}
          onClick={() => handleSelectMode("brief")}
          className={cn(
            "relative z-10 inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-lg px-3 py-2 text-xs sm:text-small font-medium transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary",
            !isCall ? "text-text" : "text-text-muted hover:text-text"
          )}
        >
          <FileText
            strokeWidth={1.5}
            aria-hidden="true"
            className={cn(
              "h-4 w-4 shrink-0",
              !isCall ? "text-primary" : "text-text-muted"
            )}
          />
          <span>Send a Project Brief</span>
        </button>

        <button
          type="button"
          role="tab"
          aria-selected={isCall}
          onClick={() => handleSelectMode("call")}
          className={cn(
            "relative z-10 inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-lg px-3 py-2 text-xs sm:text-small font-medium transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary",
            isCall ? "text-text" : "text-text-muted hover:text-text"
          )}
        >
          <Calendar
            strokeWidth={1.5}
            aria-hidden="true"
            className={cn(
              "h-4 w-4 shrink-0",
              isCall ? "text-primary" : "text-text-muted"
            )}
          />
          <span>Schedule a 30-Min Call</span>
        </button>
      </div>

      {mode === "brief" ? (
        <ContactForm
          key={`brief-${serviceParam ?? "none"}`}
          initialService={serviceParam}
          onBookDiscoveryCall={handleBookFromBriefSuccess}
        />
      ) : (
        <BookingEmbed
          key={`call-${effectivePrefill?.email ?? ""}-${effectivePrefill?.service ?? ""}`}
          prefill={effectivePrefill}
        />
      )}
    </div>
  );
}

export default ContactWorkspace;