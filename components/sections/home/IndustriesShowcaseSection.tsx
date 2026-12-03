"use client";

import * as React from "react";
import { Check } from "lucide-react";
import { INDUSTRY_ITEMS } from "@/content/navigation";
import { Section } from "@/components/layout/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { cn } from "@/lib/utils";

/**
 * Section 4.2 #5 - Industries Showcase:
 * Tabbed and horizontal scrollable showcase with the solution bundle for each industry.
 */
export function IndustriesShowcaseSection() {
  const [selectedSlug, setSelectedSlug] = React.useState(INDUSTRY_ITEMS[0].slug);
  const activeIndustry =
    INDUSTRY_ITEMS.find((i) => i.slug === selectedSlug) ?? INDUSTRY_ITEMS[0];

  return (
    <Section id="industries">
      <div className="space-y-12 md:space-y-14">
        <SectionHeading
          eyebrow="Industry Solution Bundles"
          title="Built for how Indian small businesses work"
          description="Select your sector to see the website, booking, and automation bundle we deploy."
          action={
            <Button href="/industries" variant="secondary" size="md" withArrow>
              All 7 Industries
            </Button>
          }
        />

        {/* Segmented Industry Sector Tab Bar */}
        <div
          role="tablist"
          aria-label="Industry sectors"
          className="inline-flex flex-wrap items-center gap-2 rounded-card border border-border bg-surface-2/60 p-2"
        >
          {INDUSTRY_ITEMS.map((item) => {
            const isSelected = item.slug === selectedSlug;
            return (
              <button
                key={item.slug}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setSelectedSlug(item.slug)}
                className={cn(
                  "rounded-input border px-4 py-2 text-small font-medium transition-colors duration-200",
                  isSelected
                    ? "border-border bg-surface text-text shadow-xs"
                    : "border-transparent bg-transparent text-text-muted hover:text-text"
                )}
              >
                {item.title}
              </button>
            );
          })}
        </div>

        {/* Active Industry Detail Card - Spacious 12-col split without nested box-in-box clutter */}
        <Card
          variant="default"
          padding="lg"
          className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center hover:border-primary/40"
        >
          <div className="lg:col-span-6 space-y-5">
            <p className="font-mono text-xs font-medium text-primary">
              Recommended Sector Bundle
            </p>
            <h3 className="text-h3">{activeIndustry.title}</h3>
            <p className="text-body text-text-muted leading-relaxed">
              {activeIndustry.summary}
            </p>
            <div className="pt-3 flex flex-wrap items-center gap-3.5">
              <Button href={activeIndustry.href} variant="primary" size="md" withArrow>
                Explore {activeIndustry.title}
              </Button>
              <Button href="/contact" variant="secondary" size="md">
                Custom Scope
              </Button>
            </div>
          </div>

          <div className="lg:col-span-6 space-y-3">
            <div className="flex items-center justify-between pb-1">
              <p className="font-mono text-xs text-text-muted">
                Included Modules
              </p>
              <span className="font-mono text-xs text-text-muted tabular-nums">
                0{activeIndustry.bundle.length} Systems
              </span>
            </div>
            <ul className="space-y-3">
              {activeIndustry.bundle.map((feature, idx) => (
                <li
                  key={feature}
                  className="flex items-center justify-between rounded-input border border-border bg-surface-2/50 px-5 py-3.5 text-small font-medium text-text"
                >
                  <span className="flex items-center gap-3">
                    <Check strokeWidth={1.5} className="h-4 w-4 text-success shrink-0" />
                    <span>{feature}</span>
                  </span>
                  <span className="font-mono text-xs text-text-muted tabular-nums">
                    0{idx + 1}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </Card>
      </div>
    </Section>
  );
}

export default IndustriesShowcaseSection;
