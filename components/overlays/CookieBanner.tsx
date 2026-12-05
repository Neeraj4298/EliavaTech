"use client";

import * as React from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { ShieldCheck } from "lucide-react";
import { setCookieConsent, useCookieConsent } from "@/lib/analytics";
import { EASE_STANDARD, MOTION_DURATION, usePrefersReducedMotion } from "@/lib/motion";
import { Button } from "@/components/ui/Button";

const emptySubscribe = () => () => {};

/**
 * Section 6, 7 & 10 — CookieBanner:
 * - Blocks Google Analytics 4 until the visitor explicitly clicks "Accept Analytics".
 * - Marked with `data-cookie-banner` so the floating ChatWidget/launcher offsets above it when visible.
 * - Complies with India's DPDP Act and WCAG 2.2 AA keyboard & focus standards.
 */
export function CookieBanner() {
  const reduced = usePrefersReducedMotion();
  const mounted = React.useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );
  const consent = useCookieConsent();

  // The banner is armed on the first interaction (scroll, tap, key) or after 12 s.
  // It is a large block of text: appearing late in the initial render it would
  // become the page's Largest Contentful Paint. No analytics cookies are set
  // before consent, so showing it a moment later is safe.
  const [armed, setArmed] = React.useState(false);
  React.useEffect(() => {
    if (consent !== null || armed) return;
    const events: Array<keyof WindowEventMap> = [
      "scroll",
      "pointerdown",
      "keydown",
      "touchstart",
    ];
    const arm = () => {
      cleanup();
      setArmed(true);
    };
    const timer = window.setTimeout(arm, 12_000);
    function cleanup() {
      window.clearTimeout(timer);
      events.forEach((e) => window.removeEventListener(e, arm));
    }
    events.forEach((e) =>
      window.addEventListener(e, arm, { once: true, passive: true })
    );
    return cleanup;
  }, [consent, armed]);

  const visible = mounted && consent === null && armed;
  const bannerRef = React.useRef<HTMLElement | null>(null);

  // Publish the banner height as a CSS variable so the floating chat launcher can sit
  // above it without watching the whole DOM for mutations.
  React.useEffect(() => {
    const root = document.documentElement;
    const banner = bannerRef.current;
    if (!visible || !banner) {
      root.style.setProperty("--cookie-banner-offset", "0px");
      return;
    }
    const publish = () =>
      root.style.setProperty(
        "--cookie-banner-offset",
        banner.offsetHeight > 0 ? `${banner.offsetHeight + 12}px` : "0px"
      );
    publish();
    if (typeof ResizeObserver === "undefined") return () => root.style.setProperty("--cookie-banner-offset", "0px");
    const observer = new ResizeObserver(publish);
    observer.observe(banner);
    return () => {
      observer.disconnect();
      root.style.setProperty("--cookie-banner-offset", "0px");
    };
  }, [visible]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.aside
          ref={bannerRef}
          data-cookie-banner
          role="region"
          aria-label="Cookie and analytics consent"
          initial={reduced ? { opacity: 1 } : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          exit={reduced ? { opacity: 0 } : { opacity: 0, y: 16 }}
          transition={{ duration: MOTION_DURATION.base, ease: EASE_STANDARD }}
          className="fixed bottom-4 left-4 right-4 sm:right-auto sm:max-w-md z-40 glass-surface rounded-card border border-border p-4 shadow-[var(--shadow-card-hover)]"
        >
          <div className="space-y-3">
            <div className="flex items-start gap-2.5">
              <ShieldCheck
                strokeWidth={1.5}
                className="mt-0.5 h-5 w-5 shrink-0 text-primary"
                aria-hidden="true"
              />
              <div className="space-y-1">
                <h2 className="font-heading text-small font-semibold text-text">
                  Privacy &amp; Analytics Consent
                </h2>
                <p className="text-xs text-text-muted leading-relaxed">
                  We use essential storage for theme preferences and spam
                  protection. With your consent, we enable Google Analytics 4 to
                  understand how visitors use our site. Read our{" "}
                  <Link
                    href="/cookies"
                    className="font-medium text-primary underline underline-offset-2 hover:text-primary-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-xs"
                  >
                    Cookie Policy
                  </Link>{" "}
                  and{" "}
                  <Link
                    href="/privacy"
                    className="font-medium text-primary underline underline-offset-2 hover:text-primary-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-xs"
                  >
                    Privacy Policy
                  </Link>
                  .
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-end gap-2 pt-1">
              <Button
                type="button"
                variant="secondary"
                size="sm"
                onClick={() => setCookieConsent("declined")}
              >
                Essential Only
              </Button>
              <Button
                type="button"
                variant="primary"
                size="sm"
                onClick={() => setCookieConsent("accepted")}
              >
                Accept Analytics
              </Button>
            </div>
          </div>
        </motion.aside>
      )}
    </AnimatePresence>
  );
}

export default CookieBanner;
