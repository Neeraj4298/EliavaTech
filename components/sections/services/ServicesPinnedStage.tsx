"use client";

import * as React from "react";
import Link from "next/link";
import { motion, useMotionValueEvent, useScroll } from "framer-motion";
import { ArrowRight, Check } from "lucide-react";
import { SERVICES_DATA } from "@/content/services";
import { Reveal } from "@/components/motion/Reveal";
import { ScrollScene } from "./ScrollScenes";
import { EASE_STANDARD, usePrefersReducedMotion } from "@/lib/motion";
import { cn } from "@/lib/utils";

const HYSTERESIS = 0.03;
const SEGMENT_COUNT = SERVICES_DATA.length; // 5

export function ServicesPinnedStage() {
  const wrapperRef = React.useRef<HTMLDivElement>(null);
  const tabRefs = React.useRef<(HTMLButtonElement | null)[]>([]);
  const prefersReducedMotion = usePrefersReducedMotion();

  const [activeIndex, setActiveIndex] = React.useState(0);
  const [liveAnnouncement, setLiveAnnouncement] = React.useState(
    `${SERVICES_DATA[0].title}. ${SERVICES_DATA[0].outcomeShort}`
  );

  const { scrollYProgress } = useScroll({
    target: wrapperRef,
    offset: ["start start", "end end"],
  });

  useMotionValueEvent(scrollYProgress, "change", (progress) => {
    setActiveIndex((prev) => {
      const clamped = Math.max(0, Math.min(0.9999, progress));
      const raw = Math.max(
        0,
        Math.min(SEGMENT_COUNT - 1, Math.floor(clamped * SEGMENT_COUNT))
      );
      if (raw === prev) return prev;

      if (Math.abs(raw - prev) === 1) {
        const boundary = Math.max(prev, raw) / SEGMENT_COUNT;
        if (raw > prev && progress < boundary + HYSTERESIS) {
          return prev;
        }
        if (raw < prev && progress > boundary - HYSTERESIS) {
          return prev;
        }
      }
      return raw;
    });
  });

  // Debounced (300ms) polite sr-only announcement on active service change
  React.useEffect(() => {
    const active = SERVICES_DATA[activeIndex] ?? SERVICES_DATA[0];
    const timer = window.setTimeout(() => {
      setLiveAnnouncement(`${active.title}. ${active.outcomeShort}`);
    }, 300);
    return () => window.clearTimeout(timer);
  }, [activeIndex]);

  const scrollToSegment = React.useCallback(
    (index: number) => {
      const clampedIdx = Math.max(0, Math.min(SEGMENT_COUNT - 1, index));
      setActiveIndex(clampedIdx);

      const wrapper = wrapperRef.current;
      if (!wrapper || typeof window === "undefined") return;

      const rect = wrapper.getBoundingClientRect();
      const wrapperTop = window.scrollY + rect.top;
      const totalScrollable = Math.max(
        0,
        wrapper.offsetHeight - window.innerHeight
      );
      const segmentHeight = totalScrollable / SEGMENT_COUNT;

      // Add a small interior offset for segments > 0 so scrollYProgress lands past the 0.03 hysteresis boundary
      const hysteresisOffset =
        clampedIdx === 0 ? 0 : Math.round(totalScrollable * (HYSTERESIS + 0.015));
      const targetY = Math.round(
        wrapperTop + clampedIdx * segmentHeight + hysteresisOffset
      );

      window.scrollTo({
        top: targetY,
        behavior: prefersReducedMotion ? "auto" : "smooth",
      });
    },
    [prefersReducedMotion]
  );

  const handleKeyDown = (
    e: React.KeyboardEvent<HTMLButtonElement>,
    idx: number
  ) => {
    if (e.key === "ArrowDown" || e.key === "ArrowRight") {
      e.preventDefault();
      const next = (idx + 1) % SEGMENT_COUNT;
      tabRefs.current[next]?.focus();
      scrollToSegment(next);
    } else if (e.key === "ArrowUp" || e.key === "ArrowLeft") {
      e.preventDefault();
      const prev = (idx - 1 + SEGMENT_COUNT) % SEGMENT_COUNT;
      tabRefs.current[prev]?.focus();
      scrollToSegment(prev);
    } else if (e.key === "Home") {
      e.preventDefault();
      tabRefs.current[0]?.focus();
      scrollToSegment(0);
    } else if (e.key === "End") {
      e.preventDefault();
      const last = SEGMENT_COUNT - 1;
      tabRefs.current[last]?.focus();
      scrollToSegment(last);
    }
  };

  const activeService = SERVICES_DATA[activeIndex] ?? SERVICES_DATA[0];
  return (
    <div className="w-full">
      {/* Polite sr-only live region (debounced 300ms) */}
      <div className="sr-only" aria-live="polite" aria-atomic="true">
        {liveAnnouncement}
      </div>

      {/* 1. DESKTOP SCROLL-PINNED SEQUENCE (lg and up) */}
      <div
        ref={wrapperRef}
        style={{ height: "calc(5 * 85svh)" }}
        className="hidden lg:block relative w-full"
      >
        <div
          style={{ height: "calc(100svh - 7rem)" }}
          className="sticky top-20 grid lg:grid-cols-12 gap-10 lg:gap-16 items-stretch"
        >
          {/* LEFT (cols 1-5): 1px Hairline Progress Signal + Fixed-Height 5-Row Tablist aligned with right stage */}
          <div className="lg:col-span-5 flex items-stretch gap-5 h-full">
            {/* 1px Vertical Hairline Progress Signal (1 segment per service, opacity/token swap only) */}
            <div
              aria-hidden="true"
              className="w-px shrink-0 flex flex-col"
            >
              {SERVICES_DATA.map((service, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <span
                    key={service.slug}
                    className={cn(
                      "flex-1 w-px transition-opacity duration-200",
                      isActive ? "bg-text opacity-100" : "bg-border opacity-100"
                    )}
                  />
                );
              })}
            </div>

            {/* 5-Row Tablist (h-full: 4 inactive rows @ 56px + 1 active row @ flex-1 = invariant 100% height) */}
            <div
              role="tablist"
              aria-label="EliavaTech service lines"
              aria-orientation="vertical"
              className="flex-1 flex flex-col border-t border-border h-full"
            >
              {SERVICES_DATA.map((service, idx) => {
                const isActive = idx === activeIndex;

                return (
                  <div
                    key={service.slug}
                    className={cn(
                      "border-b border-border flex flex-col justify-start overflow-hidden",
                      isActive ? "flex-1 min-h-0" : "h-[56px] shrink-0"
                    )}
                  >
                      <button
                        ref={(el) => {
                          tabRefs.current[idx] = el;
                        }}
                        type="button"
                        role="tab"
                        id={`service-tab-${service.slug}`}
                        aria-selected={isActive}
                        aria-controls={`service-panel-${service.slug}`}
                        tabIndex={isActive ? 0 : -1}
                        onClick={() => scrollToSegment(idx)}
                        onKeyDown={(e) => handleKeyDown(e, idx)}
                        className="group flex h-[56px] w-full shrink-0 items-baseline gap-4 py-4 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-primary"
                      >
                        <span className="font-mono text-xs text-text-muted tabular-nums">
                          {String(idx + 1).padStart(2, "0")}
                        </span>
                        <span
                          className={cn(
                            "font-heading text-lg font-semibold transition-colors duration-150",
                            isActive
                              ? "text-text"
                              : "text-text-muted group-hover:text-text"
                          )}
                        >
                          {service.title}
                        </span>
                      </button>


                      {isActive && (
                        <motion.div
                          key={`details-${service.slug}`}
                          initial={
                            prefersReducedMotion
                              ? { opacity: 1, y: 0 }
                              : { opacity: 0, y: 8 }
                          }
                          animate={{ opacity: 1, y: 0 }}
                          transition={{
                            duration: prefersReducedMotion ? 0 : 0.25,
                            ease: EASE_STANDARD,
                          }}
                          className="flex flex-1 flex-col justify-between pb-4 pl-8 pr-1"
                        >
                          <p className="text-small text-text-muted leading-snug">
                            {service.outcomeShort}
                          </p>

                          <ul className="space-y-2">
                            {service.bullets.map((bullet) => (
                              <li
                                key={bullet}
                                className="flex items-center gap-2.5"
                              >
                                <Check
                                  strokeWidth={2}
                                  aria-hidden="true"
                                  className="h-4 w-4 shrink-0 text-primary"
                                />
                                <span className="text-small text-text">
                                  {bullet}
                                </span>
                              </li>
                            ))}
                          </ul>

                          <div className="flex items-center justify-between gap-4 pt-1">
                            <span className="font-mono text-xs text-text-muted tabular-nums">
                              {service.startingPrice}
                            </span>
                            <Link
                              href={`/services/${service.slug}`}
                              className="group inline-flex items-center gap-1.5 text-small font-medium text-primary hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-xs"
                            >
                              <span>View scope</span>
                              <ArrowRight
                                strokeWidth={1.75}
                                aria-hidden="true"
                                className="h-3.5 w-3.5 text-primary transition-transform duration-200 group-hover:translate-x-0.5"
                              />
                            </Link>
                          </div>
                        </motion.div>
                      )}
                    </div>
                  );
                })}
              </div>
          </div>
          {/* RIGHT (cols 6-12): Sticky Stage + Bottom Caption Row */}
          <div className="lg:col-span-7 flex flex-col justify-center h-full">
            <div className="flex flex-col h-full w-full">
              {/* Stage Box (h-full rounded-card border border-border bg-surface-2/40 overflow-hidden p-6 lg:p-8) */}
              <div
                id={`service-panel-${activeService.slug}`}
                role="tabpanel"
                aria-labelledby={`service-tab-${activeService.slug}`}
                className="h-full flex-1 min-h-0 w-full rounded-card border border-border bg-surface-2/40 overflow-hidden p-6 lg:p-8 flex flex-col justify-between"
              >
                {/* Slim Top Bar */}
                <div className="shrink-0 flex items-center justify-between gap-3 border-b border-border pb-3.5">
                  <span className="text-small font-medium text-text">
                    Sample · {activeService.title}
                  </span>
                  <span className="text-xs text-text-muted">Concept</span>
                </div>

                {/* Cross-fading Scene Container (lazy-renders only active and adjacent scenes) */}
                <div className="relative flex-1 min-h-0 mt-5">
                  {SERVICES_DATA.map((service, idx) => {
                    const isAdjacentOrActive =
                      Math.abs(idx - activeIndex) <= 1;
                    if (!isAdjacentOrActive) return null;

                    const isActive = idx === activeIndex;

                    return (
                      <motion.div
                        key={service.slug}
                        initial={
                          prefersReducedMotion
                            ? { opacity: isActive ? 1 : 0, y: 0 }
                            : { opacity: 0, y: isActive ? 12 : 0 }
                        }
                        animate={
                          isActive
                            ? { opacity: 1, y: 0 }
                            : { opacity: 0, y: 0 }
                        }
                        transition={{
                          duration: prefersReducedMotion
                            ? 0
                            : isActive
                            ? 0.45
                            : 0.25,
                          ease: EASE_STANDARD,
                        }}
                        className={cn(
                          "inset-0 h-full w-full",
                          isActive
                            ? "relative z-10"
                            : "pointer-events-none absolute z-0"
                        )}
                      >
                        <ScrollScene
                          key={`${service.slug}-${isActive ? "active" : "idle"}`}
                          sceneId={service.sceneId}
                          active={isActive}
                        />
                      </motion.div>
                    );
                  })}
                </div>
              </div>

              {/* Bottom Caption Row Under Stage */}
              <div className="shrink-0 mt-3 flex items-center justify-between gap-4 text-xs text-text-muted">
                <span>{activeService.caption}</span>
                <Link
                  href={activeService.href}
                  className="group inline-flex items-center gap-1 font-medium text-primary hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-xs"
                >
                  <span>Watch full demo</span>
                  <ArrowRight
                    strokeWidth={1.75}
                    aria-hidden="true"
                    className="h-3.5 w-3.5 text-primary transition-transform duration-200 group-hover:translate-x-0.5"
                  />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 2. MOBILE & TABLET STACKED BLOCKS (<1024px, no pinning, no horizontal scroll tabs) */}
      <div className="lg:hidden border-t border-border divide-y divide-border">
        {SERVICES_DATA.map((service, idx) => (
          <Reveal
            key={service.slug}
            yOffset={16}
            duration={0.5}
            className="py-8 first:pt-6 space-y-5"
          >
            {/* Title row */}
            <div className="flex items-baseline gap-3.5">
              <span className="font-mono text-xs text-text-muted tabular-nums">
                {String(idx + 1).padStart(2, "0")}
              </span>
              <h3 className="font-heading text-xl font-semibold text-text">
                {service.title}
              </h3>
            </div>

            {/* One outcome sentence (<=14 words) */}
            <p className="text-small text-text-muted leading-relaxed">
              {service.outcomeShort}
            </p>

            {/* 3 bullets */}
            <ul className="space-y-2.5">
              {service.bullets.map((bullet) => (
                <li key={bullet} className="flex items-center gap-2.5">
                  <Check
                    strokeWidth={2}
                    aria-hidden="true"
                    className="h-4 w-4 shrink-0 text-primary"
                  />
                  <span className="text-small text-text">{bullet}</span>
                </li>
              ))}
            </ul>

            {/* Footer row: price left, View scope right */}
            <div className="flex items-center justify-between gap-4 pt-1">
              <span className="font-mono text-xs text-text-muted tabular-nums">
                {service.startingPrice}
              </span>
              <Link
                href={`/services/${service.slug}`}
                className="group inline-flex items-center gap-1.5 text-small font-medium text-primary hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-xs"
              >
                <span>View scope</span>
                <ArrowRight
                  strokeWidth={1.75}
                  aria-hidden="true"
                  className="h-3.5 w-3.5 text-primary transition-transform duration-200 group-hover:translate-x-0.5"
                />
              </Link>
            </div>

            {/* Scene at fixed aspect-[4/3] below */}
            <div className="space-y-2.5 pt-1">
              <div className="aspect-[4/3] w-full rounded-card border border-border bg-surface-2/40 overflow-hidden p-4 sm:p-6 flex flex-col justify-between">
                <div className="shrink-0 flex items-center justify-between gap-3 border-b border-border pb-2.5">
                  <span className="text-small font-medium text-text">
                    Sample · {service.title}
                  </span>
                  <span className="text-xs text-text-muted">Concept</span>
                </div>

                <div className="relative flex-1 min-h-0 mt-3.5">
                  <ScrollScene sceneId={service.sceneId} active />
                </div>
              </div>

              <div className="flex items-center justify-between gap-4 text-xs text-text-muted">
                <span>{service.caption}</span>
                <Link
                  href={service.href}
                  className="group inline-flex items-center gap-1 font-medium text-primary hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-xs"
                >
                  <span>Watch full demo</span>
                  <ArrowRight
                    strokeWidth={1.75}
                    aria-hidden="true"
                    className="h-3.5 w-3.5 text-primary transition-transform duration-200 group-hover:translate-x-0.5"
                  />
                </Link>
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </div>
  );
}

export default ServicesPinnedStage;

