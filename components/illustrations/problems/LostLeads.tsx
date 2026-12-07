"use client";

import * as React from "react";
import { motion } from "framer-motion";
import { Check } from "lucide-react";
import { EASE_STANDARD, usePrefersReducedMotion } from "@/lib/motion";
import { cn } from "@/lib/utils";
import {
  SCENE_ENTER_DURATION,
  SCENE_EXIT_DURATION,
  SCENE_STAGGER,
  SCENE_STORY_DURATION,
  type ProblemSceneProps,
} from "./NotFoundOnline";

const CHIPS = [
  { label: "WhatsApp", x: -42, y: -10, rotate: -6 },
  { label: "Website form", x: 34, y: -8, rotate: 5 },
  { label: "Call", x: -36, y: 12, rotate: 4 },
  { label: "Email", x: 38, y: 10, rotate: -5 },
] as const;

export function LostLeads({ phase }: ProblemSceneProps) {
  const reduced = usePrefersReducedMotion();
  const isWith = phase === "with";

  return (
    <div aria-hidden="true" className="flex w-full max-w-lg flex-col gap-3">
      {/* Inbox Header Bar (story focal element: 1.1s duration) */}
      <motion.div
        initial={false}
        animate={{ opacity: isWith ? 1 : 0.7 }}
        transition={{
          duration: reduced
            ? 0
            : isWith
            ? SCENE_STORY_DURATION
            : SCENE_EXIT_DURATION,
          ease: EASE_STANDARD,
        }}
        className={cn(
          "flex items-center justify-between rounded-lg border px-4 py-2.5 transition-colors duration-500",
          isWith
            ? "border-primary/50 bg-surface"
            : "border-dashed border-border bg-surface/50"
        )}
      >
        <span
          className={cn(
            "text-[15px] font-semibold transition-colors duration-500",
            isWith ? "text-text" : "text-text-muted"
          )}
        >
          Inbox
        </span>
        <motion.span
          initial={false}
          animate={{ opacity: isWith ? 1 : 0 }}
          transition={{
            duration: reduced
              ? 0
              : isWith
              ? SCENE_STORY_DURATION
              : SCENE_EXIT_DURATION,
            delay: reduced || !isWith ? 0 : SCENE_STAGGER * 2,
            ease: EASE_STANDARD,
          }}
          className="inline-flex items-center gap-2 text-[13px] font-semibold text-primary tabular-nums"
        >
          <Check strokeWidth={2} className="h-4 w-4 text-success" />
          <span>4 saved</span>
        </motion.span>
      </motion.div>

      {/* 4 Enquiry Chips (scatter at 0.7 opacity in WITHOUT, align into a 2x2 inbox grid in WITH) */}
      <div className="grid grid-cols-2 gap-2.5">
        {CHIPS.map((chip, idx) => (
          <motion.div
            key={chip.label}
            initial={false}
            animate={{
              x: isWith ? 0 : chip.x,
              y: isWith ? 0 : chip.y,
              rotate: isWith ? 0 : chip.rotate,
              opacity: isWith ? 1 : 0.7,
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
            className={cn(
              "flex h-12 items-center justify-between rounded-lg border bg-surface px-4 transition-colors duration-500",
              isWith ? "border-primary/40" : "border-border"
            )}
          >
            <span
              className={cn(
                "text-[14px] font-medium transition-colors duration-500",
                isWith ? "text-text" : "text-text-muted"
              )}
            >
              {chip.label}
            </span>
            <motion.span
              initial={false}
              animate={{
                opacity: isWith ? 1 : 0,
                scale: isWith ? 1 : 0.8,
              }}
              transition={{
                duration: reduced
                  ? 0
                  : isWith
                  ? SCENE_ENTER_DURATION
                  : SCENE_EXIT_DURATION,
                delay: reduced || !isWith ? 0 : idx * SCENE_STAGGER + 0.12,
                ease: EASE_STANDARD,
              }}
              className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-success/15 text-success"
            >
              <Check strokeWidth={2} className="h-3.5 w-3.5" />
            </motion.span>
          </motion.div>
        ))}
      </div>
    </div>
  );
}


