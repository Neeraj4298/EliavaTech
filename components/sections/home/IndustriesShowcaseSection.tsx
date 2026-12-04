"use client";

import * as React from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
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
  ArrowRight,
} from "lucide-react";
import { INDUSTRY_ITEMS } from "@/content/navigation";
import { INDUSTRIES_DATA } from "@/content/industries";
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
  const [activeStep, setActiveStep] = React.useState(0);
  const [isDiagramPaused, setIsDiagramPaused] = React.useState(false);
  const tabRefs = React.useRef<(HTMLButtonElement | null)[]>([]);
  const prefersReducedMotion = useReducedMotion();

  const selectedIndex = Math.max(
    0,
    INDUSTRY_ITEMS.findIndex((i) => i.slug === selectedSlug)
  );
  const activeIndustry = INDUSTRY_ITEMS[selectedIndex] ?? INDUSTRY_ITEMS[0];
  const activeDetail =
    INDUSTRIES_DATA.find((d) => d.slug === activeIndustry.slug) ??
    INDUSTRIES_DATA[0];
  const ActiveIcon = INDUSTRY_ICONS[activeIndustry.slug] ?? Briefcase;

  const workflows = activeDetail.workflowDiagram;
  const currentFlow = workflows[activeStep] ?? workflows[0];

  React.useEffect(() => {
    setActiveStep(0);
  }, [selectedSlug]);

  React.useEffect(() => {
    if (prefersReducedMotion || isDiagramPaused) return;
    const timer = setInterval(() => {
      setActiveStep((prev) => (prev + 1) % workflows.length);
    }, 2800);
    return () => clearInterval(timer);
  }, [prefersReducedMotion, isDiagramPaused, workflows.length, selectedSlug]);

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

          {/* Right Column: Active Industry Description, 2D Motion Diagram & Enriched Modules */}
          <Card
            key={activeIndustry.slug}
            id={`industry-panel-${activeIndustry.slug}`}
            role="tabpanel"
            aria-labelledby={`industry-tab-${activeIndustry.slug}`}
            variant="default"
            padding="lg"
            className="lg:col-span-7 flex flex-col justify-between space-y-6 hover:border-primary/40"
          >
            <div className="space-y-3">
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
                {activeDetail.summary}
              </p>
            </div>

            {/* 2D Minimal Motion Flow Schematic */}
            <div
              onMouseEnter={() => setIsDiagramPaused(true)}
              onMouseLeave={() => setIsDiagramPaused(false)}
              className="rounded-input border border-border bg-surface-2/40 p-4 sm:p-5 space-y-4"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-text-muted">
                  <span className="h-2 w-2 rounded-full bg-primary" />
                  <span>2D System Flow Blueprint</span>
                </span>
                <span className="font-mono text-[11px] text-primary tabular-nums">
                  Stage 0{activeStep + 1} / 0{workflows.length}
                </span>
              </div>

              <div className="relative pt-2 pb-1">
                <svg
                  viewBox="0 0 600 24"
                  className="pointer-events-none absolute left-0 right-0 top-[14px] h-6 w-full"
                  aria-hidden="true"
                >
                  <line
                    x1="75"
                    y1="12"
                    x2="525"
                    y2="12"
                    stroke="currentColor"
                    className="text-border"
                    strokeWidth="1.5"
                    strokeDasharray="4 4"
                  />
                  <motion.line
                    x1="75"
                    y1="12"
                    x2="525"
                    y2="12"
                    stroke="currentColor"
                    className="text-primary"
                    strokeWidth="2"
                    initial={{ pathLength: 0 }}
                    animate={{
                      pathLength:
                        workflows.length > 1
                          ? activeStep / (workflows.length - 1)
                          : 1,
                    }}
                    transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                  />
                  {!prefersReducedMotion && (
                    <motion.circle
                      cy="12"
                      r="3.5"
                      fill="currentColor"
                      className="text-primary"
                      animate={{
                        cx:
                          workflows.length > 1
                            ? 75 + (450 * activeStep) / (workflows.length - 1)
                            : 75,
                      }}
                      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                    />
                  )}
                </svg>

                <div className="relative z-10 grid grid-cols-4 gap-2">
                  {workflows.map((wf, idx) => {
                    const isCurrent = idx === activeStep;
                    const isDone = idx < activeStep;
                    return (
                      <button
                        key={wf.step}
                        type="button"
                        onClick={() => setActiveStep(idx)}
                        onFocus={() => {
                          setIsDiagramPaused(true);
                          setActiveStep(idx);
                        }}
                        onBlur={() => setIsDiagramPaused(false)}
                        className="group flex flex-col items-center text-center focus:outline-none"
                      >
                        <span
                          className={cn(
                            "relative flex h-8 w-8 items-center justify-center rounded-full border font-mono text-xs font-medium tabular-nums transition-all duration-200",
                            isCurrent
                              ? "border-primary bg-primary text-white shadow-xs scale-105"
                              : isDone
                              ? "border-primary/50 bg-surface text-primary"
                              : "border-border bg-surface text-text-muted group-hover:border-primary/40 group-hover:text-text"
                          )}
                        >
                          {isCurrent && !prefersReducedMotion && (
                            <motion.span
                              layoutId="schematic-active-ring"
                              transition={{
                                type: "spring",
                                stiffness: 320,
                                damping: 28,
                              }}
                              className="absolute -inset-1.5 rounded-full border border-primary/40"
                              aria-hidden="true"
                            />
                          )}
                          {wf.step}
                        </span>
                        <span
                          className={cn(
                            "mt-2 line-clamp-1 text-[11px] font-medium transition-colors duration-200 px-1",
                            isCurrent ? "text-text" : "text-text-muted"
                          )}
                        >
                          {wf.trigger}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={`${activeIndustry.slug}-step-${currentFlow.step}`}
                  initial={
                    prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 4 }
                  }
                  animate={{ opacity: 1, y: 0 }}
                  exit={
                    prefersReducedMotion
                      ? { opacity: 1 }
                      : { opacity: 0, y: -4 }
                  }
                  transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
                  className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 rounded-input border border-border bg-surface/80 p-3 text-xs"
                >
                  <div className="space-y-0.5">
                    <span className="block font-mono text-[10px] uppercase tracking-wider text-text-muted">
                      01 · Trigger
                    </span>
                    <span className="block font-medium text-text">
                      {currentFlow.trigger}
                    </span>
                  </div>
                  <div className="space-y-0.5 sm:border-l sm:border-border sm:pl-3">
                    <span className="flex items-center gap-1 font-mono text-[10px] uppercase tracking-wider text-primary">
                      <span>02 · Automated Action</span>
                      <ArrowRight className="h-2.5 w-2.5" />
                    </span>
                    <span className="block font-medium text-text">
                      {currentFlow.action}
                    </span>
                  </div>
                  <div className="space-y-0.5 sm:border-l sm:border-border sm:pl-3">
                    <span className="block font-mono text-[10px] uppercase tracking-wider text-success">
                      03 · Outcome
                    </span>
                    <span className="flex items-center gap-1.5 font-medium text-text">
                      <Check
                        className="h-3.5 w-3.5 shrink-0 text-success"
                        strokeWidth={2}
                      />
                      <span>{currentFlow.outcome}</span>
                    </span>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Included Modules: 3-Column Enriched Cards */}
            <div className="space-y-2.5">
              <div className="flex items-center justify-between">
                <p className="font-mono text-xs text-text-muted">
                  Included Modules
                </p>
                <span className="font-mono text-xs text-text-muted tabular-nums">
                  0{activeDetail.bundle.length} Systems
                </span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                {activeDetail.bundle.map((mod, idx) => (
                  <div
                    key={mod.item}
                    className="flex flex-col justify-between rounded-input border border-border bg-surface-2/40 p-3.5"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <span className="flex h-5 w-5 items-center justify-center rounded-full bg-success/10 text-success">
                          <Check className="h-3 w-3" strokeWidth={2} />
                        </span>
                        <span className="font-mono text-[11px] text-text-muted tabular-nums">
                          0{idx + 1}
                        </span>
                      </div>
                      <p className="mt-2.5 text-small font-semibold text-text">
                        {mod.item}
                      </p>
                      <p className="mt-1 text-xs text-text-muted leading-relaxed line-clamp-2">
                        {mod.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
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
