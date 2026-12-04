"use client";

import * as React from "react";
import Link from "next/link";
import {
  Check,
  ArrowRight,
  Stethoscope,
  Building2,
  UtensilsCrossed,
  GraduationCap,
  Store,
  Factory,
  Briefcase,
} from "lucide-react";
import { INDUSTRY_ITEMS } from "@/content/navigation";
import { INDUSTRIES_DATA } from "@/content/industries";
import { Section } from "@/components/layout/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { IndustrySystemDiagram } from "./IndustrySystemDiagram";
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
  const activeDetail =
    INDUSTRIES_DATA.find((d) => d.slug === activeIndustry.slug) ??
    INDUSTRIES_DATA[0];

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
          description="Select your sector to see the website, booking, and automation bundle we deploy."
          action={
            <Link
              href="/industries"
              className="group inline-flex items-center gap-1.5 text-small font-medium text-primary hover:underline"
            >
              <span>View all industries</span>
              <ArrowRight
                strokeWidth={1.75}
                className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
              />
            </Link>
          }
        />

        {/* Equal-height 12-Column Master-Detail Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-stretch">
          {/* Left Column: Hairline-divided rows with left active accent bar (No outer box clutter) */}
          <div
            role="tablist"
            aria-label="Industry sectors"
            aria-orientation="vertical"
            className="lg:col-span-5 flex lg:flex-col justify-between overflow-x-auto lg:overflow-visible border-b lg:border-b-0 lg:divide-y divide-border"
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
                    "group flex flex-1 shrink-0 lg:w-full items-center justify-between gap-3.5 px-4 py-3.5 text-left transition-colors duration-150 border-b-2 lg:border-b-0 lg:border-l-2",
                    isSelected
                      ? "border-primary bg-surface text-text font-medium"
                      : "border-transparent bg-transparent text-text-muted hover:bg-surface/50 hover:text-text"
                  )}
                >
                  <span className="flex items-center gap-3 min-w-0">
                    <IconComp
                      className={cn(
                        "h-4 w-4 shrink-0 transition-colors",
                        isSelected
                          ? "text-primary"
                          : "text-text-muted group-hover:text-text"
                      )}
                      strokeWidth={1.6}
                    />
                    <span className="truncate text-small">{item.title}</span>
                  </span>
                </button>
              );
            })}
          </div>

          {/* Right Column: Clean Single-Container Detail Card */}
          <Card
            key={activeIndustry.slug}
            id={`industry-panel-${activeIndustry.slug}`}
            role="tabpanel"
            aria-labelledby={`industry-tab-${activeIndustry.slug}`}
            variant="default"
            padding="lg"
            className="lg:col-span-7 flex flex-col justify-between space-y-6 hover:border-text-muted/40"
          >
            {/* 1. Header */}
            <div className="space-y-2">
              <p className="text-xs font-medium text-primary">
                Recommended Sector Bundle
              </p>
              <h3 className="text-h3">{activeIndustry.title}</h3>
              <p className="text-small text-text-muted leading-relaxed">
                {activeIndustry.summary}
              </p>
            </div>

            {/* 2. Centered 2D Product Blueprint (No wrapper box or redundant header/footer chrome) */}
            <div className="flex items-center justify-center border-y border-border py-4">
              <IndustrySystemDiagram slug={activeIndustry.slug} />
            </div>

            {/* 3. Plain 3-Item Checklist (Full text, one per line, zero truncation) + Actions */}
            <div className="space-y-5">
              <ul className="space-y-2.5">
                {activeDetail.bundle.map((mod) => (
                  <li
                    key={mod.item}
                    className="flex items-start gap-2.5 text-small text-text"
                  >
                    <Check
                      strokeWidth={2}
                      className="mt-1 h-4 w-4 text-success shrink-0"
                    />
                    <span>
                      <strong className="font-medium text-text">
                        {mod.item}:
                      </strong>{" "}
                      <span className="text-text-muted">{mod.description}</span>
                    </span>
                  </li>
                ))}
              </ul>

              <div className="flex flex-wrap items-center gap-3 pt-1">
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
            </div>
          </Card>
        </div>
      </div>
    </Section>
  );
}

export default IndustriesShowcaseSection;
