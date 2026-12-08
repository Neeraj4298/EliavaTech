import * as React from "react";
import type { AppMarkSvgProps } from "./WhatsAppMark";

/**
 * Official Google Sheets Mark (green folded document + spreadsheet grid).
 */
export function GoogleSheetsMark({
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
          d="M14 2H6C4.9 2 4 2.9 4 4V20C4 21.1 4.9 22 6 22H18C19.1 22 20 21.1 20 20V8L14 2ZM16 18H8V11H16V18ZM10 13V16H11.5V13H10ZM12.5 13V16H14V13H12.5ZM13 9V3.5L18.5 9H13Z"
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
      <path
        d="M14.5 2H6C4.9 2 4 2.9 4 4V20C4 21.1 4.9 22 6 22H18C19.1 22 20 21.1 20 20V7.5L14.5 2Z"
        fill="#0F9D58"
      />
      <path d="M14.5 2V7.5H20L14.5 2Z" fill="#87CEAC" />
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M7.5 10.5H16.5V18.5H7.5V10.5ZM9 12V13.8H11.3V12H9ZM12.7 12V13.8H15V12H12.7ZM9 15.2V17H11.3V15.2H9ZM12.7 15.2V17H15V15.2H12.7Z"
        fill="#FFFFFF"
      />
    </svg>
  );
}

export default GoogleSheetsMark;
