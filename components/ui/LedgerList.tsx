"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

export interface LedgerListItem {
  id: string;
  /** Left cell content (number + suffix, icon + short label, or step numeral). */
  lead: React.ReactNode;
  /** Term heading (<dt>). */
  title: string;
  /** Description (<dd>). */
  description: React.ReactNode;
}

export interface LedgerListProps
  extends React.HTMLAttributes<HTMLDListElement> {
  items: readonly LedgerListItem[];
}

/**
 * Shared LedgerList Primitive:
 * Semantic <dl> with hairline rows (border-t + border-b border-border),
 * pairing a left number/label cell (cols 1-5) with a right <dt> + <dd> text cell (cols 6-12).
 */
export function LedgerList({
  items,
  className,
  ...props
}: LedgerListProps) {
  return (
    <dl
      className={cn("flex flex-col border-t border-border", className)}
      {...props}
    >
      {items.map((item) => (
        <div
          key={item.id}
          className="flex-1 min-h-[112px] border-b border-border grid grid-cols-1 md:grid-cols-12 items-center gap-2 md:gap-4 py-6 px-3 -mx-3 transition-colors duration-200 hover:bg-surface-2/50 cursor-default"
        >
          <dt className="md:col-span-5 min-w-0">{item.lead}</dt>
          <dd className="md:col-span-7 min-w-0">
            <p className="font-heading text-lg font-semibold text-text break-words [overflow-wrap:anywhere]">
              {item.title}
            </p>
            <div className="mt-1 text-small text-text-muted max-w-sm leading-relaxed break-words">
              {item.description}
            </div>
          </dd>
        </div>
      ))}
    </dl>
  );
}

export default LedgerList;
