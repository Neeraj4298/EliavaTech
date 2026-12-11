"use client";

import * as React from "react";
import { RotateCcw, ArrowLeft } from "lucide-react";
import { Section } from "@/components/layout/Section";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Button } from "@/components/ui/Button";
import { BUSINESS } from "@/content/site";

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  React.useEffect(() => {
    console.error("[app/error.tsx] Unhandled route error:", error);
  }, [error]);

  return (
    <Section className="bg-bg py-20 md:py-28">
      <div className="max-w-2xl space-y-6">
        <Eyebrow>Unexpected Error</Eyebrow>
        <h1 className="text-h1 block text-balance">
          Something went wrong while loading this page
        </h1>
        <p className="text-body text-text-muted leading-relaxed">
          Please try reloading the section below. If the problem continues,
          reach us directly at{" "}
          <a
            href={`mailto:${BUSINESS.email}`}
            className="font-medium text-primary underline underline-offset-2"
          >
            {BUSINESS.email}
          </a>{" "}
          or on WhatsApp at{" "}
          <span className="font-medium text-text">{BUSINESS.phoneDisplay}</span>
          .
        </p>

        <div className="flex flex-wrap items-center gap-3 pt-2">
          <Button
            type="button"
            variant="primary"
            size="md"
            onClick={() => reset()}
            leftIcon={<RotateCcw strokeWidth={1.5} className="h-4 w-4" />}
          >
            Try Again
          </Button>
          <Button
            href="/"
            variant="secondary"
            size="md"
            leftIcon={<ArrowLeft strokeWidth={1.5} className="h-4 w-4" />}
          >
            Back to Home
          </Button>
          <Button href="/contact" variant="ghost" size="md" withArrow>
            Contact Support
          </Button>
        </div>
      </div>
    </Section>
  );
}
