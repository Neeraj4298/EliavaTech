"use client";

import * as React from "react";
import { motion } from "framer-motion";
import { CalendarCheck, Check, CheckCheck, FileText, Search } from "lucide-react";
import type { ServiceSceneId } from "@/content/services";
import {
  EASE_STANDARD,
  MOTION_DURATION,
  usePrefersReducedMotion,
} from "@/lib/motion";
import { cn } from "@/lib/utils";

export interface ScrollSceneProps {
  sceneId: ServiceSceneId;
  active?: boolean;
}

const STAGGER_80MS = 0.08;

function WebDevelopmentScene({ reduced }: { reduced: boolean }) {
  const enter = (idx: number, axis: "y" | "x" = "y", offset = 10) =>
    reduced
      ? { initial: { opacity: 1, x: 0, y: 0 }, animate: { opacity: 1, x: 0, y: 0 } }
      : {
          initial:
            axis === "x"
              ? { opacity: 0, x: offset, y: 0 }
              : { opacity: 0, x: 0, y: offset },
          animate: { opacity: 1, x: 0, y: 0 },
          transition: {
            duration: MOTION_DURATION.slow,
            delay: idx * STAGGER_80MS,
            ease: EASE_STANDARD,
          },
        };

  return (
    <div
      aria-hidden="true"
      className="flex h-full w-full flex-col justify-center gap-2.5 sm:gap-3.5"
    >
      {/* Moving element 1: Search chip row + first result with primary left bar */}
      <motion.div
        {...enter(0, "y", 10)}
        className="flex items-center justify-between gap-2 rounded-lg border border-border bg-surface px-3 py-2 sm:px-3.5 sm:py-2.5"
      >
        <div className="flex items-center gap-2 min-w-0">
          <Search
            strokeWidth={1.5}
            className="h-3.5 w-3.5 sm:h-4 sm:w-4 shrink-0 text-text-muted"
          />
          <span className="hidden sm:inline-block rounded-md bg-surface-2 px-2 py-0.5 text-[13px] font-medium text-text-muted">
            Search
          </span>
          <span className="truncate text-[13px] font-medium text-text">
            dental clinic near me
          </span>
        </div>

        <div className="shrink-0 inline-flex items-center gap-1.5 border-l-2 border-primary pl-2">
          <span className="h-1.5 w-1.5 rounded-full bg-success shrink-0" />
          <span className="text-[13px] font-semibold text-text">
            CarePlus Clinic
          </span>
        </div>
      </motion.div>

      {/* Main stage: Browser wireframe left + Mobile frame (w-28) right */}
      <div className="flex flex-1 min-h-0 max-h-[340px] items-stretch gap-2.5 sm:gap-3">
        {/* Moving element 2: Browser wireframe (header, hero block, 3 section rows) */}
        <motion.div
          {...enter(1, "y", 12)}
          className="flex flex-1 flex-col justify-between rounded-card border border-border bg-surface p-2.5 sm:p-3.5 ring-1 ring-inset ring-border/60"
        >
          {/* Wireframe browser top bar */}
          <div className="flex items-center justify-between border-b border-border pb-1.5 sm:pb-2">
            <div className="flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-full bg-border" />
              <span className="h-2 w-2 rounded-full bg-border" />
              <span className="h-2 w-2 rounded-full bg-border" />
            </div>
            <span className="h-2 w-16 sm:w-24 rounded-full bg-surface-2" />
            <span className="text-xs text-text-muted">Sample data</span>
          </div>

          {/* Hero block */}
          <div className="my-1 sm:my-2.5 rounded-lg border border-border bg-surface-2/70 p-1.5 sm:p-3 space-y-1 sm:space-y-2">
            <div className="h-1.5 sm:h-2.5 w-2/5 rounded-full bg-text/80" />
            <div className="h-1.5 sm:h-2 w-3/4 rounded-full bg-text-muted/40" />
            <div className="pt-0.5">
              <span className="inline-block h-3 sm:h-4 w-12 sm:w-16 rounded-pill bg-text/85" />
            </div>
          </div>

          {/* Three section rows */}
          <div className="grid grid-cols-3 gap-1.5 sm:gap-2">
            <div className="h-6 sm:h-11 rounded-md border border-border bg-surface-2/40 p-1 sm:p-2 space-y-1">
              <div className="h-1 sm:h-1.5 w-5 sm:w-8 rounded-full bg-text/60" />
              <div className="h-1 sm:h-1.5 w-8 sm:w-12 rounded-full bg-border" />
            </div>
            <div className="h-6 sm:h-11 rounded-md border border-border bg-surface-2/40 p-1 sm:p-2 space-y-1">
              <div className="h-1 sm:h-1.5 w-6 sm:w-9 rounded-full bg-text/60" />
              <div className="h-1 sm:h-1.5 w-7 sm:w-11 rounded-full bg-border" />
            </div>
            <div className="h-6 sm:h-11 rounded-md border border-border bg-surface-2/40 p-1 sm:p-2 space-y-1">
              <div className="h-1 sm:h-1.5 w-5 sm:w-7 rounded-full bg-text/60" />
              <div className="h-1 sm:h-1.5 w-7 sm:w-10 rounded-full bg-border" />
            </div>
          </div>
        </motion.div>

        {/* Moving element 3: Small Mobile frame (w-28) sliding in on the right */}
        <motion.div
          {...enter(2, "x", 12)}
          className="w-28 shrink-0 rounded-card border border-border bg-surface p-2 sm:p-2.5 flex flex-col justify-between ring-1 ring-inset ring-border/60"
        >
          <div className="flex items-center justify-between border-b border-border pb-1 sm:pb-1.5">
            <span className="text-[13px] font-medium text-text-muted">
              Mobile
            </span>
            <span className="h-1.5 w-4 rounded-full bg-border" />
          </div>

          <div className="my-1.5 rounded-md border border-border bg-surface-2/70 p-1.5 sm:p-2 space-y-1">
            <div className="h-1.5 sm:h-2 w-3/4 rounded-full bg-text/80" />
            <div className="h-1.5 w-full rounded-full bg-text-muted/40" />
            <div className="h-2.5 sm:h-3 w-9 sm:w-10 rounded-pill bg-text/85" />
          </div>

          <div className="space-y-1">
            <div className="h-3.5 sm:h-5 rounded border border-border bg-surface-2/40" />
            <div className="h-3.5 sm:h-5 rounded border border-border bg-surface-2/40" />
            <div className="h-3.5 sm:h-5 rounded border border-border bg-surface-2/40" />
          </div>
        </motion.div>
      </div>
    </div>
  );
}
function EcommerceScene({ reduced }: { reduced: boolean }) {
  const enter = (idx: number) =>
    reduced
      ? { initial: { opacity: 1, y: 0 }, animate: { opacity: 1, y: 0 } }
      : {
          initial: { opacity: 0, y: 10 },
          animate: { opacity: 1, y: 0 },
          transition: {
            duration: MOTION_DURATION.slow,
            delay: idx * STAGGER_80MS,
            ease: EASE_STANDARD,
          },
        };

  return (
    <div
      aria-hidden="true"
      className="flex h-full w-full flex-col justify-center gap-3 sm:gap-4"
    >
      {/* Moving element 1: Product row with quantity selector (1/2/3) */}
      <motion.div
        {...enter(0)}
        className="flex items-center justify-between gap-3 rounded-card border border-border bg-surface px-4 py-3.5 sm:py-4 ring-1 ring-inset ring-border/60"
      >
        <div className="flex items-center gap-3 min-w-0">
          <div className="h-9 w-9 shrink-0 rounded-lg border border-border bg-surface-2" />
          <div className="space-y-1 min-w-0">
            <span className="block truncate font-heading text-small font-semibold text-text">
              Handloom Kurta
            </span>
            <div className="h-1.5 w-20 rounded-full bg-border" />
          </div>
        </div>

        <div className="inline-flex items-center gap-1.5">
          {[1, 2, 3].map((n) => (
            <span
              key={n}
              className={cn(
                "inline-flex h-7 w-7 items-center justify-center rounded-md border font-mono text-[13px] tabular-nums",
                n === 2
                  ? "border-primary bg-primary text-on-primary font-semibold"
                  : "border-border bg-surface-2/50 text-text-muted"
              )}
            >
              {n}
            </span>
          ))}
        </div>
      </motion.div>

      {/* Moving element 2: Cart summary ("2 items · ₹3,358") + "Paid by UPI" with 6px success dot */}
      <motion.div
        {...enter(1)}
        className="flex flex-wrap items-center justify-between gap-3 rounded-card border border-border bg-surface px-4 py-3.5 sm:py-4 ring-1 ring-inset ring-border/60"
      >
        <span className="font-mono text-small font-semibold text-text tabular-nums">
          2 items · ₹3,358
        </span>
        <span className="inline-flex items-center gap-2 text-[13px] font-medium text-text">
          <span className="h-1.5 w-1.5 rounded-full bg-success shrink-0" />
          <span>Paid by UPI</span>
        </span>
      </motion.div>

      {/* Moving element 3: "GST invoice" document card sliding in */}
      <motion.div
        {...enter(2)}
        className="flex items-center justify-between gap-3 rounded-card border border-border bg-surface px-4 py-3.5 sm:py-4 ring-1 ring-inset ring-border/60"
      >
        <div className="flex items-center gap-2.5">
          <FileText
            strokeWidth={1.5}
            className="h-4 w-4 shrink-0 text-text-muted"
          />
          <span className="text-small font-semibold text-text">
            GST invoice
          </span>
        </div>
        <span className="text-xs text-text-muted">Sample data</span>
      </motion.div>
    </div>
  );
}

function WhatsAppScene({ reduced }: { reduced: boolean }) {
  const enter = (idx: number) =>
    reduced
      ? { initial: { opacity: 1, y: 0 }, animate: { opacity: 1, y: 0 } }
      : {
          initial: { opacity: 0, y: 10 },
          animate: { opacity: 1, y: 0 },
          transition: {
            duration: MOTION_DURATION.slow,
            delay: idx * STAGGER_80MS,
            ease: EASE_STANDARD,
          },
        };

  return (
    <div
      aria-hidden="true"
      className="flex h-full w-full items-center justify-center"
    >
      <div className="grid w-full grid-cols-1 sm:grid-cols-12 items-stretch gap-3">
        {/* Left: 3 compact WhatsAppDemo bubbles */}
        <div className="sm:col-span-7 flex flex-col justify-center gap-2.5 rounded-card border border-border bg-surface p-4 ring-1 ring-inset ring-border/60">
          {/* Moving element 1: User bubble */}
          <motion.div
            {...enter(0)}
            className="ml-auto max-w-[85%] rounded-2xl rounded-br-md border border-border bg-surface-2 px-3.5 py-2 text-[13px] text-text"
          >
            <div className="flex items-center justify-between gap-2">
              <span>6:15 PM slot?</span>
              <CheckCheck
                strokeWidth={1.5}
                className="h-3.5 w-3.5 text-text-muted"
              />
            </div>
          </motion.div>

          {/* Moving element 2: Bot reply bubbles */}
          <motion.div {...enter(1)} className="space-y-2">
            <div className="mr-auto max-w-[85%] rounded-2xl rounded-bl-md border border-border bg-surface-2/50 px-3.5 py-2 text-[13px] text-text">
              Dr. Rao available
            </div>
            <div className="mr-auto max-w-[85%] rounded-2xl rounded-bl-md border border-border bg-surface-2/50 px-3.5 py-2 text-[13px] font-medium text-text">
              Confirmed
            </div>
          </motion.div>
        </div>

        {/* Moving element 3: "Appointment booked" card */}
        <motion.div
          {...enter(2)}
          className="sm:col-span-5 flex flex-col justify-between gap-4 rounded-card border border-border bg-surface p-4 ring-1 ring-inset ring-border/60"
        >
          <div className="flex items-center justify-between">
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-border bg-surface-2 text-primary">
              <CalendarCheck strokeWidth={1.75} className="h-4 w-4" />
            </span>
            <span className="h-1.5 w-1.5 rounded-full bg-success shrink-0" />
          </div>

          <div className="space-y-2">
            <p className="font-heading text-small font-semibold text-text">
              Appointment booked
            </p>
            <div className="h-1.5 w-20 rounded-full bg-border" />
            <p className="text-xs text-text-muted">Sample data</p>
          </div>
        </motion.div>
      </div>
    </div>
  );
}

function CustomSoftwareScene({ reduced }: { reduced: boolean }) {
  const enter = (idx: number, axis: "x" | "y" = "y", offset = 10) =>
    reduced
      ? { initial: { opacity: 1, x: 0, y: 0 }, animate: { opacity: 1, x: 0, y: 0 } }
      : {
          initial:
            axis === "x"
              ? { opacity: 0, x: offset, y: 0 }
              : { opacity: 0, x: 0, y: offset },
          animate: { opacity: 1, x: 0, y: 0 },
          transition: {
            duration: MOTION_DURATION.slow,
            delay: idx * STAGGER_80MS,
            ease: EASE_STANDARD,
          },
        };

  return (
    <div
      aria-hidden="true"
      className="flex h-full w-full items-center justify-center"
    >
      {/* 4-column pipeline: New, Brochure sent, Visit, Negotiation */}
      <div className="grid w-full h-full max-h-[320px] grid-cols-2 sm:grid-cols-4 gap-2.5">
        {/* Column 1: New */}
        <div className="flex flex-col justify-between rounded-card border border-border bg-surface p-3 ring-1 ring-inset ring-border/60">
          <div className="space-y-2.5">
            <span className="block border-b border-border pb-1.5 text-[13px] font-medium text-text-muted">
              New
            </span>
            {/* Moving element 1: Chip #L-102 */}
            <motion.div
              {...enter(0, "y", 8)}
              className="rounded-lg border border-border bg-surface-2/60 p-2.5 space-y-1.5"
            >
              <span className="block font-mono text-[13px] font-medium text-text tabular-nums">
                #L-102
              </span>
              <div className="h-1.5 w-3/4 rounded-full bg-border" />
            </motion.div>
          </div>
          <div className="h-6 rounded-md border border-border/60 bg-surface-2/30" />
        </div>

        {/* Column 2: Brochure sent */}
        <div className="flex flex-col justify-between rounded-card border border-border bg-surface p-3 ring-1 ring-inset ring-border/60">
          <div className="space-y-2.5">
            <span className="block border-b border-border pb-1.5 text-[13px] font-medium text-text-muted">
              Brochure sent
            </span>
            {/* Moving element 2: Chip #L-103 */}
            <motion.div
              {...enter(1, "y", 8)}
              className="rounded-lg border border-border bg-surface-2/60 p-2.5 space-y-1.5"
            >
              <span className="block font-mono text-[13px] font-medium text-text tabular-nums">
                #L-103
              </span>
              <div className="h-1.5 w-2/3 rounded-full bg-border" />
            </motion.div>
          </div>
          <div className="h-6 rounded-md border border-border/60 bg-surface-2/30" />
        </div>

        {/* Column 3: Visit (chip #L-104 translates between columns on entrance) */}
        <div className="flex flex-col justify-between rounded-card border border-border bg-surface p-3 ring-1 ring-inset ring-border/60">
          <div className="space-y-2.5">
            <span className="block border-b border-border pb-1.5 text-[13px] font-medium text-text-muted">
              Visit
            </span>
            {/* Moving element 3: Chip #L-104 translating horizontally from Brochure sent -> Visit */}
            <motion.div
              {...enter(2, "x", -64)}
              className="rounded-lg border border-primary bg-surface-2 p-2.5 space-y-1.5"
            >
              <div className="flex items-center justify-between">
                <span className="font-mono text-[13px] font-semibold text-text tabular-nums">
                  #L-104
                </span>
                <span className="h-1.5 w-1.5 rounded-full bg-success shrink-0" />
              </div>
              <div className="h-1.5 w-4/5 rounded-full bg-text/60" />
            </motion.div>
          </div>
          <div className="h-6 rounded-md border border-border/60 bg-surface-2/30" />
        </div>

        {/* Column 4: Negotiation */}
        <div className="flex flex-col justify-between rounded-card border border-border bg-surface p-3 ring-1 ring-inset ring-border/60">
          <div className="space-y-2.5">
            <span className="block border-b border-border pb-1.5 text-[13px] font-medium text-text-muted">
              Negotiation
            </span>
            <div className="h-11 rounded-lg border border-border/60 bg-surface-2/30" />
          </div>
          <span className="text-xs text-text-muted">Sample data</span>
        </div>
      </div>
    </div>
  );
}
const UPTIME_BARS = Array.from({ length: 30 }, (_, idx) => idx);

function CloudSupportScene({ reduced }: { reduced: boolean }) {
  const enter = (idx: number) =>
    reduced
      ? { initial: { opacity: 1, y: 0 }, animate: { opacity: 1, y: 0 } }
      : {
          initial: { opacity: 0, y: 10 },
          animate: { opacity: 1, y: 0 },
          transition: {
            duration: MOTION_DURATION.slow,
            delay: idx * STAGGER_80MS,
            ease: EASE_STANDARD,
          },
        };

  return (
    <div
      aria-hidden="true"
      className="flex h-full w-full flex-col justify-center gap-3 sm:gap-4"
    >
      {/* Moving element 1: Uptime row of 30 small bars (opacity token only, single primary highlight on latest bar) */}
      <motion.div
        {...enter(0)}
        className="rounded-card border border-border bg-surface p-4 space-y-3 ring-1 ring-inset ring-border/60"
      >
        <div className="flex items-center justify-between">
          <span className="text-small font-semibold text-text">Uptime</span>
          <span className="text-xs text-text-muted">Sample data</span>
        </div>

        <div className="flex items-center gap-1 h-7">
          {UPTIME_BARS.map((barIdx) => {
            const isLatest = barIdx === 29;
            return (
              <span
                key={barIdx}
                className={cn(
                  "h-full flex-1 rounded-[2px]",
                  isLatest ? "bg-primary" : "bg-text/70"
                )}
              />
            );
          })}
        </div>
      </motion.div>

      {/* Moving element 2: "Last backup" line with 6px success dot */}
      <motion.div
        {...enter(1)}
        className="flex items-center justify-between gap-3 rounded-card border border-border bg-surface px-4 py-3.5 ring-1 ring-inset ring-border/60"
      >
        <span className="text-small font-medium text-text">Last backup</span>
        <span className="inline-flex items-center gap-2 font-mono text-[13px] text-text tabular-nums">
          <span className="h-1.5 w-1.5 rounded-full bg-success shrink-0" />
          <span>Today 04:00</span>
        </span>
      </motion.div>

      {/* Moving element 3: "SSL valid" with a check */}
      <motion.div
        {...enter(2)}
        className="flex items-center justify-between gap-3 rounded-card border border-border bg-surface px-4 py-3.5 ring-1 ring-inset ring-border/60"
      >
        <span className="inline-flex items-center gap-2 text-small font-medium text-text">
          <Check strokeWidth={2} className="h-4 w-4 text-text shrink-0" />
          <span>SSL valid</span>
        </span>
        <span className="text-xs text-text-muted">Sample data</span>
      </motion.div>
    </div>
  );
}

export function ScrollScene({ sceneId }: ScrollSceneProps) {
  const reduced = usePrefersReducedMotion();

  switch (sceneId) {
    case "web-development":
      return <WebDevelopmentScene reduced={reduced} />;
    case "ecommerce":
      return <EcommerceScene reduced={reduced} />;
    case "whatsapp-ai-automation":
      return <WhatsAppScene reduced={reduced} />;
    case "custom-software":
      return <CustomSoftwareScene reduced={reduced} />;
    case "cloud-support":
      return <CloudSupportScene reduced={reduced} />;
  }
}

export default ScrollScene;


