"use client";

import * as React from "react";
import { Calendar, FileText } from "lucide-react";
import { ContactForm } from "./ContactForm";
import { BookingEmbed } from "./BookingEmbed";
import { cn } from "@/lib/utils";

export function ContactWorkspace() {
  const [mode, setMode] = React.useState<"brief" | "call">("brief");

  return (
    <div className="space-y-6">
      <div
        role="tablist"
        aria-label="Contact method"
        className="inline-flex flex-wrap items-center gap-1.5 rounded-card border border-border bg-surface-2/70 p-1.5"
      >
        <button
          type="button"
          role="tab"
          aria-selected={mode === "brief"}
          onClick={() => setMode("brief")}
          className={cn(
            "inline-flex items-center gap-2 rounded-input border px-4 py-2 text-small font-medium transition-colors",
            mode === "brief"
              ? "border-border bg-surface text-text shadow-xs"
              : "border-transparent bg-transparent text-text-muted hover:text-text"
          )}
        >
          <FileText strokeWidth={1.5} className="h-4 w-4 text-primary" />
          <span>Send a Project Brief</span>
        </button>

        <button
          type="button"
          role="tab"
          aria-selected={mode === "call"}
          onClick={() => setMode("call")}
          className={cn(
            "inline-flex items-center gap-2 rounded-input border px-4 py-2 text-small font-medium transition-colors",
            mode === "call"
              ? "border-border bg-surface text-text shadow-xs"
              : "border-transparent bg-transparent text-text-muted hover:text-text"
          )}
        >
          <Calendar strokeWidth={1.5} className="h-4 w-4 text-primary" />
          <span>Schedule a 30-Min Discovery Call</span>
        </button>
      </div>

      {mode === "brief" ? <ContactForm /> : <BookingEmbed />}
    </div>
  );
}

export default ContactWorkspace;