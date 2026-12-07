"use client";

import * as React from "react";
import { FINAL_CTA_CONTENT } from "@/content/home";
import { Section } from "@/components/layout/Section";
import { Button } from "@/components/ui/Button";
import { SplitHeading } from "@/components/motion/SplitHeading";
import { Reveal } from "@/components/motion/Reveal";
import { MagneticButton } from "@/components/motion/MagneticButton";

/**
 * Section 4.2 #11 - Final CTA Band:
 * "Have a business problem? Let's work out how technology can solve it." with booking button.
 */
export function CTABandSection() {
  return (
    <Section className="cv-auto [--cv-height:443px] md:[--cv-height:634px] lg:[--cv-height:655px] border-t border-border/60">
      <div className="relative overflow-hidden rounded-card border border-border bg-surface p-8 sm:p-12 md:p-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-8 space-y-4">
            <Reveal>
              <div className="inline-flex items-center gap-2.5">
                <span aria-hidden="true" className="h-px w-5 bg-primary/70 shrink-0" />
                <p className="text-xs font-medium text-text-muted">
                  Reply within one business day
                </p>
              </div>
            </Reveal>

            <SplitHeading
              text={FINAL_CTA_CONTENT.heading}
              as="h2"
              className="text-h2 block"
            />

            <Reveal delay={0.08}>
              <p className="text-body text-text-muted max-w-2xl">
                {FINAL_CTA_CONTENT.subtext}
              </p>
            </Reveal>
          </div>

          <Reveal delay={0.14} className="lg:col-span-4 flex flex-col sm:flex-row lg:flex-col gap-3 lg:items-end">
            <MagneticButton cursorLabel="Book" className="w-full sm:w-auto lg:w-full">
              <Button href={FINAL_CTA_CONTENT.primaryCta.href} variant="primary" size="lg" fullWidth withArrow>
                {FINAL_CTA_CONTENT.primaryCta.label}
              </Button>
            </MagneticButton>

            <MagneticButton className="w-full sm:w-auto lg:w-full">
              <Button href={FINAL_CTA_CONTENT.secondaryCta.href} variant="secondary" size="lg" fullWidth>
                {FINAL_CTA_CONTENT.secondaryCta.label}
              </Button>
            </MagneticButton>
          </Reveal>
        </div>
      </div>
    </Section>
  );
}

export default CTABandSection;
