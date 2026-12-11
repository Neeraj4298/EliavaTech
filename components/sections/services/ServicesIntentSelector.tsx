"use client";

import * as React from "react";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { SERVICES_DATA } from "@/content/services";
import { Section } from "@/components/layout/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { EASE_STANDARD, usePrefersReducedMotion } from "@/lib/motion";
import { cn } from "@/lib/utils";

interface IntentOption {
  id: string;
  label: string;
  summary: string;
  serviceIndices: readonly number[];
  steps: readonly [string, string, string];
  ctaLabel: string;
  ctaHref: string;
}

const INTENT_OPTIONS: readonly IntentOption[] = [
  {
    id: "build-new",
    label: "Build something new",
    summary:
      "A website, store, CRM or automation designed around your business.",
    serviceIndices: [0, 1, 2, 3],
    steps: [
      "A 30-minute call about your business problem",
      "Written scope, timeline and price before work starts",
      "Build, test on real devices, then launch",
    ],
    ctaLabel: "Discuss a new project",
    ctaHref: "/contact?service=web-development",
  },
  {
    id: "improve-existing",
    label: "Improve what I already have",
    summary:
      "Bugs, upgrades, integrations or a better host, without a full rebuild.",
    serviceIndices: [4, 2, 3],
    steps: [
      "Tell us what is slow, broken or missing",
      "We review it and send written findings with a fixed-scope plan",
      "Approved fixes first, new features next",
    ],
    ctaLabel: "Send us what you have",
    ctaHref: "/contact?service=existing-system",
  },
  {
    id: "ongoing-care",
    label: "Look after it for me",
    summary:
      "Monthly monitoring, backups, updates and edits for your site or software.",
    serviceIndices: [5, 4],
    steps: [
      "Onboarding within 48 hours",
      "Monitoring, backups and security updates begin",
      "Monthly edits and reporting on Growth and Pro plans",
    ],
    ctaLabel: "Ask about a care plan",
    ctaHref: "/contact?service=ongoing-support",
  },
];

export function ServicesIntentSelector() {
  const [selectedId, setSelectedId] = React.useState<string>(
    INTENT_OPTIONS[0].id
  );
  const tabRefs = React.useRef<(HTMLButtonElement | null)[]>([]);
  const prefersReducedMotion = usePrefersReducedMotion();

  const selectedIndex = Math.max(
    0,
    INTENT_OPTIONS.findIndex((opt) => opt.id === selectedId)
  );
  const activeOption = INTENT_OPTIONS[selectedIndex] ?? INTENT_OPTIONS[0];

  const handleKeyDown = (
    e: React.KeyboardEvent<HTMLButtonElement>,
    idx: number
  ) => {
    const count = INTENT_OPTIONS.length;
    if (e.key === "ArrowRight" || e.key === "ArrowDown") {
      e.preventDefault();
      const next = (idx + 1) % count;
      setSelectedId(INTENT_OPTIONS[next].id);
      tabRefs.current[next]?.focus();
    } else if (e.key === "ArrowLeft" || e.key === "ArrowUp") {
      e.preventDefault();
      const prev = (idx - 1 + count) % count;
      setSelectedId(INTENT_OPTIONS[prev].id);
      tabRefs.current[prev]?.focus();
    } else if (e.key === "Home") {
      e.preventDefault();
      setSelectedId(INTENT_OPTIONS[0].id);
      tabRefs.current[0]?.focus();
    } else if (e.key === "End") {
      e.preventDefault();
      setSelectedId(INTENT_OPTIONS[count - 1].id);
      tabRefs.current[count - 1]?.focus();
    }
  };

  const handleScrollToService = (
    e: React.MouseEvent<HTMLAnchorElement>,
    slug: string
  ) => {
    const target = document.getElementById(`service-${slug}`);
    if (!target) return;
    e.preventDefault();
    target.scrollIntoView({
      behavior: prefersReducedMotion ? "auto" : "smooth",
      block: "start",
    });
    if (typeof window !== "undefined" && window.history?.replaceState) {
      window.history.replaceState(null, "", `#service-${slug}`);
    }
  };

  return (
    <Section className="bg-bg">
      <div className="space-y-8 md:space-y-10">
        <SectionHeading
          eyebrow="Start Where You Are"
          title="Three ways to begin"
          description="Choose whether you are starting fresh, fixing an existing system or handing over monthly care."
        />

        <div>
          {/* Horizontal 3-Way Selector Bar */}
          <div className="rounded-card border border-border bg-surface-2/60 p-1.5">
            <div
              role="tablist"
              aria-label="Three ways to begin working with EliavaTech"
              aria-orientation="horizontal"
              className="grid grid-cols-1 md:grid-cols-3 gap-1.5"
            >
              {INTENT_OPTIONS.map((option, idx) => {
                const isSelected = option.id === activeOption.id;
                const num = String(idx + 1).padStart(2, "0");

                return (
                  <button
                    key={option.id}
                    ref={(el) => {
                      tabRefs.current[idx] = el;
                    }}
                    type="button"
                    role="tab"
                    id={`intent-tab-${option.id}`}
                    aria-selected={isSelected}
                    aria-controls={`intent-panel-${option.id}`}
                    tabIndex={isSelected ? 0 : -1}
                    onClick={() => setSelectedId(option.id)}
                    onKeyDown={(e) => handleKeyDown(e, idx)}
                    className={cn(
                      "relative min-h-12 flex items-center justify-between md:justify-center gap-3 rounded-lg px-4 py-3 text-left md:text-center text-small font-medium transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary",
                      isSelected
                        ? "text-text"
                        : "text-text-muted hover:text-text"
                    )}
                  >
                    {isSelected && (
                      <motion.span
                        layoutId="services-intent-active-pill"
                        transition={{
                          duration: prefersReducedMotion ? 0 : 0.25,
                          ease: EASE_STANDARD,
                        }}
                        className="absolute inset-0 rounded-lg border border-border bg-surface"
                      />
                    )}
                    <span className="relative z-10 flex items-baseline gap-2.5">
                      <span
                        className={cn(
                          "font-mono text-xs tabular-nums transition-colors",
                          isSelected ? "text-primary" : "text-text-muted"
                        )}
                      >
                        {num}
                      </span>
                      <span className="font-heading text-base font-semibold">
                        {option.label}
                      </span>
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Side-by-Side 12-Col Split Stage Panel (CSS Grid single-cell stack locks exact height at all viewports) */}
          <Card
            id={`intent-panel-${activeOption.id}`}
            role="tabpanel"
            aria-labelledby={`intent-tab-${activeOption.id}`}
            variant="default"
            padding="none"
            className="mt-5 grid grid-cols-1 overflow-hidden shadow-none"
          >
            {INTENT_OPTIONS.map((option, optIdx) => {
              const isActive = option.id === activeOption.id;

              return (
                <div
                  key={option.id}
                  aria-hidden={!isActive}
                  inert={!isActive ? true : undefined}
                  className={cn(
                    "col-start-1 row-start-1 grid grid-cols-1 lg:grid-cols-12 transition-opacity",
                    prefersReducedMotion ? "duration-0" : "duration-250",
                    isActive
                      ? "visible opacity-100 z-10"
                      : "invisible pointer-events-none opacity-0 z-0"
                  )}
                >
                  {/* Left Column (5 cols): Summary + Where this usually starts + Primary CTA */}
                  <div className="lg:col-span-5 bg-surface flex flex-col justify-between gap-6 p-6 sm:p-8 lg:p-10">
                    <div className="space-y-6">
                      <div className="space-y-2">
                        <p className="font-mono text-xs text-text-muted tabular-nums">
                          {String(optIdx + 1).padStart(2, "0")} · {option.label}
                        </p>
                        <h3 className="font-heading text-xl sm:text-2xl font-semibold text-text leading-snug">
                          {option.summary}
                        </h3>
                      </div>

                      <div className="space-y-2">
                        <p className="text-xs font-medium text-text-muted">
                          Where this usually starts
                        </p>
                        <ol className="border-t border-border divide-y divide-border">
                          {option.steps.map((stepText, idx) => (
                            <li
                              key={stepText}
                              className="flex items-baseline gap-3.5 py-2.5 text-small text-text"
                            >
                              <span className="font-mono text-xs text-text-muted tabular-nums shrink-0">
                                {String(idx + 1).padStart(2, "0")}
                              </span>
                              <span>{stepText}</span>
                            </li>
                          ))}
                        </ol>
                      </div>
                    </div>

                    <div className="pt-1">
                      <Button
                        href={option.ctaHref}
                        variant="primary"
                        size="md"
                        withArrow
                        className="w-full sm:w-auto"
                      >
                        {option.ctaLabel}
                      </Button>
                    </div>
                  </div>

                  {/* Right Column (7 cols): Services involved as hairline link rows */}
                  <div className="lg:col-span-7 bg-surface-2/40 p-6 sm:p-8 lg:p-10 border-t lg:border-t-0 lg:border-l border-border flex flex-col justify-between">
                    <div className="space-y-3">
                      <div className="flex items-baseline justify-between gap-2">
                        <p className="text-xs font-medium text-text-muted">
                          Services involved
                        </p>
                        <p className="text-xs text-text-muted">
                          Select to jump to scope below
                        </p>
                      </div>

                      <ul className="border-t border-border divide-y divide-border">
                        {option.serviceIndices.map((serviceIdx) => {
                          const service = SERVICES_DATA[serviceIdx];
                          if (!service) return null;
                          const num = String(serviceIdx + 1).padStart(2, "0");

                          return (
                            <li key={service.slug}>
                              <a
                                href={`#service-${service.slug}`}
                                onClick={(e) =>
                                  handleScrollToService(e, service.slug)
                                }
                                className="group flex items-center justify-between gap-4 py-3 transition-colors duration-150 hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-xs"
                              >
                                <div className="min-w-0 space-y-0.5">
                                  <div className="flex items-baseline gap-3">
                                    <span className="font-mono text-xs text-text-muted tabular-nums shrink-0">
                                      {num}
                                    </span>
                                    <span className="font-heading text-base font-semibold text-text group-hover:text-primary transition-colors">
                                      {service.title}
                                    </span>
                                  </div>
                                  <p className="pl-7 text-xs text-text-muted">
                                    {service.group} ·{" "}
                                    <span className="font-mono tabular-nums">
                                      {service.startingPrice}
                                    </span>{" "}
                                    · {service.timeline}
                                  </p>
                                </div>

                                <ArrowRight
                                  strokeWidth={1.5}
                                  aria-hidden="true"
                                  className="h-4 w-4 shrink-0 text-text-muted transition-transform duration-150 group-hover:translate-x-1 group-hover:text-primary"
                                />
                              </a>
                            </li>
                          );
                        })}
                      </ul>
                    </div>

                    <p className="pt-4 text-xs text-text-muted">
                      Every engagement begins with a written scope and fixed or
                      agreed pricing before work starts.
                    </p>
                  </div>
                </div>
              );
            })}
          </Card>
        </div>
      </div>
    </Section>
  );
}

export default ServicesIntentSelector;
