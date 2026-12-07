"use client";

import * as React from "react";
import { motion } from "framer-motion";
import {
  CalendarCheck,
  CheckCheck,
  Pause,
  Play,
  Send,
  UserCheck,
} from "lucide-react";
import { WHATSAPP_DEMO_MESSAGES } from "@/content/home";
import { Badge } from "@/components/ui/Badge";
import {
  EASE_STANDARD,
  MOTION_DURATION,
  SPRING_PLAYFUL,
  usePrefersReducedMotion,
} from "@/lib/motion";
import { cn } from "@/lib/utils";

export type WhatsAppDemoPhase =
  | "m1"
  | "m2"
  | "m3"
  | "m4"
  | "booked"
  | "lead"
  | "fadeout";

export interface WhatsAppDemoProps {
  onActivePointsChange?: (activeCount: number) => void;
}

export function WhatsAppDemo({ onActivePointsChange }: WhatsAppDemoProps) {
  const reduced = usePrefersReducedMotion();
  const [phase, setPhase] = React.useState<WhatsAppDemoPhase>("m1");
  const [typing, setTyping] = React.useState(false);
  const [paused, setPaused] = React.useState(false);

  const effectivePhase: WhatsAppDemoPhase = reduced ? "lead" : phase;

  const activePointCount = React.useMemo(() => {
    if (reduced) return 3;
    switch (effectivePhase) {
      case "m2":
      case "m3":
        return 1;
      case "m4":
      case "booked":
        return 2;
      case "lead":
        return 3;
      case "m1":
      case "fadeout":
      default:
        return 0;
    }
  }, [effectivePhase, reduced]);

  React.useEffect(() => {
    onActivePointsChange?.(activePointCount);
  }, [activePointCount, onActivePointsChange]);

  React.useEffect(() => {
    if (reduced || paused) return;

    if (phase === "m1") {
      const t1 = window.setTimeout(() => setTyping(true), 450);
      const t2 = window.setTimeout(() => {
        setTyping(false);
        setPhase("m2");
      }, 2100);
      return () => {
        window.clearTimeout(t1);
        window.clearTimeout(t2);
      };
    }

    if (phase === "m2") {
      const t = window.setTimeout(() => setPhase("m3"), 1900);
      return () => window.clearTimeout(t);
    }

    if (phase === "m3") {
      const t1 = window.setTimeout(() => setTyping(true), 450);
      const t2 = window.setTimeout(() => {
        setTyping(false);
        setPhase("m4");
      }, 2100);
      return () => {
        window.clearTimeout(t1);
        window.clearTimeout(t2);
      };
    }

    if (phase === "m4") {
      const t = window.setTimeout(() => setPhase("booked"), 400);
      return () => window.clearTimeout(t);
    }

    if (phase === "booked") {
      const t = window.setTimeout(() => setPhase("lead"), 1200);
      return () => window.clearTimeout(t);
    }

    if (phase === "lead") {
      const t = window.setTimeout(() => setPhase("fadeout"), 5000);
      return () => window.clearTimeout(t);
    }

    if (phase === "fadeout") {
      const t = window.setTimeout(() => {
        setTyping(false);
        setPhase("m1");
      }, 300);
      return () => window.clearTimeout(t);
    }
  }, [phase, paused, reduced]);

  const visibleCount = React.useMemo(() => {
    if (reduced) return 4;
    switch (effectivePhase) {
      case "m1":
        return 1;
      case "m2":
        return 2;
      case "m3":
        return 3;
      case "m4":
      case "booked":
      case "lead":
      case "fadeout":
        return 4;
    }
  }, [effectivePhase, reduced]);

  const isFadingOut = !reduced && effectivePhase === "fadeout";
  const showBookedCard =
    reduced || effectivePhase === "booked" || effectivePhase === "lead";
  const showLeadCard = reduced || effectivePhase === "lead";
  const messages = WHATSAPP_DEMO_MESSAGES.slice(0, visibleCount);

  return (
    <div
      className="relative h-auto lg:h-full w-full rounded-card border border-border overflow-hidden bg-surface-2/60 p-5 lg:p-0 flex flex-col lg:flex-row items-center justify-center gap-4 lg:gap-0"
      style={{
        backgroundImage: [
          "radial-gradient(circle at 50% 50%, color-mix(in srgb, var(--primary) 8%, transparent) 0%, transparent 65%)",
          "radial-gradient(var(--border) 1px, transparent 1px)",
        ].join(", "),
        backgroundSize: "100% 100%, 20px 20px",
      }}
    >
      {/* Screen Reader Summary */}
      <p className="sr-only">
        Example: a customer messages a clinic on WhatsApp, gets instant replies,
        books a 6:15 PM slot, and the appointment and lead are saved
        automatically.
      </p>

      {/* Fixed-Size Phone Frame (never changes dimensions) */}
      <div className="relative z-10 w-full max-w-[320px] lg:w-[320px] h-[560px] shrink-0 rounded-[32px] border border-border bg-surface p-2">
        {/* Reachable Pause/Play Button (kept outside aria-hidden) */}
        {!reduced && (
          <button
            type="button"
            onClick={() => setPaused((p) => !p)}
            aria-label={paused ? "Play chat animation" : "Pause chat animation"}
            aria-pressed={paused}
            className="absolute right-3 top-[15px] z-30 inline-flex h-11 w-11 items-center justify-center rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
          >
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-border bg-surface text-text-muted transition-colors hover:bg-surface-2 hover:text-text">
              {paused ? (
                <Play strokeWidth={1.75} className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
              ) : (
                <Pause strokeWidth={1.75} className="h-3.5 w-3.5" aria-hidden="true" />
              )}
            </span>
          </button>
        )}

        {/* Decorative Phone Screen */}
        <div
          aria-hidden="true"
          className="rounded-[24px] overflow-hidden flex flex-col h-full border border-border/60 bg-bg"
        >
          {/* Header Bar */}
          <div className="shrink-0 flex items-center justify-between gap-3 border-b border-border bg-surface-2 px-3.5 py-3 pr-12">
            <div className="flex items-center gap-2.5 min-w-0">
              <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-success/15 font-heading text-xs font-semibold text-success">
                CP
              </div>
              <div className="min-w-0">
                <p className="truncate text-small font-semibold text-text leading-tight">
                  CarePlus Clinic
                </p>
                <p className="mt-0.5 inline-flex items-center gap-1.5 text-xs text-text-muted leading-none">
                  <span className="h-1.5 w-1.5 rounded-full bg-success" />
                  <span>Online</span>
                </p>
              </div>
            </div>
          </div>

          {/* Message Area (top-aligned flow, fixed flex-1 height) */}
          <div
            className="flex-1 min-h-0 overflow-hidden bg-bg p-3.5 flex flex-col justify-start"
            style={{
              backgroundImage:
                "radial-gradient(color-mix(in srgb, var(--border) 40%, transparent) 1px, transparent 1px)",
              backgroundSize: "18px 18px",
            }}
          >
            <div className="flex justify-center mb-2.5">
              <span className="rounded-pill bg-surface-2 px-2.5 py-0.5 text-xs text-text-muted">
                Today
              </span>
            </div>

            <motion.div
              animate={{ opacity: isFadingOut ? 0 : 1 }}
              transition={{ duration: reduced ? 0 : 0.25, ease: EASE_STANDARD }}
              className="space-y-2.5"
            >
              {messages.map((msg) => {
                const isBot = msg.sender === "bot";
                return (
                  <motion.div
                    key={msg.id}
                    initial={reduced ? { opacity: 1 } : { opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      duration: reduced ? 0 : MOTION_DURATION.base,
                      ease: EASE_STANDARD,
                    }}
                    className={cn(
                      "flex flex-col max-w-[82%]",
                      isBot ? "mr-auto items-start" : "ml-auto items-end"
                    )}
                  >
                    <div
                      className={cn(
                        "rounded-2xl px-3 py-2 text-[13px] leading-5",
                        isBot
                          ? "rounded-bl-md border border-border bg-surface text-text"
                          : "rounded-br-md border border-success/25 bg-success/15 text-text"
                      )}
                    >
                      <p>{msg.text}</p>
                      <div className="mt-0.5 flex items-center justify-end gap-1 text-xs text-text-muted">
                        <span>{msg.time}</span>
                        <CheckCheck
                          strokeWidth={1.5}
                          className={cn("h-3.5 w-3.5", !isBot && "text-success")}
                        />
                      </div>
                    </div>
                  </motion.div>
                );
              })}

              {typing && !reduced && (
                <div className="inline-flex self-start items-center gap-1.5 rounded-2xl rounded-bl-md border border-border bg-surface px-3 py-2.5">
                  <span className="h-1.5 w-1.5 rounded-full bg-text-muted animate-pulse" />
                  <span className="h-1.5 w-1.5 rounded-full bg-text-muted animate-pulse [animation-delay:150ms]" />
                  <span className="h-1.5 w-1.5 rounded-full bg-text-muted animate-pulse [animation-delay:300ms]" />
                </div>
              )}
            </motion.div>
          </div>

          {/* Decorative Bottom Input Bar */}
          <div className="shrink-0 border-t border-border bg-surface-2 px-3 py-2.5 flex items-center gap-2">
            <div className="flex-1 h-9 rounded-pill border border-border bg-surface px-3.5 flex items-center">
              <span className="text-xs text-text-muted">Message</span>
            </div>
            <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-success text-white">
              <Send strokeWidth={1.75} className="h-3.5 w-3.5" />
            </span>
          </div>
        </div>
      </div>

      {/* Outcome Cards Container */}
      <div
        aria-hidden="true"
        className="w-full max-w-[320px] flex flex-col gap-3 min-h-[212px] lg:min-h-0 lg:w-auto lg:max-w-none lg:contents"
      >
        <motion.div
          initial={false}
          animate={
            showBookedCard
              ? { opacity: 1, y: 0, scale: 1 }
              : { opacity: 0, y: 12, scale: 0.96 }
          }
          transition={
            reduced
              ? { duration: 0 }
              : showBookedCard
              ? SPRING_PLAYFUL
              : { duration: 0.25, ease: EASE_STANDARD }
          }
          className={cn(
            "z-20 w-full lg:absolute lg:right-3 lg:top-24 xl:right-6 lg:w-[190px] xl:w-[230px] rounded-card border border-border bg-surface p-3.5 shadow-none",
            !showBookedCard && "pointer-events-none"
          )}
        >
          <div className="flex items-start gap-2.5">
            <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
              <CalendarCheck strokeWidth={1.75} className="h-4 w-4" />
            </span>
            <div className="min-w-0 space-y-1">
              <p className="text-small font-semibold text-text leading-snug">
                Appointment booked
              </p>
              <p className="text-xs text-text-muted leading-snug">
                Tomorrow, 6:15 PM
              </p>
              <p className="truncate text-xs text-text-muted leading-snug">
                Dr. Rao · Priya Nair
              </p>
              <div className="pt-1">
                <Badge variant="success" size="sm" dot>
                  Reminder set
                </Badge>
              </div>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={false}
          animate={
            showLeadCard
              ? { opacity: 1, y: 0, scale: 1 }
              : { opacity: 0, y: 12, scale: 0.96 }
          }
          transition={
            reduced
              ? { duration: 0 }
              : showLeadCard
              ? SPRING_PLAYFUL
              : { duration: 0.25, ease: EASE_STANDARD }
          }
          className={cn(
            "z-20 w-full lg:absolute lg:left-3 lg:bottom-20 xl:left-6 lg:w-[190px] xl:w-[210px] rounded-card border border-border bg-surface p-3.5 shadow-none",
            !showLeadCard && "pointer-events-none"
          )}
        >
          <div className="flex items-start gap-2.5">
            <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-success/15 text-success">
              <UserCheck strokeWidth={1.75} className="h-4 w-4" />
            </span>
            <div className="min-w-0 space-y-0.5">
              <p className="text-small font-semibold text-text leading-snug">
                Lead saved
              </p>
              <p className="truncate text-xs text-text-muted leading-snug">
                Priya Nair · via WhatsApp
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}

export default WhatsAppDemo;
