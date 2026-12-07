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

const TILES = [
  { title: "Billing", status: "Synced", x: -16, y: -10, rotate: -7 },
  { title: "Stock", status: "Live", x: 0, y: 14, rotate: 5 },
  { title: "Tasks", status: "Ready", x: 16, y: -8, rotate: 7 },
] as const;

export function ScatteredOperations({ phase }: ProblemSceneProps) {
  const reduced = usePrefersReducedMotion();
  const isWith = phase === "with";

  return (
    <div aria-hidden="true" className="flex w-full max-w-lg flex-col gap-3">
      {/* Thin Dashboard Header Bar (story focal element: 1.1s duration) */}
      <motion.div
        initial={false}
        animate={{ opacity: isWith ? 1 : 0.45 }}
        transition={{
          duration: reduced
            ? 0
            : isWith
            ? SCENE_STORY_DURATION
            : SCENE_EXIT_DURATION,
          delay: reduced || !isWith ? 0 : SCENE_STAGGER * 2,
          ease: EASE_STANDARD,
        }}
        className={cn(
          "flex items-center justify-between rounded-lg border bg-surface px-4 py-2 transition-colors duration-500",
          isWith ? "border-primary/50" : "border-dashed border-border"
        )}
      >
        <span
          className={cn(
            "text-[14px] font-semibold transition-colors duration-500",
            isWith ? "text-text" : "text-text-muted"
          )}
        >
          Operations
        </span>
        <span
          className={cn(
            "h-2 w-2 rounded-full transition-colors duration-500",
            isWith ? "bg-success" : "bg-border"
          )}
        />
      </motion.div>

      {/* 3 Tiles (rotated & spread apart at 0.7 opacity in WITHOUT, aligned 3-col frame in WITH) */}
      <div className="grid grid-cols-3 gap-3">
        {TILES.map((tile, idx) => (
          <motion.div
            key={tile.title}
            initial={false}
            animate={{
              x: isWith ? 0 : tile.x,
              y: isWith ? 0 : tile.y,
              rotate: isWith ? 0 : tile.rotate,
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
              "flex h-[120px] flex-col justify-between rounded-lg border bg-surface p-3.5 transition-colors duration-500",
              isWith ? "border-primary/40" : "border-border"
            )}
          >
            <div className="flex items-center justify-between">
              <span
                className={cn(
                  "text-[15px] font-semibold transition-colors duration-500",
                  isWith ? "text-text" : "text-text-muted"
                )}
              >
                {tile.title}
              </span>
              <span
                className={cn(
                  "h-2 w-2 rounded-full transition-colors duration-500",
                  isWith ? "bg-success" : "bg-border"
                )}
              />
            </div>

            <div className="space-y-2">
              <div className="h-2 w-full rounded-xs bg-surface-2" />
              <span className="block text-[13px] font-medium text-text-muted">
                {tile.status}
              </span>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}


