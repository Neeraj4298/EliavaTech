"use client";

import * as React from "react";
import { motion } from "framer-motion";
import {
  EASE_STANDARD,
  usePrefersReducedMotion,
} from "@/lib/motion";

export interface RevealProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  yOffset?: number;
  duration?: number;
  once?: boolean;
  amount?: number;
}

/**
 * Progressive, non-hiding scroll motion wrapper:
 * Keeps content 100% readable at all times (never opacity: 0) while providing
 * a subtle 8px upward settle when scrolling into view.
 */
export function Reveal({
  children,
  className,
  delay = 0,
  yOffset = 8,
  duration = 0.28,
  once = true,
  amount = 0.12,
}: RevealProps) {
  const prefersReducedMotion = usePrefersReducedMotion();

  if (prefersReducedMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial={{ opacity: 0.98, y: Math.min(yOffset, 10) }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once, amount, margin: "0px 0px 80px 0px" }}
      transition={{
        duration,
        delay: Math.min(delay, 0.12),
        ease: EASE_STANDARD,
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export default Reveal;


