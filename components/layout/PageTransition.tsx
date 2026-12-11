import * as React from "react";

export interface PageTransitionProps {
  children: React.ReactNode;
}

/**
 * Non-blocking route wrapper: renders page content immediately on navigation
 * without a full-screen wipe or opacity-0 delay.
 */
export function PageTransition({ children }: PageTransitionProps) {
  return <div className="relative flex-1 flex flex-col">{children}</div>;
}

export default PageTransition;


