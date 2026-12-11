"use client";

import * as React from "react";
import { LayoutGrid, Table2 } from "lucide-react";
import { SERVICE_COMPARISON_ITEMS } from "@/content/service-comparison";
import { Section } from "@/components/layout/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { usePrefersReducedMotion } from "@/lib/motion";
import { ServiceCard } from "./ServiceCard";
import { CompareTable } from "./CompareTable";
import { cn } from "@/lib/utils";

type ComparisonViewMode = "cards" | "table";

export function ServiceComparison() {
  const [viewMode, setViewMode] = React.useState<ComparisonViewMode>("cards");
  const [activeSlide, setActiveSlide] = React.useState(0);
  const carouselRef = React.useRef<HTMLDivElement>(null);
  const slideRefs = React.useRef<(HTMLLIElement | null)[]>([]);
  const prefersReducedMotion = usePrefersReducedMotion();

  const handleCarouselScroll = () => {
    const container = carouselRef.current;
    if (!container) return;
    const center = container.scrollLeft + container.clientWidth / 2;

    let closestIdx = 0;
    let minDistance = Number.POSITIVE_INFINITY;

    slideRefs.current.forEach((slide, idx) => {
      if (!slide) return;
      const slideCenter = slide.offsetLeft + slide.offsetWidth / 2;
      const dist = Math.abs(center - slideCenter);
      if (dist < minDistance) {
        minDistance = dist;
        closestIdx = idx;
      }
    });

    setActiveSlide(closestIdx);
  };

  const scrollToSlide = (idx: number) => {
    const clamped = Math.max(
      0,
      Math.min(SERVICE_COMPARISON_ITEMS.length - 1, idx)
    );
    setActiveSlide(clamped);
    const slide = slideRefs.current[clamped];
    const container = carouselRef.current;
    if (!slide || !container) return;

    const targetLeft =
      slide.offsetLeft - (container.clientWidth - slide.offsetWidth) / 2;
    container.scrollTo({
      left: Math.max(0, targetLeft),
      behavior: prefersReducedMotion ? "auto" : "smooth",
    });
  };

  const handleCarouselKeyDown = (e: React.KeyboardEvent<HTMLUListElement>) => {
    if (e.key === "ArrowRight") {
      e.preventDefault();
      scrollToSlide(activeSlide + 1);
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      scrollToSlide(activeSlide - 1);
    }
  };

  return (
    <Section className="border-y border-border/60 bg-surface/40">
      <div className="space-y-10 md:space-y-12">
        <SectionHeading
          eyebrow="Service Comparison"
          title="Compare outcomes, timelines and starting investment"
          description="Transparent launch scopes so you can start with what matters first."
          action={
            <div
              role="group"
              aria-label="Comparison view mode"
              className="inline-flex items-center rounded-card border border-border bg-surface-2/60 p-1"
            >
              <button
                type="button"
                aria-pressed={viewMode === "cards"}
                onClick={() => setViewMode("cards")}
                className={cn(
                  "inline-flex items-center gap-2 rounded-lg px-3.5 py-2 text-xs font-medium transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary",
                  viewMode === "cards"
                    ? "border border-border bg-surface text-text"
                    : "border border-transparent text-text-muted hover:text-text"
                )}
              >
                <LayoutGrid
                  strokeWidth={1.5}
                  aria-hidden="true"
                  className="h-3.5 w-3.5"
                />
                <span>Cards</span>
              </button>

              <button
                type="button"
                aria-pressed={viewMode === "table"}
                onClick={() => setViewMode("table")}
                className={cn(
                  "inline-flex items-center gap-2 rounded-lg px-3.5 py-2 text-xs font-medium transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary",
                  viewMode === "table"
                    ? "border border-border bg-surface text-text"
                    : "border border-transparent text-text-muted hover:text-text"
                )}
              >
                <Table2
                  strokeWidth={1.5}
                  aria-hidden="true"
                  className="h-3.5 w-3.5"
                />
                <span>Compare table</span>
              </button>
            </div>
          }
        />

        {viewMode === "cards" ? (
          <>
            {/* Desktop (>= 1024px): 3+2 Grid on lg, 5-Column Grid on xl */}
            <ul
              aria-label="Service comparison cards"
              className="hidden lg:grid lg:grid-cols-3 xl:grid-cols-5 gap-5 items-stretch"
            >
              {SERVICE_COMPARISON_ITEMS.map((item, idx) => (
                <li key={item.id} className="flex">
                  <ServiceCard item={item} index={idx} className="w-full" />
                </li>
              ))}
            </ul>

            {/* Mobile & Tablet (< 1024px): Horizontal Scroll-Snap Carousel + Dot Indicators */}
            <div className="lg:hidden space-y-5">
              <div
                ref={carouselRef}
                onScroll={handleCarouselScroll}
                className="-mx-5 px-5 overflow-x-auto snap-x snap-mandatory no-scrollbar pb-1"
              >
                <ul
                  tabIndex={0}
                  aria-label="Service comparison carousel (use left and right arrow keys to navigate)"
                  onKeyDown={handleCarouselKeyDown}
                  className="flex items-stretch gap-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-card"
                >
                  {SERVICE_COMPARISON_ITEMS.map((item, idx) => (
                    <li
                      key={item.id}
                      ref={(el) => {
                        slideRefs.current[idx] = el;
                      }}
                      className="w-[85%] sm:w-[60%] md:w-[46%] shrink-0 snap-center flex"
                    >
                      <ServiceCard item={item} index={idx} className="w-full" />
                    </li>
                  ))}
                </ul>
              </div>

              {/* Carousel Dot Indicators */}
              <div
                role="tablist"
                aria-label="Select service card"
                className="flex items-center justify-center gap-2"
              >
                {SERVICE_COMPARISON_ITEMS.map((item, idx) => {
                  const isActive = idx === activeSlide;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      aria-label={`Show ${item.name} comparison card`}
                      onClick={() => scrollToSlide(idx)}
                      className="group inline-flex h-8 items-center justify-center px-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-pill"
                    >
                      <span
                        className={cn(
                          "h-1.5 rounded-pill transition-colors duration-200",
                          isActive
                            ? "w-5 bg-text"
                            : "w-1.5 bg-border group-hover:bg-text-muted"
                        )}
                      />
                    </button>
                  );
                })}
              </div>
            </div>
          </>
        ) : (
          <CompareTable items={SERVICE_COMPARISON_ITEMS} />
        )}
      </div>
    </Section>
  );
}

export default ServiceComparison;
