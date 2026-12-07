"use client";

import * as React from "react";
import { motion } from "framer-motion";
import { EASE_STANDARD, usePrefersReducedMotion } from "@/lib/motion";
import { cn } from "@/lib/utils";
import {
  SCENE_ENTER_DURATION,
  SCENE_EXIT_DURATION,
  SCENE_STAGGER,
  SCENE_STORY_DURATION,
  type ProblemSceneProps,
} from "./NotFoundOnline";

const ORDERS = [
  { label: "#101 · Paid", highlight: true },
  { label: "#102 · Paid", highlight: false },
  { label: "#103 · Packed", highlight: false },
] as const;

export function ManualOrders({ phase }: ProblemSceneProps) {
  const reduced = usePrefersReducedMotion();
  const isWith = phase === "with";

  return (
    <div aria-hidden="true" className="relative h-[210px] w-full max-w-lg">
      {/* WITHOUT: Notebook sheet with 3 handwritten SVG strokes and one struck through (reduced contrast 0.7) */}
      <motion.div
        initial={false}
        animate={{
          x: isWith ? -28 : 0,
          opacity: isWith ? 0 : 0.7,
        }}
        transition={{
          duration: reduced
            ? 0
            : isWith
            ? SCENE_ENTER_DURATION
            : SCENE_EXIT_DURATION,
          ease: EASE_STANDARD,
        }}
        className={cn(
          "absolute inset-0 flex flex-col justify-between rounded-lg border border-border bg-surface p-5",
          isWith && "pointer-events-none"
        )}
      >
        {/* Handwritten Line 1 */}
        <div className="border-b border-border pb-3">
          <svg
            viewBox="0 0 280 18"
            className="h-4 w-full max-w-[240px]"
            fill="none"
          >
            <path
              d="M4 11 C 28 5, 52 14, 78 9 C 104 4, 132 13, 162 8 C 184 5, 206 12, 228 9"
              stroke="var(--text-muted)"
              strokeWidth="2"
              strokeLinecap="round"
            />
          </svg>
        </div>

        {/* Handwritten Line 2 (Struck Through) */}
        <div className="relative border-b border-border pb-3">
          <svg
            viewBox="0 0 280 18"
            className="h-4 w-full max-w-[260px]"
            fill="none"
          >
            <path
              d="M4 10 C 34 14, 64 5, 96 10 C 126 15, 158 6, 192 10 C 216 13, 240 7, 264 9"
              stroke="var(--text-muted)"
              strokeOpacity="0.6"
              strokeWidth="2"
              strokeLinecap="round"
            />
            <line
              x1="0"
              y1="9"
              x2="270"
              y2="9"
              stroke="var(--text-muted)"
              strokeWidth="1.75"
              strokeLinecap="round"
            />
          </svg>
        </div>

        {/* Handwritten Line 3 */}
        <div className="border-b border-border pb-3">
          <svg
            viewBox="0 0 280 18"
            className="h-4 w-full max-w-[200px]"
            fill="none"
          >
            <path
              d="M4 9 C 30 13, 58 6, 86 11 C 114 15, 144 6, 178 10"
              stroke="var(--text-muted)"
              strokeWidth="2"
              strokeLinecap="round"
            />
          </svg>
        </div>
      </motion.div>

      {/* WITH: 3 Clean Order Cards Staggering In From Below (1.1s story duration, 120ms stagger) */}
      <div
        className={cn(
          "absolute inset-0 flex flex-col justify-between gap-2.5",
          !isWith && "pointer-events-none"
        )}
      >
        {ORDERS.map((order, idx) => (
          <motion.div
            key={order.label}
            initial={false}
            animate={{
              y: isWith ? 0 : 18,
              opacity: isWith ? 1 : 0,
            }}
            transition={{
              duration: reduced
                ? 0
                : isWith
                ? SCENE_STORY_DURATION
                : SCENE_EXIT_DURATION,
              delay: reduced || !isWith ? 0 : idx * SCENE_STAGGER,
              ease: EASE_STANDARD,
            }}
            className={cn(
              "flex h-[58px] items-center justify-between rounded-lg border bg-surface px-5",
              order.highlight ? "border-primary/50" : "border-border"
            )}
          >
            <span className="text-[15px] font-semibold text-text tabular-nums">
              {order.label}
            </span>
            <span className="h-2.5 w-2.5 rounded-full bg-success" />
          </motion.div>
        ))}
      </div>
    </div>
  );
}


