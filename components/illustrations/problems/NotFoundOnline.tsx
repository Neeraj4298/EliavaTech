"use client";

import * as React from "react";
import { motion } from "framer-motion";
import { Search } from "lucide-react";
import { EASE_STANDARD, usePrefersReducedMotion } from "@/lib/motion";
import { cn } from "@/lib/utils";

export type ProblemPhase = "without" | "with";

export interface ProblemSceneProps {
  phase: ProblemPhase;
}

export const SCENE_ENTER_DURATION = 0.9;
export const SCENE_STORY_DURATION = 1.1;
export const SCENE_EXIT_DURATION = 0.6;
export const SCENE_STAGGER = 0.12;

const COMPETITOR_WIDTHS = ["w-44", "w-36", "w-40"] as const;

export function NotFoundOnline({ phase }: ProblemSceneProps) {
  const reduced = usePrefersReducedMotion();
  const isWith = phase === "with";

  return (
    <div aria-hidden="true" className="flex w-full max-w-lg flex-col gap-3">
      {/* Search Bar */}
      <motion.div
        initial={false}
        animate={{ opacity: isWith ? 1 : 0.7 }}
        transition={{
          duration: reduced
            ? 0
            : isWith
            ? SCENE_ENTER_DURATION
            : SCENE_EXIT_DURATION,
          ease: EASE_STANDARD,
        }}
        className="flex items-center gap-3 rounded-lg border border-border bg-surface px-4 py-2.5"
      >
        <Search
          strokeWidth={1.5}
          className="h-4 w-4 shrink-0 text-text-muted"
        />
        <span
          className={cn(
            "text-[15px] font-medium transition-colors duration-500",
            isWith ? "text-text" : "text-text-muted"
          )}
        >
          dentist near me
        </span>
      </motion.div>

      {/* 4-Row Search Result List (fixed 196px stage area) */}
      <div className="relative h-[196px] w-full">
        {/* 3 Competitor Rows (shift down by 50px when "Your business" moves to #1) */}
        {COMPETITOR_WIDTHS.map((widthClass, idx) => (
          <motion.div
            key={idx}
            initial={false}
            animate={{
              y: isWith ? (idx + 1) * 50 : idx * 50,
              opacity: isWith ? 0.65 : 0.7,
            }}
            transition={{
              duration: reduced
                ? 0
                : isWith
                ? SCENE_ENTER_DURATION
                : SCENE_EXIT_DURATION,
              delay: reduced || !isWith ? 0 : idx * SCENE_STAGGER,
              ease: EASE_STANDARD,
            }}
            className="absolute inset-x-0 top-0 flex h-[42px] items-center justify-between rounded-lg border border-border bg-surface px-4"
          >
            <div className="flex items-center gap-3">
              <span className="h-2.5 w-2.5 rounded-xs bg-border" />
              <span
                className={cn("h-2.5 rounded-xs bg-surface-2", widthClass)}
              />
            </div>
            <span className="h-2 w-12 rounded-xs bg-surface-2" />
          </motion.div>
        ))}

        {/* "Your business" Row (story focal element: moves longest at 1.1s from row 4 to row 1) */}
        <motion.div
          initial={false}
          animate={{
            y: isWith ? 0 : 150,
            opacity: isWith ? 1 : 0.55,
          }}
          transition={{
            duration: reduced
              ? 0
              : isWith
              ? SCENE_STORY_DURATION
              : SCENE_EXIT_DURATION,
            delay: reduced || !isWith ? 0 : SCENE_STAGGER,
            ease: EASE_STANDARD,
          }}
          className={cn(
            "absolute inset-x-0 top-0 flex h-[42px] items-center justify-between rounded-lg border bg-surface px-4 transition-colors duration-500",
            isWith ? "border-primary/50" : "border-border"
          )}
        >
          <div className="flex items-center gap-3 min-w-0">
            <span
              className={cn(
                "h-5 w-1 shrink-0 rounded-full transition-colors duration-500",
                isWith ? "bg-primary" : "bg-border"
              )}
            />
            <span
              className={cn(
                "truncate text-[15px] font-semibold transition-colors duration-500",
                isWith ? "text-text" : "text-text-muted"
              )}
            >
              Your business
            </span>
          </div>

          <motion.span
            initial={false}
            animate={{ opacity: isWith ? 1 : 0 }}
            transition={{
              duration: reduced
                ? 0
                : isWith
                ? SCENE_ENTER_DURATION
                : SCENE_EXIT_DURATION,
              delay: reduced || !isWith ? 0 : SCENE_STAGGER * 2,
              ease: EASE_STANDARD,
            }}
            className="inline-flex items-center gap-2 text-[13px] font-medium text-text"
          >
            <span className="h-2 w-2 rounded-full bg-success" />
            <span>Open</span>
          </motion.span>
        </motion.div>
      </div>
    </div>
  );
}


