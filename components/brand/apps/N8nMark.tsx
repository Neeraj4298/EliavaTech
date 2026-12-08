import * as React from "react";
import type { AppMarkSvgProps } from "./WhatsAppMark";

/**
 * Official n8n Mark (connected workflow nodes).
 * Official colour: #EA4B71. Monochrome: currentColor.
 */
export function N8nMark({
  monochrome = false,
  className,
  ...props
}: AppMarkSvgProps) {
  const color = monochrome ? "currentColor" : "#EA4B71";

  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={className}
      {...props}
    >
      <path
        d="M6.5 12H11.5C13.5 12 13.5 7.5 15.8 7.5H17.5M11.5 12C13.5 12 13.5 16.5 15.8 16.5H17.5"
        stroke={color}
        strokeWidth="2.1"
        strokeLinecap="round"
      />
      <circle cx="4.5" cy="12" r="2.3" fill={color} />
      <circle cx="11.5" cy="12" r="2.1" fill={color} />
      <circle cx="19.3" cy="7.5" r="2.3" fill={color} />
      <circle cx="19.3" cy="16.5" r="2.3" fill={color} />
    </svg>
  );
}

export default N8nMark;
