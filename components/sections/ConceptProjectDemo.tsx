"use client";

import * as React from "react";
import { ArrowRight, Check } from "lucide-react";
import { usePrefersReducedMotion } from "@/lib/motion";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/utils";

export interface ConceptProjectDemoProps {
  demoType: "clinic" | "ecommerce" | "crm";
  demoUrl: string;
}

type StagePhase = "before" | "with";

const MANUAL_PROCESS_ROWS: Record<
  ConceptProjectDemoProps["demoType"],
  { title: string; subtitle: string; rows: { label: string; issue: string }[] }
> = {
  clinic: {
    title: "CarePlus Dental & Family Clinic — Manual Reception",
    subtitle: "Before online booking & automated WhatsApp reminders",
    rows: [
      {
        label: "Reception phone line",
        issue: "3 missed patient calls during peak consultation hours",
      },
      {
        label: "Paper appointment register",
        issue: "Double-booked 6:15 PM slot with Dr. Rao",
      },
      {
        label: "No automated reminder",
        issue: "Evening patient forgot appointment time",
      },
    ],
  },
  ecommerce: {
    title: "Indigo Handloom Store — Manual DM Orders",
    subtitle: "Before online checkout, live stock & automated GST billing",
    rows: [
      {
        label: "WhatsApp DM order",
        issue: "Customer waiting 3 hours for stock confirmation",
      },
      {
        label: "UPI payment screenshot",
        issue: "Manual bank verification still pending",
      },
      {
        label: "Handwritten tax bill",
        issue: "HSN 6205 & 12% GST calculated manually at night",
      },
    ],
  },
  crm: {
    title: "Skyline Realty — Scattered Lead Spreadsheets",
    subtitle: "Before unified pipeline & automated WhatsApp brochures",
    rows: [
      {
        label: "Property portal email",
        issue: "3BHK Whitefield brochure sent 14 hours late",
      },
      {
        label: "Agent personal notebook",
        issue: "Saturday site-visit reminder missed",
      },
      {
        label: "Disconnected Excel sheet",
        issue: "No visibility into active negotiation stage",
      },
    ],
  },
};

export function ConceptProjectDemo({
  demoType,
  demoUrl,
}: ConceptProjectDemoProps) {
  const prefersReducedMotion = usePrefersReducedMotion();
  const [phase, setPhase] = React.useState<StagePhase>("before");

  // Interactive demo state
  const [slot, setSlot] = React.useState("Tomorrow, 6:15 PM");
  const [booked, setBooked] = React.useState(false);
  const [qty, setQty] = React.useState(2);
  const [orderPlaced, setOrderPlaced] = React.useState(false);
  const [crmStage, setCrmStage] = React.useState("Brochure Sent");

  const enterTimerRef = React.useRef<ReturnType<typeof setTimeout> | null>(
    null
  );
  const leaveTimerRef = React.useRef<ReturnType<typeof setTimeout> | null>(
    null
  );
  const manualOverrideRef = React.useRef<StagePhase | null>(null);

  const clearTimers = React.useCallback(() => {
    if (enterTimerRef.current) {
      clearTimeout(enterTimerRef.current);
      enterTimerRef.current = null;
    }
    if (leaveTimerRef.current) {
      clearTimeout(leaveTimerRef.current);
      leaveTimerRef.current = null;
    }
  }, []);

  React.useEffect(() => {
    return () => clearTimers();
  }, [clearTimers]);

  const handleStagePointerEnter = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse" && e.pointerType !== "pen") return;
    if (manualOverrideRef.current !== null) return;
    clearTimers();
    if (prefersReducedMotion) {
      setPhase("with");
      return;
    }
    enterTimerRef.current = setTimeout(() => {
      setPhase("with");
    }, 150);
  };

  const handleStagePointerLeave = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse" && e.pointerType !== "pen") return;
    if (manualOverrideRef.current !== null) return;
    clearTimers();
    if (prefersReducedMotion) {
      setPhase("before");
      return;
    }
    leaveTimerRef.current = setTimeout(() => {
      setPhase("before");
    }, 250);
  };

  const handleStagePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "touch") return;
    const target = e.target as HTMLElement;
    if (target.closest("button")) return;
    clearTimers();
    setPhase((prev) => {
      const next: StagePhase = prev === "before" ? "with" : "before";
      manualOverrideRef.current = next;
      return next;
    });
  };

  const manualInfo = MANUAL_PROCESS_ROWS[demoType];
  const isWith = phase === "with";

  const subtotal = 1499 * qty;
  const gst = Math.round(subtotal * 0.12);
  const total = subtotal + gst;
  const crmStages = [
    "New Enquiry",
    "Brochure Sent",
    "Site Visit Scheduled",
    "Negotiation",
  ];

  return (
    <div
      onPointerEnter={handleStagePointerEnter}
      onPointerLeave={handleStagePointerLeave}
      onPointerUp={handleStagePointerUp}
      className={cn(
        "relative flex flex-col justify-between rounded-card border bg-surface-2/40 overflow-hidden select-none",
        prefersReducedMotion
          ? ""
          : "transition-colors duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]",
        isWith ? "border-primary/40" : "border-border"
      )}
    >
      {/* Top Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border/70 bg-surface/70 px-5 py-3.5 sm:px-6">
        <div className="flex flex-wrap items-center gap-2.5 text-xs">
          <span className="inline-flex items-center rounded-md border border-border bg-surface px-2.5 py-0.5 font-medium text-text">
            Concept project
          </span>
          <span className="font-mono text-text-muted">{demoUrl}</span>
        </div>

        <div
          role="group"
          aria-label="Preview state"
          className="relative grid grid-cols-2 items-center rounded-md border border-border bg-surface p-0.5 text-xs font-medium"
        >
          <span
            aria-hidden="true"
            className={cn(
              "pointer-events-none absolute inset-y-0.5 left-0.5 w-[calc(50%-2px)] rounded-[5px] border transition-transform",
              prefersReducedMotion
                ? "duration-0"
                : "duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]",
              isWith
                ? "translate-x-full bg-primary/10 border-primary/25"
                : "translate-x-0 bg-surface-2 border-border/60"
            )}
          />
          <button
            type="button"
            aria-pressed={!isWith}
            onClick={(e) => {
              e.stopPropagation();
              clearTimers();
              manualOverrideRef.current = "before";
              setPhase("before");
            }}
            className={cn(
              "relative z-10 rounded-[5px] px-3 py-1.5 text-center transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary",
              !isWith ? "text-text" : "text-text-muted hover:text-text"
            )}
          >
            Manual process
          </button>
          <button
            type="button"
            aria-pressed={isWith}
            onClick={(e) => {
              e.stopPropagation();
              clearTimers();
              manualOverrideRef.current = "with";
              setPhase("with");
            }}
            className={cn(
              "relative z-10 rounded-[5px] px-3 py-1.5 text-center transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary",
              isWith ? "text-primary" : "text-text-muted hover:text-text"
            )}
          >
            Working demo
          </button>
        </div>
      </div>
      {/* Main Stage Body */}
      <div className="relative min-h-[280px] sm:min-h-[260px] p-5 sm:p-7 flex flex-col justify-center">
        {!isWith ? (
          <div className="mx-auto w-full max-w-3xl rounded-card border border-border bg-surface p-5 sm:p-6 opacity-75">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border pb-3.5">
              <div>
                <p className="font-heading text-base font-semibold text-text">
                  {manualInfo.title}
                </p>
                <p className="text-xs text-text-muted">{manualInfo.subtitle}</p>
              </div>
              <span className="text-xs font-medium text-text-muted">
                Manual process
              </span>
            </div>

            <div className="divide-y divide-border pt-1">
              {manualInfo.rows.map((row) => (
                <div
                  key={row.label}
                  className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 py-3 text-small"
                >
                  <span className="font-medium text-text-muted">
                    {row.label}
                  </span>
                  <span className="text-xs text-text-muted">{row.issue}</span>
                </div>
              ))}
            </div>
          </div>
        ) : (
          <div className="mx-auto w-full max-w-3xl rounded-card border border-border bg-surface p-5 sm:p-6 ring-1 ring-inset ring-border/60">
            {demoType === "clinic" && (
              <div className="space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border pb-3.5">
                  <div>
                    <p className="font-heading text-base font-semibold text-text">
                      CarePlus Dental &amp; Family Clinic
                    </p>
                    <p className="text-xs text-text-muted">
                      Select a consultation slot with Dr. Rao
                    </p>
                  </div>
                  <span className="text-xs font-medium text-text-muted">
                    Concept project
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                  {[
                    "Tomorrow, 11:00 AM",
                    "Tomorrow, 5:30 PM",
                    "Tomorrow, 6:15 PM",
                  ].map((s) => {
                    const active = slot === s;
                    return (
                      <button
                        key={s}
                        type="button"
                        aria-pressed={active}
                        onClick={() => {
                          manualOverrideRef.current = "with";
                          setSlot(s);
                          setBooked(false);
                        }}
                        className={cn(
                          "rounded-lg border p-3 text-left text-xs font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary",
                          active
                            ? "border-primary bg-primary/10 text-primary"
                            : "border-border bg-surface-2/40 text-text hover:border-primary/40"
                        )}
                      >
                        {s}
                      </button>
                    );
                  })}
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                  <Button
                    variant="primary"
                    size="sm"
                    onClick={() => {
                      manualOverrideRef.current = "with";
                      setBooked(true);
                    }}
                  >
                    {booked ? "Slot Confirmed" : `Confirm ${slot}`}
                  </Button>
                  <span className="inline-flex items-center gap-2 text-xs text-text">
                    <span
                      aria-hidden="true"
                      className={cn(
                        "h-1.5 w-1.5 rounded-full shrink-0",
                        booked ? "bg-success" : "bg-primary"
                      )}
                    />
                    <span>
                      {booked
                        ? "WhatsApp confirmation sent · reminder scheduled 2h before"
                        : `Selected: ${slot}`}
                    </span>
                  </span>
                </div>
              </div>
            )}

            {demoType === "ecommerce" && (
              <div className="space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border pb-3.5">
                  <div>
                    <p className="font-heading text-base font-semibold text-text">
                      Indigo Handloom Storefront
                    </p>
                    <p className="text-xs text-text-muted">
                      SKU: IHL-KURTA-M · HSN 6205 · 12% GST
                    </p>
                  </div>
                  <span className="text-xs font-medium text-text-muted">
                    Concept project
                  </span>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-4 rounded-lg border border-border bg-surface-2/40 p-3.5">
                  <div className="flex items-center gap-2">
                    <span className="text-small font-medium text-text">
                      Quantity:
                    </span>
                    {[1, 2, 3].map((n) => {
                      const active = qty === n;
                      return (
                        <button
                          key={n}
                          type="button"
                          aria-pressed={active}
                          aria-label={`Quantity ${n}`}
                          onClick={() => {
                            manualOverrideRef.current = "with";
                            setQty(n);
                            setOrderPlaced(false);
                          }}
                          className={cn(
                            "h-8 w-8 rounded-lg border font-mono text-xs tabular-nums transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary",
                            active
                              ? "border-primary bg-primary text-on-primary"
                              : "border-border bg-surface text-text hover:border-primary/40"
                          )}
                        >
                          {n}
                        </button>
                      );
                    })}
                  </div>
                  <div className="font-mono text-xs text-text-muted tabular-nums">
                    Subtotal: ₹{subtotal} + GST: ₹{gst} ={" "}
                    <strong className="text-text">₹{total}</strong>
                  </div>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                  <Button
                    variant="primary"
                    size="sm"
                    onClick={() => {
                      manualOverrideRef.current = "with";
                      setOrderPlaced(true);
                    }}
                  >
                    {orderPlaced
                      ? "Razorpay UPI Paid"
                      : `Pay ₹${total} via Razorpay`}
                  </Button>
                  <span className="inline-flex items-center gap-2 text-xs text-text">
                    <span
                      aria-hidden="true"
                      className={cn(
                        "h-1.5 w-1.5 rounded-full shrink-0",
                        orderPlaced ? "bg-success" : "bg-primary"
                      )}
                    />
                    <span>
                      {orderPlaced
                        ? `GST invoice PDF generated · stock deducted (-${qty})`
                        : "Live stock: 14 units ready"}
                    </span>
                  </span>
                </div>
              </div>
            )}
            {demoType === "crm" && (
              <div className="space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border pb-3.5">
                  <div>
                    <p className="font-heading text-base font-semibold text-text">
                      Skyline Realty Lead CRM
                    </p>
                    <p className="text-xs text-text-muted">
                      Lead #L-104 · 3BHK Whitefield · Budget ₹1.4 Cr
                    </p>
                  </div>
                  <span className="text-xs font-medium text-text-muted">
                    Concept project
                  </span>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                  {crmStages.map((st) => {
                    const active = crmStage === st;
                    return (
                      <button
                        key={st}
                        type="button"
                        aria-pressed={active}
                        onClick={() => {
                          manualOverrideRef.current = "with";
                          setCrmStage(st);
                        }}
                        className={cn(
                          "rounded-lg border p-2.5 text-left text-xs font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary",
                          active
                            ? "border-primary bg-primary/10 text-primary"
                            : "border-border bg-surface-2/40 text-text-muted hover:text-text"
                        )}
                      >
                        {st}
                      </button>
                    );
                  })}
                </div>

                <div className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-border bg-surface-2/40 p-3 text-xs">
                  <span className="font-medium text-text">
                    Active stage: {crmStage}
                  </span>
                  <span className="inline-flex items-center gap-2 text-text">
                    <span
                      aria-hidden="true"
                      className="h-1.5 w-1.5 rounded-full bg-success shrink-0"
                    />
                    <span>WhatsApp follow-up synced</span>
                  </span>
                </div>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Bottom Full-Width Affordance Bar */}
      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          clearTimers();
          setPhase((prev) => {
            const next: StagePhase = prev === "before" ? "with" : "before";
            manualOverrideRef.current = next;
            return next;
          });
        }}
        className={cn(
          "group flex w-full items-center justify-between gap-3 border-t px-5 py-3 text-left text-xs font-medium transition-colors duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-primary sm:px-6",
          isWith
            ? "border-primary/25 bg-primary/8 text-primary"
            : "border-border/80 bg-surface/90 text-text-muted hover:text-text"
        )}
      >
        {isWith ? (
          <span className="inline-flex items-center gap-2">
            <Check
              strokeWidth={2}
              aria-hidden="true"
              className="h-3.5 w-3.5 shrink-0 text-primary"
            />
            <span>
              Working demo active — test the controls above (click to view
              manual process)
            </span>
          </span>
        ) : (
          <>
            <span className="hidden lg:inline">Hover to try the demo</span>
            <span className="lg:hidden">Tap to try</span>
          </>
        )}

        <ArrowRight
          strokeWidth={1.75}
          aria-hidden="true"
          className={cn(
            "h-3.5 w-3.5 shrink-0 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]",
            isWith ? "translate-x-0.5 text-primary" : "group-hover:translate-x-1"
          )}
        />
      </button>
    </div>
  );
}

export default ConceptProjectDemo;
