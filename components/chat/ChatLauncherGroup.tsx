"use client";

import * as React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Phone, MessageSquare, X } from "lucide-react";
import { WhatsAppButton } from "@/components/overlays/WhatsAppButton";
import { Tooltip } from "@/components/ui/Tooltip";
import { EASE_STANDARD, MOTION_DURATION, usePrefersReducedMotion } from "@/lib/motion";
import { cn } from "@/lib/utils";
import { BUSINESS } from "@/content/site";

const NUDGE_KEY = "eliavatech-chat-nudge-shown";

export interface ChatLauncherGroupProps {
  open: boolean;
  onToggle: () => void;
  launcherRef: React.RefObject<HTMLButtonElement | null>;
}

export function ChatLauncherGroup({
  open,
  onToggle,
  launcherRef,
}: ChatLauncherGroupProps) {
  const reduced = usePrefersReducedMotion();
  const [nudgeVisible, setNudgeVisible] = React.useState(false);
  const [pulseOnce, setPulseOnce] = React.useState(false);

  React.useEffect(() => {
    if (open || typeof window === "undefined") return;
    try {
      if (window.sessionStorage.getItem(NUDGE_KEY) === "1") return;
    } catch {
      return;
    }

    const timer = window.setTimeout(() => {
      try {
        window.sessionStorage.setItem(NUDGE_KEY, "1");
      } catch {
        // Ignore storage error
      }
      setNudgeVisible(true);
      if (!reduced) setPulseOnce(true);
    }, 8000);

    return () => window.clearTimeout(timer);
  }, [open, reduced]);

  const handleLauncherClick = () => {
    setNudgeVisible(false);
    onToggle();
  };

  return (
    <div className="relative flex items-end gap-3">
      <AnimatePresence>
        {nudgeVisible && !open && (
          <motion.div
            initial={reduced ? { opacity: 1 } : { opacity: 0, x: 8, scale: 0.96 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            exit={reduced ? { opacity: 0 } : { opacity: 0, x: 8, scale: 0.96 }}
            transition={{ duration: MOTION_DURATION.base, ease: EASE_STANDARD }}
            className="glass-surface mb-2 flex items-center gap-2 rounded-input border border-border px-3 py-2 text-xs font-medium text-text shadow-[var(--shadow-card-hover)]"
          >
            <button
              type="button"
              onClick={handleLauncherClick}
              className="text-left hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-xs whitespace-nowrap"
            >
              Questions? Ask our assistant
            </button>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setNudgeVisible(false);
              }}
              aria-label="Dismiss assistant nudge"
              className="inline-flex h-5 w-5 items-center justify-center rounded-md text-text-muted hover:bg-surface-2 hover:text-text focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
            >
              <X strokeWidth={1.5} className="h-3 w-3" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Architectural vertical dock housing Call + WhatsApp + Assistant (outer 12px card radius, inner 8px control radius) */}
      <div className="glass-surface flex flex-col items-center gap-1.5 p-1.5 rounded-card border border-border shadow-[var(--shadow-card-hover)]">
        <div className={cn(open && "hidden sm:block")}>
          <Tooltip content={`Call us (${BUSINESS.phoneDisplay})`} placement="left">
            <a
              href={`tel:${BUSINESS.phoneE164}`}
              aria-label={`Call EliavaTech (${BUSINESS.phoneDisplay})`}
              className="inline-flex h-9 w-9 md:h-10 md:w-10 items-center justify-center rounded-input border border-border bg-surface text-text-muted transition-colors duration-200 hover:border-text-muted/40 hover:bg-surface-2 hover:text-text focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
            >
              <Phone strokeWidth={1.5} className="h-4 w-4" />
            </a>
          </Tooltip>
        </div>

        <div className={cn(open && "hidden sm:block")}>
          <WhatsAppButton variant="floating" />
        </div>

        <div className="relative">
          {pulseOnce && !reduced && !open && (
            <motion.span
              aria-hidden="true"
              initial={{ scale: 1, opacity: 0.45 }}
              animate={{ scale: 1.4, opacity: 0 }}
              transition={{ duration: 0.85, ease: EASE_STANDARD }}
              onAnimationComplete={() => setPulseOnce(false)}
              className="pointer-events-none absolute inset-0 rounded-input border border-primary"
            />
          )}

          <button
            ref={launcherRef}
            type="button"
            onClick={handleLauncherClick}
            aria-expanded={open}
            aria-haspopup="dialog"
            aria-label={open ? "Close EliavaTech assistant" : "Open EliavaTech assistant"}
            className="relative inline-flex h-9 w-9 md:h-10 md:w-10 items-center justify-center rounded-input bg-primary text-on-primary transition-colors duration-200 hover:bg-primary-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-surface"
          >
            <span className="relative flex h-4 w-4 items-center justify-center">
              <MessageSquare
                strokeWidth={1.5}
                className={cn(
                  "absolute h-4 w-4 text-on-primary transition-[transform,opacity] duration-200 ease-[cubic-bezier(0.22,1,0.36,1)]",
                  open ? "rotate-90 scale-0 opacity-0" : "rotate-0 scale-100 opacity-100"
                )}
                aria-hidden="true"
              />
              <X
                strokeWidth={1.5}
                className={cn(
                  "absolute h-4 w-4 text-on-primary transition-[transform,opacity] duration-200 ease-[cubic-bezier(0.22,1,0.36,1)]",
                  open ? "rotate-0 scale-100 opacity-100" : "-rotate-90 scale-0 opacity-0"
                )}
                aria-hidden="true"
              />
            </span>
          </button>
        </div>
      </div>
    </div>
  );
}

export default ChatLauncherGroup;
