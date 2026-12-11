import * as React from "react";
import { cn } from "@/lib/utils";

export interface DeviceMockupProps {
  type?: "browser" | "phone";
  url?: string;
  title?: string;
  children: React.ReactNode;
  className?: string;
}

function formatMockupPath(rawUrl: string): string {
  const trimmed = rawUrl.trim();
  if (!trimmed) return "Sample preview";
  if (
    !trimmed.includes("eliavatech.") &&
    !trimmed.startsWith("http") &&
    !trimmed.startsWith("/")
  ) {
    return trimmed;
  }
  if (trimmed.startsWith("/")) return trimmed;
  const withoutProtocol = trimmed.replace(/^https?:\/\//i, "");
  const slashIndex = withoutProtocol.indexOf("/");
  if (slashIndex === -1) return "Sample preview";
  const pathPart = withoutProtocol.slice(slashIndex + 1).replace(/-/g, " ");
  return `Sample view · ${pathPart}`;
}

export function DeviceMockup({
  type = "browser",
  url = "/work",
  title = "Preview",
  children,
  className,
}: DeviceMockupProps) {
  if (type === "phone") {
    return (
      <div
        className={cn(
          "mx-auto w-full max-w-[320px] rounded-[28px] border-2 border-border bg-surface p-2.5",
          className
        )}
      >
        <div className="mx-auto mb-2 h-1.5 w-16 rounded-pill bg-border" aria-hidden="true" />
        <div className="overflow-hidden rounded-[20px] border border-border bg-bg">
          {children}
        </div>
      </div>
    );
  }

  const displayPath = formatMockupPath(url);

  return (
    <div
      className={cn(
        "w-full overflow-hidden rounded-card border border-border bg-surface",
        className
      )}
    >
      {/* Simplified chrome bar: path only, no traffic-light dots */}
      <div className="flex items-center justify-between gap-3 border-b border-border bg-surface-2/80 px-3.5 py-2">
        <div className="rounded-md border border-border/80 bg-surface px-2.5 py-0.5 text-xs text-text-muted">
          {displayPath}
        </div>
        <span className="text-xs text-text-muted tabular-nums">
          {title}
        </span>
      </div>

      {/* Viewport */}
      <div className="bg-bg p-3.5">{children}</div>
    </div>
  );
}

export default DeviceMockup;
