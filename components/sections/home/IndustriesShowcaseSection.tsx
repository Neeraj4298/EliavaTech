"use client";

import * as React from "react";
import {
  Check,
  ChevronRight,
  Stethoscope,
  Building2,
  UtensilsCrossed,
  GraduationCap,
  Store,
  Factory,
  Briefcase,
} from "lucide-react";
import { INDUSTRY_ITEMS } from "@/content/navigation";
import { Section } from "@/components/layout/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { cn } from "@/lib/utils";

const INDUSTRY_ICONS: Record<
  string,
  React.ComponentType<{ className?: string; strokeWidth?: number }>
> = {
  clinics: Stethoscope,
  "real-estate": Building2,
  restaurants: UtensilsCrossed,
  education: GraduationCap,
  retail: Store,
  manufacturing: Factory,
  "professional-services": Briefcase,
};

export function IndustriesShowcaseSection() {
  const [selectedSlug, setSelectedSlug] = React.useState(INDUSTRY_ITEMS[0].slug);
  const tabRefs = React.useRef<(HTMLButtonElement | null)[]>([]);

  const selectedIndex = Math.max(
    0,
    INDUSTRY_ITEMS.findIndex((i) => i.slug === selectedSlug)
  );
  const activeIndustry = INDUSTRY_ITEMS[selectedIndex] ?? INDUSTRY_ITEMS[0];
  const ActiveIcon = INDUSTRY_ICONS[activeIndustry.slug] ?? Briefcase;

  const handleKeyDown = (
    e: React.KeyboardEvent<HTMLButtonElement>,
    idx: number
  ) => {
    const count = INDUSTRY_ITEMS.length;
    if (e.key === "ArrowDown" || e.key === "ArrowRight") {
      e.preventDefault();
      const next = (idx + 1) % count;
      setSelectedSlug(INDUSTRY_ITEMS[next].slug);
      tabRefs.current[next]?.focus();
    } else if (e.key === "ArrowUp" || e.key === "ArrowLeft") {
      e.preventDefault();
      const prev = (idx - 1 + count) % count;
      setSelectedSlug(INDUSTRY_ITEMS[prev].slug);
      tabRefs.current[prev]?.focus();
    } else if (e.key === "Home") {
      e.preventDefault();
      setSelectedSlug(INDUSTRY_ITEMS[0].slug);
      tabRefs.current[0]?.focus();
    } else if (e.key === "End") {
      e.preventDefault();
      setSelectedSlug(INDUSTRY_ITEMS[count - 1].slug);
      tabRefs.current[count - 1]?.focus();
    }
  };

  return (
    <Section id="industries">
      <div className="space-y-10 md:space-y-12">
        <SectionHeading
          eyebrow="Industry Solution Bundles"
          title="Built for how Indian small businesses work"
          description="Select your sector on the left to see the website, booking, and automation bundle we deploy."
          action={
            <Button href="/industries" variant="secondary" size="md" withArrow>
              All 7 Industries
            </Button>
          }
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
          {/* Left Column: Industry Selector List */}
          <div
            role="tablist"
            aria-label="Industry sectors"
            aria-orientation="vertical"
            className="lg:col-span-5 flex lg:flex-col gap-2 overflow-x-auto lg:overflow-visible pb-2 lg:pb-0 rounded-card border border-border bg-surface-2/40 p-2"
          >
            {INDUSTRY_ITEMS.map((item, idx) => {
              const isSelected = item.slug === selectedSlug;
              const IconComp = INDUSTRY_ICONS[item.slug] ?? Briefcase;

              return (
                <button
                  key={item.slug}
                  ref={(el) => {
                    tabRefs.current[idx] = el;
                  }}
                  type="button"
                  role="tab"
                  id={`industry-tab-${item.slug}`}
                  aria-selected={isSelected}
                  aria-controls={`industry-panel-${item.slug}`}
                  tabIndex={isSelected ? 0 : -1}
                  onClick={() => setSelectedSlug(item.slug)}
                  onKeyDown={(e) => handleKeyDown(e, idx)}
                  className={cn(
                    "group flex shrink-0 lg:w-full items-center justify-between gap-3 rounded-input border px-3.5 py-3 text-left transition-all duration-200",
                    isSelected
                      ? "border-primary/40 bg-surface text-text shadow-xs"
                      : "border-transparent bg-transparent text-text-muted hover:bg-surface/60 hover:text-text"
                  )}
                >
                  <span className="flex items-center gap-3 min-w-0">
                    <span
                      className={cn(
                        "flex h-9 w-9 shrink-0 items-center justify-center rounded-input border transition-colors duration-200",
                        isSelected
                          ? "border-primary/30 bg-primary/15 text-primary"
                          : "border-border bg-surface-2/70 text-text-muted group-hover:text-text"
                      )}
                    >
                      <IconComp className="h-4 w-4" strokeWidth={1.6} />
                    </span>
                    <span className="truncate text-small font-medium">
                      {item.title}
                    </span>
                  </span>

                  <span className="hidden lg:flex items-center gap-2 shrink-0">
                    <span
                      className={cn(
                        "font-mono text-xs tabular-nums",
                        isSelected ? "text-primary" : "text-text-muted/60"
                      )}
                    >
                      0{idx + 1}
                    </span>
                    <ChevronRight
                      className={cn(
                        "h-4 w-4 transition-transform duration-200",
                        isSelected
                          ? "translate-x-0.5 text-primary"
                          : "text-text-muted/40 group-hover:translate-x-0.5 group-hover:text-text-muted"
                      )}
                      strokeWidth={1.6}
                    />
                  </span>
                </button>
              );
            })}
          </div>

          {/* Right Column: Active Industry Description & Included Modules */}
          <Card
            key={activeIndustry.slug}
            id={`industry-panel-${activeIndustry.slug}`}
            role="tabpanel"
            aria-labelledby={`industry-tab-${activeIndustry.slug}`}
            variant="default"
            padding="lg"
            className="lg:col-span-7 flex flex-col justify-between space-y-8 hover:border-primary/40"
          >
            <div className="space-y-4">
              <div className="flex items-center justify-between gap-3">
                <p className="inline-flex items-center gap-2 font-mono text-xs font-medium text-primary">
                  <ActiveIcon className="h-3.5 w-3.5" strokeWidth={1.75} />
                  <span>Recommended Sector Bundle</span>
                </p>
                <span className="font-mono text-xs text-text-muted tabular-nums">
                  0{selectedIndex + 1} / 0{INDUSTRY_ITEMS.length}
                </span>
              </div>

              <h3 className="text-h3">{activeIndustry.title}</h3>
              <p className="text-body text-text-muted leading-relaxed">
                {activeIndustry.summary}
              </p>
            </div>

            <div className="space-y-3 border-t border-border pt-6">
              <div className="flex items-center justify-between pb-1">
                <p className="font-mono text-xs text-text-muted">
                  Included Modules
                </p>
                <span className="font-mono text-xs text-text-muted tabular-nums">
                  0{activeIndustry.bundle.length} Systems
                </span>
              </div>
              <ul className="space-y-2.5">
                {activeIndustry.bundle.map((feature, idx) => (
                  <li
                    key={feature}
                    className="flex items-center justify-between rounded-input border border-border bg-surface-2/50 px-5 py-3.5 text-small font-medium text-text"
                  >
                    <span className="flex items-center gap-3">
                      <Check
                        strokeWidth={1.75}
                        className="h-4 w-4 text-success shrink-0"
                      />
                      <span>{feature}</span>
                    </span>
                    <span className="font-mono text-xs text-text-muted tabular-nums">
                      0{idx + 1}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="pt-1 flex flex-wrap items-center gap-3.5">
              <Button
                href={activeIndustry.href}
                variant="primary"
                size="md"
                withArrow
              >
                Explore {activeIndustry.title}
              </Button>
              <Button href="/contact" variant="secondary" size="md">
                Custom Scope
              </Button>
            </div>
          </Card>
        </div>
      </div>
    </Section>
  );
}

export default IndustriesShowcaseSection;
