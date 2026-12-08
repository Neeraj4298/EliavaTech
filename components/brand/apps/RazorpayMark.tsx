import * as React from "react";
import type { AppMarkSvgProps } from "./WhatsAppMark";

/**
 * Official Razorpay Mark (two-tone angled dynamic slash & wedge).
 */
export function RazorpayMark({
  monochrome = false,
  className,
  ...props
}: AppMarkSvgProps) {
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
        d="M14.9 2.5L7.1 14.3L12.1 14.3L10.3 21.5L19.8 9.2L14.1 9.2L14.9 2.5Z"
        fill={monochrome ? "currentColor" : "#3395FF"}
      />
      <path
        d="M4.2 21.5H9.1L12.5 11.4L6.8 11.4L4.2 21.5Z"
        fill={monochrome ? "currentColor" : "#072654"}
        fillOpacity={monochrome ? 0.65 : 1}
      />
    </svg>
  );
}

export default RazorpayMark;
