"use client";

import * as React from "react";
import { usePathname } from "next/navigation";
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
  const pathname = usePathname();
  const isContactPage =
    pathname === "/contact" || pathname?.startsWith("/contact/");
  const reduced = usePrefersReducedMotion();
  const [nudgeVisible, setNudgeVisible] = React.useState(false);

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
    }, 8000);

    return () => window.clearTimeout(timer);
  }, [open]);

  const handleLauncherClick = () => {
    setNudgeVisible(false);
    onToggle();
  };

  return (
    <div className="relative flex items-end gap-3">
      <AnimatePresence>
        {nudgeVisible && !open && (
          <motion.div
            initial={reduced ? { opacity: 1 } : { opacity: 0, x: 8 }}
            animate={{ opacity: 1, x: 0 }}
            exit={reduced ? { opacity: 0 } : { opacity: 0, x: 8 }}
            transition={{ duration: MOTION_DURATION.base, ease: EASE_STANDARD }}
            // Absolutely positioned so showing it never changes the dock's size (no layout shift).
            className="absolute bottom-0 right-full mb-1.5 mr-3 flex items-center gap-2 rounded-lg border border-border bg-surface px-3.5 py-2 text-xs font-medium text-text shadow-[var(--shadow-card-hover)]"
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
              className="inline-flex h-5 w-5 items-center justify-center rounded-full text-text-muted hover:bg-surface-2 hover:text-text focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
            >
              <X strokeWidth={1.5} className="h-3 w-3" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Three separate 44px circular buttons stacked vertically with gap-2 */}
      <div className="flex flex-col items-center gap-2">
        {!isContactPage && (
          <div className={cn(open && "hidden sm:block")}>
            <Tooltip content="Call us" placement="left">
              <a
                href={`tel:${BUSINESS.phoneE164}`}
                aria-label={`Call us (${BUSINESS.phoneDisplay})`}
                className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-border bg-surface text-text transition-colors duration-150 hover:border-text-muted/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-bg"
              >
                <Phone strokeWidth={1.75} className="h-5 w-5" />
              </a>
            </Tooltip>
          </div>
        )}

        {!isContactPage && (
          <div className={cn(open && "hidden sm:block")}>
            <WhatsAppButton variant="floating" />
          </div>
        )}

        <Tooltip
          content={open ? "Close assistant" : "Ask our assistant"}
          placement="left"
        >
          <button
            ref={launcherRef}
            type="button"
            onClick={handleLauncherClick}
            aria-expanded={open}
            aria-haspopup="dialog"
            aria-label={
              open ? "Close EliavaTech assistant" : "Ask our assistant"
            }
            className="relative inline-flex h-11 w-11 items-center justify-center rounded-full bg-primary text-on-primary transition-colors duration-150 hover:bg-primary-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-bg"
          >
            <span className="relative flex h-5 w-5 items-center justify-center">
              <MessageSquare
                strokeWidth={1.75}
                className={cn(
                  "absolute h-5 w-5 text-on-primary transition-all duration-200 ease-[cubic-bezier(0.22,1,0.36,1)]",
                  open
                    ? "rotate-90 scale-0 opacity-0"
                    : "rotate-0 scale-100 opacity-100"
                )}
                aria-hidden="true"
              />
              <X
                strokeWidth={1.75}
                className={cn(
                  "absolute h-5 w-5 text-on-primary transition-all duration-200 ease-[cubic-bezier(0.22,1,0.36,1)]",
                  open
                    ? "rotate-0 scale-100 opacity-100"
                    : "-rotate-90 scale-0 opacity-0"
                )}
                aria-hidden="true"
              />
            </span>
          </button>
        </Tooltip>
      </div>
    </div>
  );
}

export default ChatLauncherGroup;
