"use client";

import * as React from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  Briefcase,
  Building2,
  Check,
  CheckCheck,
  Factory,
  GraduationCap,
  MessageCircle,
  Stethoscope,
  Store,
  UtensilsCrossed,
} from "lucide-react";
import { INDUSTRY_ITEMS } from "@/content/navigation";
import { INDUSTRY_SHOWCASE } from "@/content/industry-showcase";
import { Section } from "@/components/layout/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import {
  EASE_STANDARD,
  MOTION_DURATION,
  STAGGER_SIBLINGS,
  usePrefersReducedMotion,
} from "@/lib/motion";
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
  const [selectedSlug, setSelectedSlug] = React.useState(
    INDUSTRY_ITEMS[0].slug
  );
  const tabRefs = React.useRef<(HTMLButtonElement | null)[]>([]);
  const prefersReducedMotion = usePrefersReducedMotion();

  const selectedIndex = Math.max(
    0,
    INDUSTRY_ITEMS.findIndex((i) => i.slug === selectedSlug)
  );
  const activeIndustry = INDUSTRY_ITEMS[selectedIndex] ?? INDUSTRY_ITEMS[0];
  const activeShowcase =
    INDUSTRY_SHOWCASE[activeIndustry.slug] ??
    INDUSTRY_SHOWCASE[INDUSTRY_ITEMS[0].slug];

  const handleKeyDown = (
    e: React.KeyboardEvent<HTMLButtonElement>,
    idx: number
  ) => {
    const count = INDUSTRY_ITEMS.length;
    if (e.key === "ArrowRight" || e.key === "ArrowDown") {
      e.preventDefault();
      const next = (idx + 1) % count;
      setSelectedSlug(INDUSTRY_ITEMS[next].slug);
      tabRefs.current[next]?.focus();
    } else if (e.key === "ArrowLeft" || e.key === "ArrowUp") {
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
    <Section
      id="industries"
      className="cv-auto [--cv-height:1008px] md:[--cv-height:1096px] lg:[--cv-height:828px]"
    >
      <div className="space-y-8 md:space-y-10">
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
                aria-hidden="true"
              />
            </Link>
          }
        />

        <div>
          {/* Horizontal Segmented Industry Tab Bar */}
          <div className="rounded-card border border-border bg-surface-2/60 p-1.5">
            <div
              role="tablist"
              aria-label="Industry sectors"
              aria-orientation="horizontal"
              className="flex items-center gap-1 overflow-x-auto lg:overflow-visible snap-x snap-mandatory no-scrollbar chips-edge-mask lg:[mask-image:none] lg:[-webkit-mask-image:none]"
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
                      "relative snap-start shrink-0 lg:flex-1 min-h-11 inline-flex items-center justify-center gap-2 rounded-lg px-3.5 py-2 text-small font-medium whitespace-nowrap transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary",
                      isSelected
                        ? "border border-border bg-surface text-text"
                        : "border border-transparent text-text-muted hover:text-text"
                    )}
                  >
                    <IconComp
                      className={cn(
                        "h-4 w-4 shrink-0 transition-colors",
                        isSelected ? "text-primary" : "text-current"
                      )}
                      strokeWidth={1.5}
                      aria-hidden="true"
                    />
                    <span>{item.tabLabel}</span>
                    {isSelected && (
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-x-3 bottom-0 h-0.5 rounded-full bg-primary"
                      />
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Detail Panel */}
          <Card
            id={`industry-panel-${activeIndustry.slug}`}
            role="tabpanel"
            aria-labelledby={`industry-tab-${activeIndustry.slug}`}
            variant="default"
            padding="none"
            className="mt-5 overflow-hidden"
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={activeIndustry.slug}
                initial={{ opacity: 1 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 1 }}
                className="grid grid-cols-1 lg:grid-cols-12 lg:h-[460px]"
              >
                {/* Left Column: Eyebrow, Promise, 3 Short Points, Actions */}
                <motion.div
                  initial={
                    prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 8 }
                  }
                  animate={
                    prefersReducedMotion ? { opacity: 1 } : { opacity: 1, y: 0 }
                  }
                  exit={
                    prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 8 }
                  }
                  transition={{
                    duration: prefersReducedMotion ? 0 : MOTION_DURATION.base,
                    ease: EASE_STANDARD,
                  }}
                  className="lg:col-span-5 flex flex-col justify-center gap-8 p-6 lg:p-12"
                >
                  <div className="space-y-3">
                    <p className="text-xs font-medium text-primary">
                      {activeIndustry.tabLabel}
                    </p>
                    <h3 className="text-h2 line-clamp-2">
                      {activeShowcase.promise}
                    </h3>
                  </div>

                  <ul className="space-y-3">
                    {activeShowcase.points.map((point) => (
                      <li key={point} className="flex items-center gap-3">
                        <span
                          aria-hidden="true"
                          className="inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-success/15 text-success"
                        >
                          <Check className="h-3 w-3" strokeWidth={2} />
                        </span>
                        <span className="text-body font-medium text-text">
                          {point}
                        </span>
                      </li>
                    ))}
                  </ul>

                  <div className="flex flex-col lg:flex-row items-stretch lg:items-center gap-3 lg:gap-5">
                    <Button
                      href={activeIndustry.href}
                      variant="primary"
                      size="md"
                      withArrow
                      className="w-full lg:w-auto"
                    >
                      Explore {activeIndustry.tabLabel}
                    </Button>
                    <Link
                      href="/contact"
                      className="inline-flex min-h-11 items-center justify-center rounded-lg px-2 text-small font-medium text-text-muted transition-colors hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                    >
                      Talk to us
                    </Link>
                  </div>
                </motion.div>

                {/* Right Column: Product Preview Stack */}
                <div
                  className="lg:col-span-7 relative flex items-center justify-center bg-surface-2/60 p-6 lg:p-12 border-t lg:border-t-0 lg:border-l border-border"
                  style={{
                    backgroundImage: [
                      "radial-gradient(circle at top right, color-mix(in srgb, var(--primary) 8%, transparent) 0%, transparent 65%)",
                      "radial-gradient(var(--border) 1px, transparent 1px)",
                    ].join(", "),
                    backgroundSize: "100% 100%, 20px 20px",
                  }}
                >
                  <div className="relative z-10 w-full max-w-md flex flex-col gap-3 lg:gap-0">
                    {/* 1) Browser-Style Card */}
                    <div className="rounded-card border border-border bg-surface shadow-none overflow-hidden">
                      <div className="flex items-center justify-between border-b border-border px-4 py-2.5">
                        <span className="text-small font-medium text-text">
                          {activeShowcase.preview.title}
                        </span>
                        <span className="inline-flex items-center gap-1.5 text-xs text-text-muted">
                          <span aria-hidden="true" className="h-2 w-2 rounded-full bg-success" />
                          <span>Live</span>
                        </span>
                      </div>

                      <div className="divide-y divide-border">
                        {activeShowcase.preview.rows.map((row, idx) => (
                          <motion.div
                            key={row.title}
                            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 6 }}
                            animate={prefersReducedMotion ? { opacity: 1 } : { opacity: 1, y: 0 }}
                            transition={{
                              duration: prefersReducedMotion ? 0 : MOTION_DURATION.base,
                              delay: prefersReducedMotion ? 0 : idx * STAGGER_SIBLINGS,
                              ease: EASE_STANDARD,
                            }}
                            className="flex items-center justify-between gap-3 px-4 py-3"
                          >
                            <div className="min-w-0">
                              <p className="truncate text-small font-medium text-text">
                                {row.title}
                              </p>
                              <p className="truncate text-xs text-text-muted">
                                {row.meta}
                              </p>
                            </div>
                            <Badge variant={row.tone} size="sm" dot className="shrink-0">
                              {row.status}
                            </Badge>
                          </motion.div>
                        ))}
                      </div>
                    </div>

                    {/* 2) Overlapping WhatsApp-Style Bubble Card */}
                    <motion.div
                      initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 8 }}
                      animate={prefersReducedMotion ? { opacity: 1 } : { opacity: 1, y: 0 }}
                      transition={{
                        duration: prefersReducedMotion ? 0 : MOTION_DURATION.base,
                        delay: prefersReducedMotion
                          ? 0
                          : activeShowcase.preview.rows.length * STAGGER_SIBLINGS,
                        ease: EASE_STANDARD,
                      }}
                      className="relative z-10 rounded-card border border-border bg-surface p-4 lg:-mt-4 lg:ml-8 lg:translate-y-1"
                    >
                      <div className="flex items-start gap-3">
                        <span
                          aria-hidden="true"
                          className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-success/15 text-success"
                        >
                          <MessageCircle className="h-3.5 w-3.5" strokeWidth={1.75} />
                        </span>
                        <div className="space-y-1.5 min-w-0">
                          <p className="text-small text-text">
                            {activeShowcase.preview.message.text}
                          </p>
                          <p className="inline-flex items-center gap-1.5 text-xs text-text-muted">
                            <CheckCheck
                              className="h-3.5 w-3.5 shrink-0 text-success"
                              strokeWidth={1.75}
                              aria-hidden="true"
                            />
                            <span>{activeShowcase.preview.message.note}</span>
                          </p>
                        </div>
                      </div>
                    </motion.div>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </Card>
        </div>
      </div>
    </Section>
  );
}

export default IndustriesShowcaseSection;
