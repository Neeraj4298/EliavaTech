import * as React from "react";

export interface AppMarkSvgProps extends React.SVGProps<SVGSVGElement> {
  monochrome?: boolean;
}

/**
 * Official WhatsApp Mark (speech bubble + telephone handset).
 * Official colour: #25D366. Monochrome: currentColor.
 */
export function WhatsAppMark({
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
        fillRule="evenodd"
        clipRule="evenodd"
        d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91C2.13 13.66 2.59 15.36 3.45 16.86L2.05 22L7.3 20.62C8.75 21.41 10.38 21.83 12.04 21.83C17.5 21.83 21.95 17.38 21.95 11.92C21.95 9.27 20.92 6.78 19.05 4.91C17.18 3.03 14.69 2 12.04 2ZM12.05 3.67C14.25 3.67 16.31 4.53 17.87 6.09C19.42 7.65 20.28 9.72 20.28 11.92C20.28 16.46 16.58 20.15 12.04 20.15C10.56 20.15 9.11 19.76 7.85 19L7.55 18.83L4.43 19.65L5.26 16.61L5.06 16.29C4.24 14.98 3.8 13.47 3.8 11.91C3.81 7.37 7.5 3.67 12.05 3.67ZM8.53 7.33C8.37 7.33 8.1 7.39 7.87 7.64C7.65 7.89 7 8.49 7 9.71C7 10.93 7.89 12.11 8.01 12.27C8.14 12.44 9.76 14.94 12.25 16.01C14.34 16.92 14.77 16.74 15.22 16.7C15.67 16.66 16.68 16.1 16.89 15.52C17.1 14.94 17.1 14.45 17.04 14.34C16.97 14.24 16.81 14.18 16.56 14.05C16.31 13.93 15.09 13.33 14.87 13.25C14.64 13.17 14.48 13.12 14.31 13.37C14.15 13.62 13.67 14.18 13.53 14.34C13.38 14.51 13.24 14.53 12.99 14.4C12.74 14.28 11.94 14.01 10.99 13.17C10.25 12.51 9.75 11.7 9.61 11.45C9.47 11.2 9.59 11.07 9.72 10.94C9.83 10.83 9.97 10.65 10.09 10.51C10.21 10.37 10.26 10.26 10.34 10.1C10.42 9.93 10.38 9.79 10.32 9.66C10.26 9.54 9.77 8.32 9.56 7.82C9.36 7.34 9.16 7.35 9.01 7.34C8.86 7.33 8.7 7.33 8.53 7.33Z"
        fill={monochrome ? "currentColor" : "#25D366"}
      />
    </svg>
  );
}

export default WhatsAppMark;
