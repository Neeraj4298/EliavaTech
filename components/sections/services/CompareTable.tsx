"use client";

import * as React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import {
  SERVICE_COMPARISON_ITEMS,
  type ServiceComparisonItem,
} from "@/content/service-comparison";
import { COMPARISON_ICONS } from "./ServiceCard";

export interface CompareTableProps {
  items?: readonly ServiceComparisonItem[];
}

export function CompareTable({
  items = SERVICE_COMPARISON_ITEMS,
}: CompareTableProps) {
  return (
    <div
      tabIndex={0}
      role="region"
      aria-label="Service comparison ledger"
      className="overflow-x-auto border-t border-border focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
    >
      <table className="w-full min-w-[780px] border-collapse text-left">
        <thead>
          <tr className="border-b border-border text-xs text-text-muted">
            <th
              scope="col"
              className="sticky left-0 z-10 w-48 bg-bg/95 py-4 pr-6 font-medium text-text-muted backdrop-blur-xs"
            >
              Dimension
            </th>
            {items.map((item) => {
              const IconComp = COMPARISON_ICONS[item.icon];
              return (
                <th
                  key={item.id}
                  scope="col"
                  className="px-4 py-4 font-heading text-small font-semibold text-text"
                >
                  <span className="inline-flex items-center gap-2">
                    <IconComp
                      strokeWidth={1.5}
                      aria-hidden="true"
                      className="h-4 w-4 shrink-0 text-text-muted"
                    />
                    <span>{item.name}</span>
                  </span>
                </th>
              );
            })}
          </tr>
        </thead>
        <tbody className="divide-y divide-border">
          {/* Row 1: Primary Outcome */}
          <tr className="transition-colors duration-200 hover:bg-surface-2/50">
            <th
              scope="row"
              className="sticky left-0 z-10 bg-bg/95 py-6 pr-6 align-top font-heading text-base font-semibold text-text backdrop-blur-xs"
            >
              Primary Outcome
            </th>
            {items.map((item) => (
              <td
                key={item.id}
                className="px-4 py-6 align-top text-small text-text-muted leading-relaxed"
              >
                {item.outcome}
              </td>
            ))}
          </tr>

          {/* Row 2: Typical Launch Timeline */}
          <tr className="transition-colors duration-200 hover:bg-surface-2/50">
            <th
              scope="row"
              className="sticky left-0 z-10 bg-bg/95 py-6 pr-6 align-top font-heading text-base font-semibold text-text backdrop-blur-xs"
            >
              Typical Launch Timeline
            </th>
            {items.map((item) => (
              <td
                key={item.id}
                className="px-4 py-6 align-top text-small text-text-muted leading-relaxed tabular-nums"
              >
                {item.launchTime}
              </td>
            ))}
          </tr>

          {/* Row 3: Starting Investment */}
          <tr className="transition-colors duration-200 hover:bg-surface-2/50">
            <th
              scope="row"
              className="sticky left-0 z-10 bg-bg/95 py-6 pr-6 align-top font-heading text-base font-semibold text-text backdrop-blur-xs"
            >
              Starting Investment
            </th>
            {items.map((item) => (
              <td key={item.id} className="px-4 py-6 align-top space-y-2">
                <span className="block font-mono text-xs font-medium text-text tabular-nums">
                  {item.priceLabel}
                </span>
                <Link
                  href={`/services/${item.slug}`}
                  className="group inline-flex items-center gap-1 text-xs font-medium text-primary hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-xs"
                >
                  <span>View scope</span>
                  <ArrowRight
                    strokeWidth={1.75}
                    aria-hidden="true"
                    className="h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-x-0.5"
                  />
                </Link>
              </td>
            ))}
          </tr>
        </tbody>
      </table>
    </div>
  );
}

export default CompareTable;
