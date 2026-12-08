"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

export interface TabStageItem {
  id: string;
  label: string;
  icon?: React.ComponentType<{ className?: string; strokeWidth?: number }>;
  summary?: string;
  action?: React.ReactNode;
  stage: React.ReactNode;
}

export interface TabStageProps extends React.HTMLAttributes<HTMLDivElement> {
  items: readonly TabStageItem[];
  ariaLabel: string;
  orientation?: "horizontal" | "vertical";
  defaultTabId?: string;
  stageClassName?: string;
}

export function TabStage({
  items,
  ariaLabel,
  orientation = "horizontal",
  defaultTabId,
  stageClassName,
  className,
  ...props
}: TabStageProps) {
  const [selectedId, setSelectedId] = React.useState(
    defaultTabId ?? items[0]?.id ?? ""
  );
  const tabRefs = React.useRef<(HTMLButtonElement | null)[]>([]);
  const baseId = React.useId();

  const selectedIndex = Math.max(
    0,
    items.findIndex((i) => i.id === selectedId)
  );
  const activeItem = items[selectedIndex] ?? items[0];

  const handleKeyDown = (
    e: React.KeyboardEvent<HTMLButtonElement>,
    idx: number
  ) => {
    const count = items.length;
    if (e.key === "ArrowRight" || e.key === "ArrowDown") {
      e.preventDefault();
      const next = (idx + 1) % count;
      setSelectedId(items[next].id);
      tabRefs.current[next]?.focus();
    } else if (e.key === "ArrowLeft" || e.key === "ArrowUp") {
      e.preventDefault();
      const prev = (idx - 1 + count) % count;
      setSelectedId(items[prev].id);
      tabRefs.current[prev]?.focus();
    } else if (e.key === "Home") {
      e.preventDefault();
      setSelectedId(items[0].id);
      tabRefs.current[0]?.focus();
    } else if (e.key === "End") {
      e.preventDefault();
      setSelectedId(items[count - 1].id);
      tabRefs.current[count - 1]?.focus();
    }
  };

  if (!activeItem) return null;

  if (orientation === "vertical") {
    return (
      <div
        className={cn(
          "grid grid-cols-1 lg:grid-cols-12 items-stretch gap-6 lg:gap-16",
          className
        )}
        {...props}
      >
        <div
          role="group"
          aria-label={ariaLabel}
          className="lg:col-span-5 flex flex-col justify-between border-t border-border"
        >
          {items.map((item, idx) => {
            const active = item.id === activeItem.id;
            return (
              <div key={item.id} className="border-b border-border py-4">
                <button
                  ref={(el) => {
                    tabRefs.current[idx] = el;
                  }}
                  type="button"
                  id={`${baseId}-tab-${item.id}`}
                  aria-expanded={active}
                  aria-controls={`${baseId}-panel-${item.id}`}
                  onClick={() => setSelectedId(item.id)}
                  onKeyDown={(e) => handleKeyDown(e, idx)}
                  className="group flex w-full items-baseline gap-4 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-xs"
                >
                  <span className="font-mono text-xs text-text-muted tabular-nums">
                    {String(idx + 1).padStart(2, "0")}
                  </span>
                  <span
                    className={cn(
                      "font-heading text-lg font-semibold transition-colors duration-150",
                      active ? "text-text" : "text-text-muted group-hover:text-text"
                    )}
                  >
                    {item.label}
                  </span>
                </button>
                {active && (item.summary || item.action) && (
                  <div className="mt-2 pl-8 space-y-2">
                    {item.summary && (
                      <p className="text-small text-text-muted leading-relaxed">
                        {item.summary}
                      </p>
                    )}
                    {item.action}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        <div
          id={`${baseId}-panel-${activeItem.id}`}
          role="region"
          aria-labelledby={`${baseId}-tab-${activeItem.id}`}
          className={cn(
            "lg:col-span-7 overflow-hidden rounded-card border border-border bg-surface-2/40 p-6 lg:p-8",
            stageClassName
          )}
        >
          {activeItem.stage}
        </div>
      </div>
    );
  }

  return (
    <div className={cn("w-full", className)} {...props}>
      <div className="rounded-card border border-border bg-surface-2/60 p-1.5">
        <div
          role="tablist"
          aria-label={ariaLabel}
          aria-orientation="horizontal"
          className="flex items-center gap-1 overflow-x-auto lg:overflow-visible snap-x snap-mandatory no-scrollbar chips-edge-mask lg:[mask-image:none] lg:[-webkit-mask-image:none]"
        >
          {items.map((item, idx) => {
            const active = item.id === activeItem.id;
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                ref={(el) => {
                  tabRefs.current[idx] = el;
                }}
                type="button"
                role="tab"
                id={`${baseId}-tab-${item.id}`}
                aria-selected={active}
                aria-controls={`${baseId}-panel-${item.id}`}
                tabIndex={active ? 0 : -1}
                onClick={() => setSelectedId(item.id)}
                onKeyDown={(e) => handleKeyDown(e, idx)}
                className={cn(
                  "snap-start shrink-0 lg:flex-1 min-h-11 inline-flex items-center justify-center gap-2 rounded-lg px-3 py-2 text-small font-medium whitespace-nowrap transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary",
                  active
                    ? "border border-border bg-surface text-text"
                    : "border border-transparent text-text-muted hover:text-text"
                )}
              >
                {Icon && (
                  <Icon
                    strokeWidth={1.5}
                    aria-hidden="true"
                    className={cn(
                      "h-4 w-4 shrink-0 transition-colors",
                      active ? "text-primary" : "text-text-muted"
                    )}
                  />
                )}
                <span>{item.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      <div
        id={`${baseId}-panel-${activeItem.id}`}
        role="tabpanel"
        aria-labelledby={`${baseId}-tab-${activeItem.id}`}
        className={cn(
          "mt-5 overflow-hidden rounded-card border border-border bg-surface",
          stageClassName
        )}
      >
        {activeItem.stage}
      </div>
    </div>
  );
}

export default TabStage;
