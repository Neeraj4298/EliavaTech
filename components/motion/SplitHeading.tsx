"use client";

import * as React from "react";

export interface SplitHeadingProps {
  text: string;
  as?: "h1" | "h2" | "h3" | "h4";
  className?: string;
  delay?: number;
  stagger?: number;
  once?: boolean;
}

/**
 * SplitHeading:
 * Renders clean semantic headings immediately visible on SSR and initial paint
 * without word-mask clipping or opacity-0 delays.
 */
export function SplitHeading({
  text,
  as: Tag = "h2",
  className,
}: SplitHeadingProps) {
  return <Tag className={className}>{text}</Tag>;
}

export default SplitHeading;

