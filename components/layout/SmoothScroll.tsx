"use client";

import * as React from "react";
import { usePathname } from "next/navigation";
import type Lenis from "lenis";
import { usePrefersReducedMotion } from "@/lib/motion";

export interface SmoothScrollProps {
  children: React.ReactNode;
}

/**
 * Section 5.1, 5.5 & 5.8 — SmoothScroll (Lenis):
 * - Provides smooth inertial scrolling on desktop.
 * - Scrolls to top on route navigation.
 * - Automatically disabled when `prefers-reduced-motion: reduce` is active.
 */
export function SmoothScroll({ children }: SmoothScrollProps) {
  const prefersReducedMotion = usePrefersReducedMotion();
  const pathname = usePathname();
  const lenisRef = React.useRef<Lenis | null>(null);

  React.useEffect(() => {
    if (prefersReducedMotion) {
      lenisRef.current?.destroy();
      lenisRef.current = null;
      return;
    }

    // Native scrolling is better on touch / coarse-pointer devices (and syncTouch
    // is off anyway), so Lenis, its rAF loop and its ResizeObserver are skipped there.
    if (window.matchMedia("(pointer: coarse)").matches) return;

    let cancelled = false;
    let rafId = 0;
    let resizeObserver: ResizeObserver | null = null;
    let lenis: Lenis | null = null;

    // Start after the first idle period instead of during hydration, and load the
    // library lazily so it is not part of the first-load JavaScript.
    const init = async () => {
      const { default: LenisCtor } = await import("lenis");
      if (cancelled) return;

      lenis = new LenisCtor({
        content: document.body,
        duration: 0.5,
        easing: (t: number) => 1 - Math.pow(1 - t, 3),
        smoothWheel: true,
        syncTouch: false,
        allowNestedScroll: true,
        wheelMultiplier: 0.9,
        touchMultiplier: 1,
        prevent: (node: HTMLElement) =>
          Boolean(node.closest?.("[data-lenis-prevent]")),
      });
      lenisRef.current = lenis;

      const mainEl = document.getElementById("main-content");
      resizeObserver = new ResizeObserver(() => {
        lenis?.resize();
      });
      resizeObserver.observe(document.body);
      if (mainEl) resizeObserver.observe(mainEl);

      const raf = (time: number) => {
        lenis?.raf(time);
        rafId = window.requestAnimationFrame(raf);
      };
      rafId = window.requestAnimationFrame(raf);
    };

    const w = window as Window & {
      requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number;
      cancelIdleCallback?: (id: number) => void;
    };
    let idleId = 0;
    let timerId = 0;
    if (typeof w.requestIdleCallback === "function") {
      idleId = w.requestIdleCallback(() => void init(), { timeout: 2000 });
    } else {
      timerId = window.setTimeout(() => void init(), 800);
    }

    return () => {
      cancelled = true;
      if (idleId) w.cancelIdleCallback?.(idleId);
      if (timerId) window.clearTimeout(timerId);
      resizeObserver?.disconnect();
      window.cancelAnimationFrame(rafId);
      lenis?.destroy();
      lenisRef.current = null;
    };
  }, [prefersReducedMotion]);

  // Scroll to top and recalculate page dimensions on route changes per Section 5.5
  React.useEffect(() => {
    if (lenisRef.current) {
      lenisRef.current.resize();
      lenisRef.current.scrollTo(0, { immediate: true, force: true });
      const timer = window.setTimeout(() => {
        lenisRef.current?.resize();
      }, 250);
      return () => window.clearTimeout(timer);
    } else if (typeof window !== "undefined") {
      window.scrollTo({ top: 0, left: 0, behavior: "instant" as ScrollBehavior });
    }
  }, [pathname]);

  return <>{children}</>;
}

export default SmoothScroll;
