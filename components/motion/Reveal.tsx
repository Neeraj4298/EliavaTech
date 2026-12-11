"use client";

import * as React from "react";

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
 * Reveal wrapper:
 * Renders content immediately visible (opacity: 1) on SSR and initial paint
 * so pages never appear blank, laggy, or ghosted on load or fast scroll.
 */
export function Reveal({
  children,
  className,
  delay: _delay,
  yOffset: _yOffset,
  duration: _duration,
  once: _once,
  amount: _amount,
  ... rest
}: RevealProps) {
  void _delay;
  void _yOffset;
  void _duration;
  void _once;
  void _amount;
  return (
    <div className={className} {...rest}>
      {children}
    </div>
  );
}

export default Reveal;

