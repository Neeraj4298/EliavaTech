"use client";

import * as React from "react";
import { usePathname } from "next/navigation";

export interface SmoothScrollProps {
  children: React.ReactNode;
}

/**
 * Lightweight route scroll manager:
 * Scrolls to top on route navigation without hijacking native wheel or touch scrolling.
 */
export function SmoothScroll({ children }: SmoothScrollProps) {
  const pathname = usePathname();

  React.useEffect(() => {
    if (typeof window !== "undefined" && !window.location.hash) {
      window.scrollTo({ top: 0, left: 0, behavior: "instant" as ScrollBehavior });
    }
  }, [pathname]);

  return <>{children}</>;
}

export default SmoothScroll;

