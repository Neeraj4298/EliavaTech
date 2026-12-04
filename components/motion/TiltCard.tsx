"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

export interface TiltCardProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  maxTilt?: number;
  cursorLabel?: string;
}

export function TiltCard({
  children,
  maxTilt: _maxTilt,
  cursorLabel: _cursorLabel,
  className,
  ...props
}: TiltCardProps) {
  void _maxTilt;
  void _cursorLabel;
  return (
    <div
      className={cn(
        "relative h-full rounded-card border border-border bg-surface p-6 md:p-7 transition-colors duration-200 hover:border-text-muted/40",
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
}

export default TiltCard;
