"use client";

import * as React from "react";
import { Calendar, Mail } from "lucide-react";
import { HOME_FAQS, type FAQItemData } from "@/content/home";
import { BUSINESS } from "@/content/site";
import { Section } from "@/components/layout/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { FAQAccordion } from "@/components/ui/FAQAccordion";
import { WhatsAppButton } from "@/components/overlays/WhatsAppButton";
import { Reveal } from "@/components/motion/Reveal";

export interface FAQSectionProps {
  items?: FAQItemData[];
  eyebrow?: string;
  title?: string;
  description?: string;
}

/**
 * Section 4.2 #10 - FAQ Section:
 * Sticky left heading + "Still have a question?" help card paired with
 * a divider-based FAQ accordion.
 */
export function FAQSection({
  items = HOME_FAQS,
  eyebrow = "Frequently Asked Questions",
  title = "Clear answers before you commit",
  description = "Timelines, pricing, code ownership and support.",
}: FAQSectionProps = {}) {
  return (
    <Section
      className="cv-auto [--cv-height:1012px] md:[--cv-height:1091px] lg:[--cv-height:905px] border-t border-border/60 bg-surface/40"
      id="faq"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-20 items-start">
        {/* Left Column: Sticky on desktop, ordered before/after accordion on mobile */}
        <div className="contents lg:block lg:col-span-5 lg:sticky lg:top-28 lg:space-y-8">
          <div className="order-1">
            <SectionHeading
              eyebrow={eyebrow}
              title={title}
              description={description}
            />
          </div>

          <div className="order-3">
            <Card variant="default" padding="md" className="space-y-4">
              <div className="space-y-1">
                <h3 className="font-heading text-lg font-semibold text-text">
                  Still have a question?
                </h3>
                <p className="text-small text-text-muted">
                  Ask us directly. We reply within one business day.
                </p>
              </div>

              <div className="flex flex-col gap-2">
                <WhatsAppButton
                  variant="inline"
                  label="Chat on WhatsApp"
                  className="w-full justify-center"
                />

                <Button
                  href="/contact?tab=call"
                  variant="secondary"
                  size="md"
                  fullWidth
                  leftIcon={
                    <Calendar
                      strokeWidth={1.5}
                      className="h-4 w-4"
                      aria-hidden="true"
                    />
                  }
                >
                  Book a free call
                </Button>

                <a
                  href={`mailto:${BUSINESS.email}`}
                  className="inline-flex min-h-11 items-center justify-center gap-2 rounded-lg px-3 text-small text-text-muted transition-colors hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary break-all"
                >
                  <Mail
                    strokeWidth={1.5}
                    className="h-4 w-4 shrink-0"
                    aria-hidden="true"
                  />
                  <span>{BUSINESS.email}</span>
                </a>
              </div>
            </Card>
          </div>
        </div>

        <Reveal delay={0.1} className="order-2 lg:col-span-7">
          <FAQAccordion items={items} />
        </Reveal>
      </div>
    </Section>
  );
}

export default FAQSection;
