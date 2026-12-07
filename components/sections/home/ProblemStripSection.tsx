"use client";

import * as React from "react";
import Link from "next/link";
import { AnimatePresence, motion, useInView } from "framer-motion";
import { ArrowRight, Check, MousePointer2 } from "lucide-react";
import { PROBLEM_CARDS } from "@/content/home";
import { Section } from "@/components/layout/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import {
  ProblemIllustration,
  type ProblemPhase,
} from "@/components/illustrations/problems";
import {
  EASE_STANDARD,
  useIsFinePointer,
  usePrefersReducedMotion,
} from "@/lib/motion";
import { cn } from "@/lib/utils";

const HOVER_ENTER_DELAY_MS = 150;
const HOVER_LEAVE_DELAY_MS = 250;
const PEEK_DELAY_MS = 800;
const PEEK_HOLD_MS = 1600;
const LIVE_REGION_DEBOUNCE_MS = 300;

export function ProblemStripSection() {
  const prefersReducedMotion = usePrefersReducedMotion();
  const isFinePointer = useIsFinePointer();
  const stageRef = React.useRef<HTMLDivElement>(null);
  const stageInViewOnce = useInView(stageRef, { once: true, amount: 0.5 });

  const [selectedIndex, setSelectedIndex] = React.useState(0);
  const [phase, setPhase] = React.useState<ProblemPhase>("without");
  const [announcedText, setAnnouncedText] = React.useState("");

  const desktopTabRefs = React.useRef<(HTMLButtonElement | null)[]>([]);
  const mobileTabRefs = React.useRef<(HTMLButtonElement | null)[]>([]);

  const enterTimerRef = React.useRef<number | null>(null);
  const leaveTimerRef = React.useRef<number | null>(null);
  const peekStartTimerRef = React.useRef<number | null>(null);
  const peekEndTimerRef = React.useRef<number | null>(null);
  const userInteractedRef = React.useRef(false);
  const peekPlayedRef = React.useRef(false);
  const manualOverrideRef = React.useRef<ProblemPhase | null>(null);

  const clearHoverTimers = React.useCallback(() => {
    if (enterTimerRef.current !== null) {
      window.clearTimeout(enterTimerRef.current);
      enterTimerRef.current = null;
    }
    if (leaveTimerRef.current !== null) {
      window.clearTimeout(leaveTimerRef.current);
      leaveTimerRef.current = null;
    }
  }, []);

  const cancelPeek = React.useCallback(() => {
    userInteractedRef.current = true;
    if (peekStartTimerRef.current !== null) {
      window.clearTimeout(peekStartTimerRef.current);
      peekStartTimerRef.current = null;
    }
    if (peekEndTimerRef.current !== null) {
      window.clearTimeout(peekEndTimerRef.current);
      peekEndTimerRef.current = null;
    }
  }, []);

  React.useEffect(() => {
    return () => {
      clearHoverTimers();
      cancelPeek();
    };
  }, [clearHoverTimers, cancelPeek]);

  // One-time peek on first viewport entry (first tab only, once per page load)
  React.useEffect(() => {
    if (
      !stageInViewOnce ||
      prefersReducedMotion ||
      userInteractedRef.current ||
      peekPlayedRef.current ||
      selectedIndex !== 0
    ) {
      return;
    }

    peekPlayedRef.current = true;
    peekStartTimerRef.current = window.setTimeout(() => {
      if (userInteractedRef.current) return;
      setPhase("with");
      peekEndTimerRef.current = window.setTimeout(() => {
        if (userInteractedRef.current) return;
        setPhase("without");
      }, PEEK_HOLD_MS);
    }, PEEK_DELAY_MS);

    return () => {
      if (peekStartTimerRef.current !== null) {
        window.clearTimeout(peekStartTimerRef.current);
        peekStartTimerRef.current = null;
      }
      if (peekEndTimerRef.current !== null) {
        window.clearTimeout(peekEndTimerRef.current);
        peekEndTimerRef.current = null;
      }
    };
  }, [stageInViewOnce, prefersReducedMotion, selectedIndex]);

  const activeCard = PROBLEM_CARDS[selectedIndex] ?? PROBLEM_CARDS[0];

  // Debounced polite live-region announcement on phase change (300ms)
  React.useEffect(() => {
    const t = window.setTimeout(() => {
      setAnnouncedText(
        phase === "with"
          ? `Showing: with EliavaTech, ${activeCard.outcome}`
          : "Showing: without EliavaTech"
      );
    }, LIVE_REGION_DEBOUNCE_MS);
    return () => window.clearTimeout(t);
  }, [phase, activeCard.outcome]);

  const selectTabManually = (idx: number) => {
    cancelPeek();
    clearHoverTimers();
    manualOverrideRef.current = null;
    setSelectedIndex(idx);
    setPhase("without");
  };

  const handleManualPhase = (targetPhase: ProblemPhase) => {
    cancelPeek();
    clearHoverTimers();
    manualOverrideRef.current = targetPhase;
    setPhase(targetPhase);
  };

  const handleStagePointerEnter = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse" && e.pointerType !== "pen") return;
    cancelPeek();
    if (leaveTimerRef.current !== null) {
      window.clearTimeout(leaveTimerRef.current);
      leaveTimerRef.current = null;
    }
    if (manualOverrideRef.current !== null) return;
    if (enterTimerRef.current !== null) {
      window.clearTimeout(enterTimerRef.current);
    }
    enterTimerRef.current = window.setTimeout(() => {
      enterTimerRef.current = null;
      setPhase("with");
    }, HOVER_ENTER_DELAY_MS);
  };

  const handleStagePointerLeave = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse" && e.pointerType !== "pen") return;
    cancelPeek();
    manualOverrideRef.current = null;
    if (enterTimerRef.current !== null) {
      window.clearTimeout(enterTimerRef.current);
      enterTimerRef.current = null;
    }
    if (leaveTimerRef.current !== null) {
      window.clearTimeout(leaveTimerRef.current);
    }
    leaveTimerRef.current = window.setTimeout(() => {
      leaveTimerRef.current = null;
      setPhase("without");
    }, HOVER_LEAVE_DELAY_MS);
  };

  const handleStagePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "touch") return;
    const target = e.target as HTMLElement | null;
    if (target?.closest("[data-phase-control='true']")) return;
    cancelPeek();
    clearHoverTimers();
    setPhase((prev) => (prev === "with" ? "without" : "with"));
  };

  const handleStageFocus = (e: React.FocusEvent<HTMLDivElement>) => {
    if (e.target !== e.currentTarget) return;
    cancelPeek();
    clearHoverTimers();
    setPhase("with");
  };

  const handleStageBlur = (e: React.FocusEvent<HTMLDivElement>) => {
    if (
      e.relatedTarget &&
      e.currentTarget.contains(e.relatedTarget as Node)
    ) {
      return;
    }
    clearHoverTimers();
    manualOverrideRef.current = null;
    setPhase("without");
  };

  const handleKeyDown = (
    e: React.KeyboardEvent<HTMLButtonElement>,
    idx: number,
    refs: React.MutableRefObject<(HTMLButtonElement | null)[]>
  ) => {
    const count = PROBLEM_CARDS.length;
    if (e.key === "ArrowDown" || e.key === "ArrowRight") {
      e.preventDefault();
      const next = (idx + 1) % count;
      selectTabManually(next);
      refs.current[next]?.focus();
    } else if (e.key === "ArrowUp" || e.key === "ArrowLeft") {
      e.preventDefault();
      const prev = (idx - 1 + count) % count;
      selectTabManually(prev);
      refs.current[prev]?.focus();
    } else if (e.key === "Home") {
      e.preventDefault();
      selectTabManually(0);
      refs.current[0]?.focus();
    } else if (e.key === "End") {
      e.preventDefault();
      selectTabManually(count - 1);
      refs.current[count - 1]?.focus();
    }
  };

  return (
    <Section className="border-b border-border/60 bg-bg">
      <div className="space-y-8 md:space-y-12">
        <SectionHeading
          eyebrow="Common Business Problems"
          title="Customer problems first. Technology second"
          description="Manual work costs growing businesses enquiries, orders, and time every day."
        />

        {/* Mobile (<1024px) Horizontal Snap-Scroll Chip Row */}
        <div className="lg:hidden rounded-card border border-border bg-surface-2/60 p-1.5">
          <div
            role="tablist"
            aria-label="Common business problems"
            aria-orientation="horizontal"
            className="flex items-center gap-1 overflow-x-auto snap-x snap-mandatory no-scrollbar chips-edge-mask"
          >
            {PROBLEM_CARDS.map((card, idx) => {
              const isSelected = idx === selectedIndex;
              const num = String(idx + 1).padStart(2, "0");
              return (
                <button
                  key={card.id}
                  ref={(el) => {
                    mobileTabRefs.current[idx] = el;
                  }}
                  type="button"
                  role="tab"
                  id={`problem-mobile-tab-${card.id}`}
                  aria-selected={isSelected}
                  aria-controls={`problem-stage-${card.id}`}
                  tabIndex={isSelected ? 0 : -1}
                  onClick={() => selectTabManually(idx)}
                  onKeyDown={(e) => handleKeyDown(e, idx, mobileTabRefs)}
                  className={cn(
                    "snap-start shrink-0 min-h-11 inline-flex items-center gap-2 rounded-lg px-3.5 py-2 text-small font-medium whitespace-nowrap transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary",
                    isSelected
                      ? "border border-border bg-surface text-text"
                      : "border border-transparent text-text-muted hover:text-text"
                  )}
                >
                  <span className="font-mono text-xs text-text-muted">
                    {num}
                  </span>
                  <span>{card.title}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* 12-Col Body: Left Vertical Tablist (cols 1-5) + Right Guided Stage (cols 6-12) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch gap-6 lg:gap-16">
          {/* LEFT (lg: cols 1-5): Vertical Tablist */}
          <div
            role="tablist"
            aria-label="Common business problems"
            aria-orientation="vertical"
            className="hidden lg:flex lg:col-span-5 flex-col justify-between border-t border-border"
          >
            {PROBLEM_CARDS.map((card, idx) => {
              const isSelected = idx === selectedIndex;
              const num = String(idx + 1).padStart(2, "0");
              const outcomeId = `problem-outcome-${card.id}`;

              return (
                <div
                  key={card.id}
                  className="relative border-b border-border py-4"
                >
                  <button
                    ref={(el) => {
                      desktopTabRefs.current[idx] = el;
                    }}
                    type="button"
                    role="tab"
                    id={`problem-tab-${card.id}`}
                    aria-selected={isSelected}
                    aria-controls={`problem-stage-${card.id}`}
                    aria-describedby={isSelected ? outcomeId : undefined}
                    tabIndex={isSelected ? 0 : -1}
                    onClick={() => selectTabManually(idx)}
                    onKeyDown={(e) => handleKeyDown(e, idx, desktopTabRefs)}
                    className="group flex w-full items-baseline gap-4 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-xs"
                  >
                    <span className="font-mono text-xs text-text-muted tabular-nums">
                      {num}
                    </span>
                    <span
                      className={cn(
                        "font-heading text-lg font-semibold transition-colors duration-150",
                        isSelected
                          ? "text-text"
                          : "text-text-muted group-hover:text-text"
                      )}
                    >
                      {card.title}
                    </span>
                  </button>

                  {isSelected && (
                    <div className="mt-2 pl-8 space-y-2">
                      <p
                        id={outcomeId}
                        className="text-small text-text-muted leading-relaxed"
                      >
                        {card.promise}
                      </p>
                      <Link
                        href={card.serviceHref}
                        onClick={cancelPeek}
                        className="inline-flex items-center gap-1.5 text-small font-medium text-primary hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-xs"
                      >
                        <span>See {card.serviceLabel}</span>
                        <ArrowRight
                          strokeWidth={1.75}
                          aria-hidden="true"
                          className="h-3.5 w-3.5"
                        />
                      </Link>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
          {/* RIGHT (lg: cols 6-12): Single Fixed-Height Guided Stage */}
          <div
            ref={stageRef}
            id={`problem-stage-${activeCard.id}`}
            role="group"
            tabIndex={0}
            aria-label={`Before and after preview: ${activeCard.title}`}
            onPointerEnter={handleStagePointerEnter}
            onPointerLeave={handleStagePointerLeave}
            onPointerUp={handleStagePointerUp}
            onFocus={handleStageFocus}
            onBlur={handleStageBlur}
            className={cn(
              "lg:col-span-7 flex h-[320px] md:h-[380px] lg:h-[440px] flex-col justify-between overflow-hidden rounded-card border bg-surface-2/40 transition-colors duration-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary",
              phase === "with" ? "border-primary/40" : "border-border",
              isFinePointer && "cursor-pointer"
            )}
          >
            {/* Debounced Polite Screen-Reader Live Region */}
            <p className="sr-only" aria-live="polite" aria-atomic="true">
              {announcedText}
            </p>

            {/* Top Bar: Segmented Phase Control with Sliding Active Thumb */}
            <div className="flex items-center justify-end px-5 pt-4 sm:px-6 lg:px-8 lg:pt-6">
              <div
                data-phase-control="true"
                role="group"
                aria-label="Scene comparison phase"
                className="relative grid grid-cols-2 items-center rounded-lg border border-border bg-surface p-1"
              >
                {/* Sliding Active Thumb */}
                <span
                  aria-hidden="true"
                  className={cn(
                    "pointer-events-none absolute bottom-1 left-1 top-1 w-[calc(50%-4px)] rounded-md transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]",
                    phase === "with"
                      ? "translate-x-full bg-primary"
                      : "translate-x-0 bg-surface-2"
                  )}
                />

                <button
                  type="button"
                  aria-pressed={phase === "without"}
                  onClick={(e) => {
                    e.stopPropagation();
                    handleManualPhase("without");
                  }}
                  className={cn(
                    "relative z-10 min-h-8 rounded-md px-3 py-1 text-center text-xs font-medium whitespace-nowrap transition-colors duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary",
                    phase === "without"
                      ? "text-text"
                      : "text-text-muted hover:text-text"
                  )}
                >
                  Without
                </button>
                <button
                  type="button"
                  aria-pressed={phase === "with"}
                  onClick={(e) => {
                    e.stopPropagation();
                    handleManualPhase("with");
                  }}
                  className={cn(
                    "relative z-10 min-h-8 rounded-md px-3 py-1 text-center text-xs font-medium whitespace-nowrap transition-colors duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary",
                    phase === "with"
                      ? "text-on-primary"
                      : "text-text-muted hover:text-text"
                  )}
                >
                  With EliavaTech
                </button>
              </div>
            </div>

            {/* Center: Large Readable Scene (outgoing 250ms fade-out, incoming 450ms fade-in) */}
            <div className="flex flex-1 min-h-0 items-center justify-center px-5 py-2 sm:px-6 lg:px-8">
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={activeCard.id}
                  initial={{ opacity: 0 }}
                  animate={{
                    opacity: 1,
                    transition: {
                      duration: prefersReducedMotion ? 0 : 0.45,
                      ease: EASE_STANDARD,
                    },
                  }}
                  exit={{
                    opacity: 0,
                    transition: {
                      duration: prefersReducedMotion ? 0 : 0.25,
                      ease: EASE_STANDARD,
                    },
                  }}
                  className="flex w-full items-center justify-center"
                >
                  <ProblemIllustration id={activeCard.id} phase={phase} />
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Full-Width Bottom Affordance Bar */}
            <div className="relative flex min-h-[46px] w-full items-center border-t border-border bg-surface/60 px-4 py-3">
              {/* Without State Prompt */}
              <div
                className={cn(
                  "flex items-center gap-2 text-small text-text-muted transition-opacity duration-400 ease-[cubic-bezier(0.22,1,0.36,1)]",
                  phase === "without"
                    ? "opacity-100"
                    : "pointer-events-none opacity-0"
                )}
              >
                <MousePointer2
                  strokeWidth={1.5}
                  aria-hidden="true"
                  className="h-4 w-4 shrink-0 text-text-muted"
                />
                <span>
                  {isFinePointer
                    ? "Hover to see it solved"
                    : "Tap to see it solved"}
                </span>
              </div>

              {/* With State Outcome */}
              <div
                className={cn(
                  "absolute inset-x-4 flex items-center gap-2 text-small font-medium text-text transition-opacity duration-400 ease-[cubic-bezier(0.22,1,0.36,1)]",
                  phase === "with"
                    ? "opacity-100"
                    : "pointer-events-none opacity-0"
                )}
              >
                <Check
                  strokeWidth={2}
                  aria-hidden="true"
                  className="h-4 w-4 shrink-0 text-success"
                />
                <span>{activeCard.outcome}</span>
              </div>
            </div>
          </div>

          {/* Mobile (<1024px) Active Outcome Sentence & Service Link Below Stage */}
          <div className="lg:hidden flex flex-wrap items-center justify-between gap-3 pt-1">
            <p className="text-small text-text-muted leading-relaxed">
              {activeCard.promise}
            </p>
            <Link
              href={activeCard.serviceHref}
              onClick={cancelPeek}
              className="inline-flex min-h-11 items-center gap-1.5 text-small font-medium text-primary hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-xs"
            >
              <span>See {activeCard.serviceLabel}</span>
              <ArrowRight
                strokeWidth={1.75}
                aria-hidden="true"
                className="h-3.5 w-3.5"
              />
            </Link>
          </div>
        </div>
      </div>
    </Section>
  );
}

export default ProblemStripSection;
