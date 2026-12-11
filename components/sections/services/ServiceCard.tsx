"use client";

import * as React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Bot,
  Code2,
  Globe,
  ShieldCheck,
  ShoppingCart,
} from "lucide-react";
import type {
  ServiceComparisonIconName,
  ServiceComparisonItem,
} from "@/content/service-comparison";
import {
  EASE_STANDARD,
  MOTION_DURATION,
  usePrefersReducedMotion,
} from "@/lib/motion";
import { cn } from "@/lib/utils";

export const COMPARISON_ICONS: Record<
  ServiceComparisonIconName,
  React.ComponentType<{ className?: string; strokeWidth?: number }>
> = {
  Globe,
  ShoppingCart,
  Bot,
  Code2,
  ShieldCheck,
};

function formatInr(amount: number): string {
  return `₹${amount.toLocaleString("en-IN")}`;
}

export interface ServiceCardProps {
  item: ServiceComparisonItem;
  index: number;
  className?: string;
}

export function ServiceCard({ item, index, className }: ServiceCardProps) {
  const prefersReducedMotion = usePrefersReducedMotion();
  const IconComp = COMPARISON_ICONS[item.icon] ?? Globe;

  return (
    <motion.article
      initial={
        prefersReducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }
      }
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{
        duration: prefersReducedMotion ? 0 : MOTION_DURATION.slow,
        delay: prefersReducedMotion ? 0 : index * 0.06,
        ease: EASE_STANDARD,
      }}
      className={cn(
        "flex h-full flex-col justify-between rounded-card border border-border bg-surface p-6 transition-colors duration-200 hover:border-primary/40",
        className
      )}
    >

      <div className="space-y-5">
        {/* Top Row: Monospace Index + Quiet 16px Icon */}
        <div className="flex items-center justify-between gap-3">
          <span className="font-mono text-xs text-text-muted tabular-nums">
            {String(index + 1).padStart(2, "0")}
          </span>
          <IconComp
            strokeWidth={1.5}
            aria-hidden="true"
            className="h-4 w-4 shrink-0 text-text-muted"
          />
        </div>

        {/* Service Name & Static Tabular Price */}
        <div className="space-y-3">
          <h3 className="font-heading text-lg font-semibold text-text">
            {item.name}
          </h3>

          <div>
            <span className="block text-xs text-text-muted">
              {item.pricePrefix}
            </span>
            <div className="mt-1 flex items-baseline gap-1">
              <span className="font-heading text-2xl font-semibold tracking-tight text-text tabular-nums">
                {formatInr(item.priceAmount)}
              </span>
              {item.priceSuffix && (
                <span className="text-small text-text-muted">
                  {item.priceSuffix}
                </span>
              )}
            </div>
          </div>
        </div>

        {/* Hairline Spec Rows (No decorative row icons, no tinted pills, no fake progress bars) */}
        <dl className="border-t border-border divide-y divide-border">
          <div className="py-3.5 space-y-1">
            <dt className="text-xs text-text-muted">Primary outcome</dt>
            <dd className="text-small text-text leading-snug">
              {item.outcome}
            </dd>
          </div>

          <div className="py-3.5 space-y-1">
            <dt className="text-xs text-text-muted">Typical launch</dt>
            <dd className="text-small font-medium text-text tabular-nums">
              {item.launchTime}
            </dd>
          </div>
        </dl>
      </div>

      {/* Footer Link */}
      <div className="mt-4 border-t border-border pt-4">
        <Link
          href={`/services/${item.slug}`}
          className="group inline-flex w-full items-center justify-between gap-2 text-small font-medium text-primary hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-xs"
        >
          <span>View scope</span>
          <ArrowRight
            strokeWidth={1.75}
            aria-hidden="true"
            className="h-4 w-4 shrink-0 text-primary transition-transform duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-1"
          />
        </Link>
      </div>
    </motion.article>
  );
}

export default ServiceCard;
