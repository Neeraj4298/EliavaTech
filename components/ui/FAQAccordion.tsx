"use client";

import * as React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown } from "lucide-react";
import {
  EASE_STANDARD,
  MOTION_DURATION,
  usePrefersReducedMotion,
} from "@/lib/motion";
import { cn } from "@/lib/utils";

export interface FAQItem {
  question: string;
  answer: string;
}

export interface FAQAccordionProps {
  items: FAQItem[];
  defaultOpenIndex?: number | null;
  className?: string;
}

/**
 * Section 4.2 #10 & Section 6 - FAQAccordion:
 * Accessible keyboard-navigable accordion with thin dividers and rotating chevron.
 */
export function FAQAccordion({
  items,
  defaultOpenIndex = 0,
  className,
}: FAQAccordionProps) {
  const [openIndex, setOpenIndex] = React.useState<number | null>(
    defaultOpenIndex
  );
  const prefersReducedMotion = usePrefersReducedMotion();
  const baseId = React.useId();

  return (
    <div
      className={cn(
        "border-t border-border divide-y divide-border",
        className
      )}
    >
      {items.map((item, idx) => {
        const isOpen = openIndex === idx;
        const triggerId = `${baseId}-trigger-${idx}`;
        const panelId = `${baseId}-panel-${idx}`;

        return (
          <div key={item.question}>
            <h3>
              <button
                type="button"
                id={triggerId}
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpenIndex(isOpen ? null : idx)}
                className={cn(
                  "flex w-full min-h-11 items-center justify-between gap-4 py-5 text-left font-sans text-[17px] leading-7 font-medium transition-colors hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-xs",
                  isOpen ? "text-primary" : "text-text"
                )}
              >
                <span>{item.question}</span>
                <ChevronDown
                  strokeWidth={1.5}
                  aria-hidden="true"
                  className={cn(
                    "h-5 w-5 shrink-0 transition-transform duration-200 ease-[cubic-bezier(0.22,1,0.36,1)]",
                    isOpen ? "rotate-180 text-primary" : "text-text-muted"
                  )}
                />
              </button>
            </h3>

            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  id={panelId}
                  role="region"
                  aria-labelledby={triggerId}
                  initial={
                    prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: -6 }
                  }
                  animate={{ opacity: 1, y: 0 }}
                  exit={
                    prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -6 }
                  }
                  transition={{
                    duration: prefersReducedMotion ? 0 : MOTION_DURATION.base,
                    ease: EASE_STANDARD,
                  }}
                  className="pb-6 pr-10 md:pr-14 max-w-2xl text-body text-text-muted leading-relaxed"
                >
                  {item.answer}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}

export default FAQAccordion;
