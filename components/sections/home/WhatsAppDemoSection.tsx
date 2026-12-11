"use client";

import * as React from "react";
import { Check } from "lucide-react";
import { Section } from "@/components/layout/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import { WhatsAppDemo } from "@/components/sections/WhatsAppDemo";
import { Reveal } from "@/components/motion/Reveal";
import { usePrefersReducedMotion } from "@/lib/motion";
import { cn } from "@/lib/utils";

const AUTOMATION_BENEFITS = [
  "Replies in seconds, 24/7",
  "Books real slots and sends reminders",
  "Saves every lead for you",
] as const;

/**
 * Section 4.2 #6 - Interactive Demo ("See automation in action"):
 * Fixed-size stage with looping WhatsApp conversation, floating outcome cards,
 * and synchronized left-column benefit indicators.
 */
export function WhatsAppDemoSection() {
  const reduced = usePrefersReducedMotion();
  const [activePoints, setActivePoints] = React.useState<number>(
    reduced ? 3 : 0
  );

  const effectiveActivePoints = reduced ? 3 : activePoints;

  return (
    <Section className="border-y border-border/60 bg-surface/40">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center lg:h-[620px]">
        <div className="lg:col-span-5 space-y-8">
          <SectionHeading
            eyebrow="See Automation in Action"
            eyebrowVariant="gold"
            title="WhatsApp messages become booked appointments"
          />

          <Reveal delay={0.1}>
            <ul className="space-y-4">
              {AUTOMATION_BENEFITS.map((point, idx) => {
                const isActive = effectiveActivePoints > idx;
                return (
                  <li
                    key={point}
                    className={cn(
                      "flex items-center gap-3.5 text-body font-medium transition-colors duration-250",
                      isActive ? "text-text" : "text-text-muted/70"
                    )}
                  >
                    <span
                      aria-hidden="true"
                      className={cn(
                        "inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full border transition-colors duration-250",
                        isActive
                          ? "border-transparent bg-success/15 text-success"
                          : "border-border bg-transparent text-transparent"
                      )}
                    >
                      <Check
                        strokeWidth={2}
                        className={cn(
                          "h-3.5 w-3.5 transition-opacity duration-250",
                          isActive ? "opacity-100" : "opacity-0"
                        )}
                      />
                    </span>
                    <span>{point}</span>
                  </li>
                );
              })}
            </ul>
          </Reveal>

          <Reveal delay={0.16}>
            <div className="pt-1">
              <Button
                href="/services/integrations-automation"
                variant="primary"
                size="md"
                withArrow
                className="w-full lg:w-auto"
              >
                Explore Integrations &amp; AI
              </Button>
            </div>
          </Reveal>
        </div>

        <Reveal delay={0.12} className="lg:col-span-7 lg:h-full">
          <WhatsAppDemo onActivePointsChange={setActivePoints} />
        </Reveal>
      </div>
    </Section>
  );
}

export default WhatsAppDemoSection;
