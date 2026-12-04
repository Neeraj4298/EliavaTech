"use client";

import * as React from "react";
import { useSearchParams } from "next/navigation";
import { Calendar, FileText } from "lucide-react";
import { SERVICE_OPTIONS } from "@/lib/contact-schema";
import { ContactForm } from "./ContactForm";
import { BookingEmbed } from "./BookingEmbed";
import { cn } from "@/lib/utils";

export interface BookingPrefill {
  name?: string;
  email?: string;
  service?: string;
}

function getValidServiceParam(raw: string | null): string | undefined {
  if (!raw) return undefined;
  const match = SERVICE_OPTIONS.find((opt) => opt.value === raw);
  return match ? match.value : undefined;
}

export function ContactWorkspace() {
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
      window.history.replaceState(null, "", `${url.pathname}${url.search}${url.hash}`);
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

  return (
    <div className="w-full">
      <div
        role="tablist"
        aria-label="Contact method"
        className="grid grid-cols-1 sm:grid-cols-2 rounded-t-card border border-border bg-surface-2/60 overflow-hidden"
      >
        <button
          type="button"
          role="tab"
          aria-selected={mode === "brief"}
          onClick={() => handleSelectMode("brief")}
          className={cn(
            "inline-flex h-12 w-full items-center justify-center gap-2 border-b-2 px-4 text-small font-medium transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-primary",
            mode === "brief"
              ? "border-primary bg-surface text-text"
              : "border-transparent bg-transparent text-text-muted hover:bg-surface/60 hover:text-text"
          )}
        >
          <FileText
            strokeWidth={1.5}
            className={cn(
              "h-4 w-4 shrink-0",
              mode === "brief" ? "text-primary" : "text-text-muted"
            )}
          />
          <span>Send a Project Brief</span>
        </button>

        <button
          type="button"
          role="tab"
          aria-selected={mode === "call"}
          onClick={() => handleSelectMode("call")}
          className={cn(
            "inline-flex h-12 w-full items-center justify-center gap-2 border-t border-border sm:border-t-0 sm:border-l border-b-2 px-4 text-small font-medium transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-primary",
            mode === "call"
              ? "border-b-primary bg-surface text-text"
              : "border-b-transparent bg-transparent text-text-muted hover:bg-surface/60 hover:text-text"
          )}
        >
          <Calendar
            strokeWidth={1.5}
            className={cn(
              "h-4 w-4 shrink-0",
              mode === "call" ? "text-primary" : "text-text-muted"
            )}
          />
          <span>Schedule a 30-Min Discovery Call</span>
        </button>
      </div>

      {mode === "brief" ? (
        <ContactForm
          key={`brief-${serviceParam ?? "none"}`}
          className="rounded-t-none border-t-0"
          initialService={serviceParam}
          onBookDiscoveryCall={handleBookFromBriefSuccess}
        />
      ) : (
        <BookingEmbed
          key={`call-${effectivePrefill?.email ?? ""}-${effectivePrefill?.service ?? ""}`}
          className="rounded-t-none border-t-0"
          prefill={effectivePrefill}
        />
      )}
    </div>
  );
}

export default ContactWorkspace;