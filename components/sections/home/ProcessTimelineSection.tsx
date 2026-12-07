"use client";

import * as React from "react";
import { CheckCircle2 } from "lucide-react";
import { PROCESS_STEPS } from "@/content/home";
import { Section } from "@/components/layout/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Card } from "@/components/ui/Card";
import { usePrefersReducedMotion } from "@/lib/motion";
import { cn } from "@/lib/utils";

/**
 * Section 4.2 #4 & Section 5.4 - How We Work (ProcessTimeline):
 * Dynamically imports GSAP + ScrollTrigger so GSAP is code-split out of the initial JS bundle.
 */
export function ProcessTimelineSection() {
  const prefersReducedMotion = usePrefersReducedMotion();
  const containerRef = React.useRef<HTMLDivElement>(null);
  const lineRef = React.useRef<HTMLDivElement>(null);
  const [activeStep, setActiveStep] = React.useState(0);

  React.useEffect(() => {
    if (prefersReducedMotion) return;
    if (typeof window === "undefined" || !containerRef.current || !lineRef.current) return;

    let cancelled = false;
    let revertFn: (() => void) | undefined;
    let observer: IntersectionObserver | null = null;

    const init = () =>
      Promise.all([import("gsap"), import("gsap/ScrollTrigger")])
      .then(([gsapMod, stMod]) => {
        if (cancelled || !containerRef.current || !lineRef.current) return;
        const gsap = gsapMod.default;
        const { ScrollTrigger } = stMod;
        gsap.registerPlugin(ScrollTrigger);

        const ctx = gsap.context(() => {
          gsap.fromTo(
            lineRef.current,
            { scaleX: 0 },
            {
              scaleX: 1,
              ease: "none",
              scrollTrigger: {
                trigger: containerRef.current,
                start: "top 72%",
                end: "bottom 42%",
                scrub: 0.4,
                onUpdate: (self) => {
                  const idx = Math.min(
                    PROCESS_STEPS.length - 1,
                    Math.floor(self.progress * PROCESS_STEPS.length)
                  );
                  setActiveStep(idx);
                },
              },
            }
          );
        }, containerRef);

        revertFn = () => ctx.revert();
      })
      .catch(() => {});

    // GSAP (about 110 KB) is only needed once this section is near the viewport,
    // so it is not downloaded or parsed during the first load.
    if (typeof IntersectionObserver === "undefined") {
      void init();
    } else {
      observer = new IntersectionObserver(
        (entries) => {
          if (entries.some((e) => e.isIntersecting)) {
            observer?.disconnect();
            observer = null;
            void init();
          }
        },
        { rootMargin: "800px 0px" }
      );
      observer.observe(containerRef.current);
    }

    return () => {
      cancelled = true;
      observer?.disconnect();
      revertFn?.();
    };
  }, [prefersReducedMotion]);

  return (
    <Section className="border-y border-border/60 bg-surface/40">
      <div ref={containerRef} className="space-y-12 md:space-y-14">
        <SectionHeading
          eyebrow="How We Work"
          title="Four clear steps from problem to launch"
          description="No endless meetings or vague timelines. Every project follows four predictable stages."
        />

        {/* Horizontal Progress Bar (Desktop) */}
        <div className="relative hidden lg:block h-[2px] w-full bg-border overflow-hidden">
          <div
            ref={lineRef}
            style={{ transformOrigin: "left" }}
            className="h-full w-full bg-primary will-change-transform"
          />
        </div>

        {/* 4 Steps Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-7">
          {PROCESS_STEPS.map((item, idx) => {
            const isActivated = prefersReducedMotion || idx <= activeStep;
            return (
              <Card
                key={item.step}
                variant={isActivated ? "elevated" : "default"}
                className={cn(
                  "flex flex-col justify-between gap-8 transition-all duration-250 hover:border-primary/50 hover:shadow-[var(--shadow-card-hover)] hover:-translate-y-0.5",
                  isActivated && "border-primary/50"
                )}
              >
                <div className="space-y-3.5">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-medium tabular-nums text-primary">
                      Step {item.step}
                    </span>
                    <CheckCircle2
                      strokeWidth={1.5}
                      className={cn(
                        "h-4 w-4 transition-colors",
                        isActivated ? "text-primary" : "text-border"
                      )}
                    />
                  </div>
                  <h3 className="font-heading text-xl font-semibold text-text">
                    {item.title}
                  </h3>
                  <p className="text-small text-text-muted leading-relaxed">
                    {item.summary}
                  </p>
                </div>

                <div className="pt-3.5 border-t border-border/60">
                  <p className="text-xs font-medium text-primary">
                    {item.deliverable}
                  </p>
                </div>
              </Card>
            );
          })}
        </div>
      </div>
    </Section>
  );
}

export default ProcessTimelineSection;
