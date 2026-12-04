"use client";

import * as React from "react";
import { Calendar, FileText } from "lucide-react";
import { ContactForm } from "./ContactForm";
import { BookingEmbed } from "./BookingEmbed";
import { cn } from "@/lib/utils";

export function ContactWorkspace() {
  const [mode, setMode] = React.useState<"brief" | "call">("brief");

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
          onClick={() => setMode("brief")}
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
          onClick={() => setMode("call")}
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
        <ContactForm className="rounded-t-none border-t-0" />
      ) : (
        <BookingEmbed className="rounded-t-none border-t-0" />
      )}
    </div>
  );
}

export default ContactWorkspace;