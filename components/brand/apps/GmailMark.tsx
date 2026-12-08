import * as React from "react";
import type { AppMarkSvgProps } from "./WhatsAppMark";

/**
 * Official Gmail Mark (2020 5-colour ribbon M).
 */
export function GmailMark({
  monochrome = false,
  className,
  ...props
}: AppMarkSvgProps) {
  if (monochrome) {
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
          d="M20 4H4C2.9 4 2 4.9 2 6V18C2 19.1 2.9 20 4 20H20C21.1 20 22 19.1 22 18V6C22 4.9 21.1 4 20 4ZM20 18H18V9.2L12 13L6 9.2V18H4V6H5.2L12 10.3L18.8 6H20V18Z"
          fill="currentColor"
        />
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={className}
      {...props}
    >
      <path d="M3.5 19.5H6.5V11.2L2 7.8V18C2 18.83 2.67 19.5 3.5 19.5Z" fill="#4285F4" />
      <path d="M17.5 19.5H20.5C21.33 19.5 22 18.83 22 18V7.8L17.5 11.2V19.5Z" fill="#34A853" />
      <path d="M17.5 5.5V11.2L22 7.8V6.2C22 4.35 19.89 3.3 18.4 4.4L17.5 5.5Z" fill="#FBBC04" />
      <path d="M6.5 11.2V5.5L12 9.6L17.5 5.5V11.2L12 15.3L6.5 11.2Z" fill="#EA4335" />
      <path d="M2 6.2V7.8L6.5 11.2V5.5L5.6 4.4C4.11 3.3 2 4.35 2 6.2Z" fill="#C5221F" />
    </svg>
  );
}

export default GmailMark;
