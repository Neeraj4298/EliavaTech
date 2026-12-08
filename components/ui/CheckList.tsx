"use client";

import * as React from "react";
import { Check } from "lucide-react";
import { cn } from "@/lib/utils";

export interface CheckListProps extends React.HTMLAttributes<HTMLUListElement> {
  items: readonly string[];
  columns?: 1 | 2 | 3;
  size?: "sm" | "body";
}

const columnClasses: Record<NonNullable<CheckListProps["columns"]>, string> = {
  1: "grid-cols-1",
  2: "grid-cols-1 sm:grid-cols-2",
  3: "grid-cols-1 sm:grid-cols-3",
};

/**
 * Shared CheckList Primitive:
 * Plain 16px Check icon in text-primary (no circle background) + short text items.
 */
export function CheckList({
  items,
  columns = 1,
  size = "body",
  className,
  ...props
}: CheckListProps) {
  return (
    <ul
      className={cn(
        "grid gap-3",
        columnClasses[columns],
        className
      )}
      {...props}
    >
      {items.map((item) => (
        <li key={item} className="flex items-start gap-3">
          <Check
            aria-hidden="true"
            strokeWidth={2}
            className="mt-1 h-4 w-4 shrink-0 text-primary"
          />
          <span
            className={cn(
              "font-medium text-text",
              size === "body" ? "text-body" : "text-small"
            )}
          >
            {item}
          </span>
        </li>
      ))}
    </ul>
  );
}

export default CheckList;
