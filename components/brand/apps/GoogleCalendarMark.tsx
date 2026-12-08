import * as React from "react";
import type { AppMarkSvgProps } from "./WhatsAppMark";

/**
 * Official Google Calendar Mark (2020 4-colour square with folded corner & "31").
 */
export function GoogleCalendarMark({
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
          d="M5 3H19C20.1 3 21 3.9 21 5V16L16 21H5C3.9 21 3 20.1 3 19V5C3 3.9 3.9 3 5 3ZM5 7V19H15V15H19V7H5ZM7.5 11.5H10.5V13H8.8V14H10.5V15.5H7.5V14.3H9.2V13.3H7.5V11.5ZM13 11.5H14.5V15.5H13V11.5Z"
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
      <path d="M18 3H6C4.34 3 3 4.34 3 6V18C3 19.66 4.34 21 6 21H16L21 16V6C21 4.34 19.66 3 18 3Z" fill="#4285F4" />
      <path d="M21 6C21 4.34 19.66 3 18 3H16V16H21V6Z" fill="#FBBC04" />
      <path d="M3 16V18C3 19.66 4.34 21 6 21H16V16H3Z" fill="#34A853" />
      <path d="M16 21L21 16H16V21Z" fill="#EA4335" />
      <rect x="6.5" y="6.5" width="11" height="11" rx="1.2" fill="#FFFFFF" />
      <path
        d="M8.1 10.6C8.5 10.1 9.1 9.8 9.9 9.8C11.1 9.8 11.9 10.5 11.9 11.5C11.9 12.2 11.5 12.7 10.9 12.9C11.6 13.1 12.1 13.7 12.1 14.5C12.1 15.6 11.1 16.3 9.9 16.3C9 16.3 8.3 15.9 7.9 15.3L8.9 14.6C9.1 15 9.5 15.2 9.9 15.2C10.5 15.2 10.9 14.9 10.9 14.4C10.9 13.9 10.5 13.6 9.8 13.6H9.2V12.5H9.8C10.4 12.5 10.7 12.2 10.7 11.7C10.7 11.2 10.4 10.9 9.9 10.9C9.4 10.9 9.1 11.1 8.9 11.5L8.1 10.6ZM14.4 11.2L13.3 11.9L12.7 10.9L14.6 9.9H15.6V16.2H14.4V11.2Z"
        fill="#1A73E8"
      />
    </svg>
  );
}

export default GoogleCalendarMark;
