import * as React from "react";
import type { AppMarkSvgProps } from "./WhatsAppMark";

/**
 * Official Google Meet Mark (4-colour video camera).
 */
export function GoogleMeetMark({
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
          d="M4 6C2.9 6 2 6.9 2 8V16C2 17.1 2.9 18 4 18H14C15.1 18 16 17.1 16 16V13.5L21 17.5V6.5L16 10.5V8C16 6.9 15.1 6 14 6H4Z"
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
      <path d="M14.5 12L17.5 14.6V9.4L14.5 12Z" fill="#00832D" />
      <path d="M21.5 6.8L17.5 10V14L21.5 17.2C22.1 17.7 23 17.2 23 16.4V7.6C23 6.8 22.1 6.3 21.5 6.8Z" fill="#00AC47" />
      <path d="M6.5 14.5H2V17C2 18.1 2.9 19 4 19H6.5V14.5Z" fill="#0066DA" />
      <path d="M6.5 5H4C2.9 5 2 5.9 2 7V14.5H6.5V9.5H14.5V5H6.5Z" fill="#E94235" />
      <path d="M14.5 14.5H6.5V19H15.5C16.6 19 17.5 18.1 17.5 17V14L14.5 11.5V14.5Z" fill="#2684FC" />
      <path d="M15.5 5H14.5V12L17.5 9.5V7C17.5 5.9 16.6 5 15.5 5Z" fill="#FFBA00" />
    </svg>
  );
}

export default GoogleMeetMark;
