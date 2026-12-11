import * as React from "react";
import { FINAL_CTA_CONTENT } from "@/content/home";
import { Section } from "@/components/layout/Section";
import { Button } from "@/components/ui/Button";
import { Eyebrow } from "@/components/ui/Eyebrow";

/**
 * Final CTA Band:
 * Clean 12-column conversion band with consistent primary & secondary actions.
 */
export function CTABandSection() {
  return (
    <Section className="border-t border-border/60">
      <div className="relative overflow-hidden rounded-card border border-border bg-surface p-8 sm:p-12 md:p-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-8 space-y-4">
            <Eyebrow>Reply within one business day</Eyebrow>

            <h2 className="text-h2 block text-balance">
              {FINAL_CTA_CONTENT.heading}
            </h2>

            <p className="text-body text-text-muted max-w-2xl">
              {FINAL_CTA_CONTENT.subtext}
            </p>
          </div>

          <div className="lg:col-span-4 flex flex-col sm:flex-row lg:flex-col gap-3 lg:items-end">
            <Button
              href={FINAL_CTA_CONTENT.primaryCta.href}
              variant="primary"
              size="lg"
              fullWidth
              withArrow
            >
              {FINAL_CTA_CONTENT.primaryCta.label}
            </Button>

            <Button
              href={FINAL_CTA_CONTENT.secondaryCta.href}
              variant="secondary"
              size="lg"
              fullWidth
            >
              {FINAL_CTA_CONTENT.secondaryCta.label}
            </Button>
          </div>
        </div>
      </div>
    </Section>
  );
}

export default CTABandSection;

