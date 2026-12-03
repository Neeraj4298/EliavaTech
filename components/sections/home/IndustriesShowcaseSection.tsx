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
 * Section 4.2 #5 — Industries Showcase:
 * Tabbed and horizontal scrollable showcase with the solution bundle for each industry.
 */
export function IndustriesShowcaseSection() {
  const [selectedSlug, setSelectedSlug] = React.useState(INDUSTRY_ITEMS[0].slug);
  const activeIndustry =
    INDUSTRY_ITEMS.find((i) => i.slug === selectedSlug) ?? INDUSTRY_ITEMS[0];

  return (
    <Section id="industries">
      <div className="space-y-10">
        <SectionHeading
          eyebrow="Industry Solution Bundles"
          title="Built for how Indian small businesses work."
          description="Choose your sector to see the website, booking and automation bundle we build."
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
          className="inline-flex flex-wrap items-center gap-1.5 rounded-card border border-border bg-surface-2/60 p-1.5"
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
                  "rounded-input border px-3.5 py-2 text-small font-medium transition-colors duration-200",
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

        {/* Active Industry Detail Card */}
        <Card variant="default" padding="lg" className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 space-y-4">
            <p className="font-mono text-xs font-medium text-text-muted">
              Recommended Sector Bundle
            </p>
            <h3 className="text-h3">{activeIndustry.title}</h3>
            <p className="text-body text-text-muted">
              {activeIndustry.summary}
            </p>
            <div className="pt-2 flex flex-wrap items-center gap-3">
              <Button href={activeIndustry.href} variant="primary" size="md" withArrow>
                Explore {activeIndustry.title} Bundle
              </Button>
              <Button href="/contact" variant="secondary" size="md">
                Request a Custom Scope
              </Button>
            </div>
          </div>

          <div className="lg:col-span-5 space-y-3 rounded-card border border-border bg-surface-2/50 p-5">
            <div className="flex items-center justify-between">
              <p className="font-mono text-xs text-text-muted">
                Included in Bundle
              </p>
              <span className="font-mono text-xs text-text-muted tabular-nums">
                0{activeIndustry.bundle.length} Modules
              </span>
            </div>
            <ul className="space-y-2.5">
              {activeIndustry.bundle.map((feature, idx) => (
                <li
                  key={feature}
                  className="flex items-center justify-between rounded-input border border-border bg-surface px-4 py-3 text-small font-medium text-text"
                >
                  <span className="flex items-center gap-2.5">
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
