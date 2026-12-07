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

const THREADS = [
  { question: "Open today?", reply: "9 AM to 8 PM" },
  { question: "Price list?", reply: "Brochure sent" },
  { question: "6 PM slot?", reply: "Booked for 6 PM" },
] as const;

export function RepeatedQueries({ phase }: ProblemSceneProps) {
  const reduced = usePrefersReducedMotion();
  const isWith = phase === "with";

  return (
    <div aria-hidden="true" className="flex w-full max-w-lg flex-col gap-2.5">
      {THREADS.map((item, idx) => (
        <div
          key={item.question}
          className="grid grid-cols-1 sm:grid-cols-2 gap-2 items-center"
        >
          {/* Customer Bubble (Left — reduced contrast 0.7 in WITHOUT) */}
          <motion.div
            initial={false}
            animate={{ opacity: isWith ? 1 : 0.7 }}
            transition={{
              duration: reduced
                ? 0
                : isWith
                ? SCENE_ENTER_DURATION
                : SCENE_EXIT_DURATION,
              delay: reduced || !isWith ? 0 : idx * SCENE_STAGGER,
              ease: EASE_STANDARD,
            }}
            className="flex items-center justify-between rounded-lg border border-border bg-surface px-3.5 py-2.5"
          >
            <span
              className={cn(
                "text-[14px] font-medium transition-colors duration-500",
                isWith ? "text-text" : "text-text-muted"
              )}
            >
              {item.question}
            </span>

            {/* Unread dot turns into a success tick in WITH */}
            <div className="relative h-4 w-4 flex items-center justify-center">
              <motion.span
                initial={false}
                animate={{ opacity: isWith ? 0 : 1 }}
                transition={{
                  duration: reduced ? 0 : SCENE_EXIT_DURATION,
                  ease: EASE_STANDARD,
                }}
                className="absolute h-2 w-2 rounded-full bg-text-muted"
              />
              <motion.span
                initial={false}
                animate={{ opacity: isWith ? 1 : 0 }}
                transition={{
                  duration: reduced ? 0 : SCENE_ENTER_DURATION,
                  delay: reduced || !isWith ? 0 : idx * SCENE_STAGGER,
                  ease: EASE_STANDARD,
                }}
                className="absolute text-success"
              >
                <Check strokeWidth={2.25} className="h-4 w-4" />
              </motion.span>
            </div>
          </motion.div>

          {/* Reply Bubble (Right — story focal element: 1.1s duration, primary-tinted border only, no fill) */}
          <motion.div
            initial={false}
            animate={{
              y: isWith ? 0 : 10,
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
            className="flex items-center justify-between rounded-lg border border-primary/60 bg-transparent px-3.5 py-2.5"
          >
            <span className="text-[13px] font-medium text-text">
              {item.reply}
            </span>
            <span className="h-2 w-2 shrink-0 rounded-full bg-success" />
          </motion.div>
        </div>
      ))}
    </div>
  );
}


