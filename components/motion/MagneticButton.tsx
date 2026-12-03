"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

export interface MagneticButtonProps {
  children: React.ReactNode;
  className?: string;
  strength?: number;
  cursorLabel?: string;
}

/**
 * Restrained action wrapper that preserves strict alignment without bouncy magnetic drift.
 */
export function MagneticButton({
  children,
  className,
  cursorLabel,
}: MagneticButtonProps) {
  return (
    <div className={cn("inline-flex", className)} data-cursor-label={cursorLabel}>
      {children}
    </div>
  );
}

export default MagneticButton;
