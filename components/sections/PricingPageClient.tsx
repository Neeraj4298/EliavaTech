"use client";

import * as React from "react";
import { CheckCircle2, ChevronDown } from "lucide-react";
import { PRICING_HEADER, PRICING_TIERS } from "@/content/pricing";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Button } from "@/components/ui/Button";
import { CheckList } from "@/components/ui/CheckList";
import { Input } from "@/components/ui/Input";
import { Select } from "@/components/ui/Select";
import { Textarea } from "@/components/ui/Textarea";
import { usePrefersReducedMotion } from "@/lib/motion";
import { trackFormSubmission } from "@/lib/analytics";
import {
  PRICING_BUDGET_OPTIONS,
  PRICING_SERVICE_OPTIONS,
} from "@/lib/contact-schema";
import {
  TurnstileWidget,
  resetTurnstileWidget,
} from "@/components/forms/TurnstileWidget";
import { cn } from "@/lib/utils";

const PRICING_TURNSTILE_ID = "pricing-turnstile";

const TIER_SERVICE_MAP: Record<string, string> = {
  "website-starter": "web-development",
  "website-business": "web-development",
  "website-ecommerce": "web-development",
  "automation-whatsapp": "integrations-automation",
  "automation-ai-assistant": "integrations-automation",
  "software-crm-dashboard": "custom-software",
  "care-essential": "ongoing-support",
  "care-growth": "ongoing-support",
  "care-pro": "ongoing-support",
};

function getTierContactHref(tierId: string): string {
  const mapped = TIER_SERVICE_MAP[tierId];
  return mapped ? `/contact?service=${encodeURIComponent(mapped)}` : "/contact";
}

export function PricingPageClient() {
  const prefersReducedMotion = usePrefersReducedMotion();
  const [billingMode, setBillingMode] = React.useState<"one-time" | "monthly">(
    "one-time"
  );
  const [expandedTiers, setExpandedTiers] = React.useState<
    Record<string, boolean>
  >({});

  const [quoteSent, setQuoteSent] = React.useState(false);
  const [name, setName] = React.useState("");
  const [email, setEmail] = React.useState("");
  const [service, setService] = React.useState("bundle");
  const [budgetRange, setBudgetRange] = React.useState("25k-50k");
  const [message, setMessage] = React.useState("");
  const [isSubmitting, setIsSubmitting] = React.useState(false);
  const [submitError, setSubmitError] = React.useState<string | null>(null);
  const [submittedEmail, setSubmittedEmail] = React.useState("");
  const [confirmationEmailSent, setConfirmationEmailSent] =
    React.useState(false);
  const [turnstileToken, setTurnstileToken] = React.useState("");

  const visibleTiers = PRICING_TIERS.filter(
    (tier) => tier.billingMode === billingMode
  );

  const toggleTierExpanded = (tierId: string) => {
    setExpandedTiers((prev) => ({
      ...prev,
      [tierId]: !prev[tierId],
    }));
  };

  const handleQuoteSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (isSubmitting) return;
    setSubmitError(null);
    setIsSubmitting(true);

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          service,
          budgetRange,
          message: message.trim(),
          website: "",
          source: "pricing",
          turnstileToken,
        }),
      });

      const payload = (await res.json().catch(() => null)) as {
        ok?: boolean;
        error?: string;
        userEmailSent?: boolean;
        fieldErrors?: Record<string, string[] | undefined>;
      } | null;

      if (!res.ok || !payload?.ok) {
        const firstFieldError = payload?.fieldErrors
          ? Object.values(payload.fieldErrors).flat().find(Boolean)
          : undefined;
        setSubmitError(
          firstFieldError ||
            payload?.error ||
            "Could not submit your quote request right now. Please try again."
        );
        setTurnstileToken("");
        resetTurnstileWidget(PRICING_TURNSTILE_ID);
        setIsSubmitting(false);
        return;
      }

      trackFormSubmission("pricing_custom_quote", service);
      setSubmittedEmail(email.trim());
      setConfirmationEmailSent(payload.userEmailSent === true);
      setQuoteSent(true);
      setIsSubmitting(false);
    } catch {
      setSubmitError(
        "Network error while sending your quote request. Please check your connection and try again."
      );
      setTurnstileToken("");
      resetTurnstileWidget(PRICING_TURNSTILE_ID);
      setIsSubmitting(false);
    }
  };

  const isMonthly = billingMode === "monthly";

  return (
    <div className="space-y-16">
      {/* 1. One-time / Monthly Shared Segmented Control with Sliding Thumb (400ms translateX) */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-1">
          <p className="font-heading text-lg font-semibold text-text">
            {isMonthly
              ? "Monthly technical care & hosting oversight"
              : "One-time setup & project builds"}
          </p>
          <p className="text-small text-text-muted">
            {isMonthly
              ? "No long-term lock-in. Upgrade, downgrade, or cancel any month."
              : "Founding client rates for our first 10 clients. You own the code and data."}
          </p>
        </div>

        <div
          role="tablist"
          aria-label="Billing view toggle"
          className="relative grid grid-cols-2 items-center rounded-card border border-border bg-surface-2/60 p-1 text-xs font-medium self-start sm:self-center min-w-[290px]"
        >
          <span
            aria-hidden="true"
            className={cn(
              "pointer-events-none absolute inset-y-1 left-1 w-[calc(50%-4px)] rounded-lg border border-border bg-surface transition-transform",
              prefersReducedMotion
                ? "duration-0"
                : "duration-400 ease-[cubic-bezier(0.22,1,0.36,1)]",
              isMonthly ? "translate-x-full" : "translate-x-0"
            )}
          />
          <button
            type="button"
            role="tab"
            aria-selected={!isMonthly}
            onClick={() => setBillingMode("one-time")}
            className={cn(
              "relative z-10 min-h-9 rounded-lg px-3.5 py-2 text-center transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary",
              !isMonthly ? "text-text" : "text-text-muted hover:text-text"
            )}
          >
            One-time Setup
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={isMonthly}
            onClick={() => setBillingMode("monthly")}
            className={cn(
              "relative z-10 min-h-9 rounded-lg px-3.5 py-2 text-center transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary",
              isMonthly ? "text-text" : "text-text-muted hover:text-text"
            )}
          >
            Monthly Care
          </button>
        </div>
      </div>

      {/* 2. Pricing Ledger / Table-Style Layout */}
      <div className="border-t border-border">
        {visibleTiers.map((tier, idx) => {
          const isExpanded = Boolean(expandedTiers[tier.id]);
          const hasMore = tier.features.length > 3;
          const visibleFeatures = isExpanded
            ? tier.features
            : tier.features.slice(0, 3);

          return (
            <div
              key={tier.id}
              className={cn(
                "grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start py-7 md:py-8 transition-colors duration-200",
                tier.highlighted
                  ? "my-3 rounded-card border border-primary/40 bg-surface px-5 sm:px-7"
                  : "border-b border-border px-1 sm:px-2"
              )}
            >
              {/* Left: Name + Summary */}
              <div className="lg:col-span-4 space-y-2">
                <div className="flex flex-wrap items-center gap-2 text-xs text-text-muted">
                  <span className="font-mono tabular-nums">
                    {String(idx + 1).padStart(2, "0")}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>{tier.category}</span>
                  {tier.highlighted && (
                    <>
                      <span aria-hidden="true">·</span>
                      <span className="font-medium text-primary">
                        Most popular
                      </span>
                    </>
                  )}
                </div>

                <h2 className="font-heading text-xl md:text-2xl font-semibold text-text">
                  {tier.name}
                </h2>

                <p className="text-small text-text-muted leading-relaxed">
                  {tier.summary}
                </p>
              </div>

              {/* Middle: Features (Collapsed to 3 CheckList items + "See all" disclosure) */}
              <div className="lg:col-span-5 space-y-3">
                <CheckList items={visibleFeatures} />

                {hasMore && (
                  <button
                    type="button"
                    aria-expanded={isExpanded}
                    onClick={() => toggleTierExpanded(tier.id)}
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-primary hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-xs"
                  >
                    <span>
                      {isExpanded
                        ? "Show fewer"
                        : `See all (${tier.features.length})`}
                    </span>
                    <ChevronDown
                      strokeWidth={1.75}
                      aria-hidden="true"
                      className={cn(
                        "h-3.5 w-3.5 transition-transform duration-200",
                        isExpanded && "rotate-180"
                      )}
                    />
                  </button>
                )}
              </div>

              {/* Right: Price in font-mono right-aligned + CTA at the end */}
              <div className="lg:col-span-3 flex flex-col sm:flex-row lg:flex-col sm:items-center lg:items-end justify-between gap-4 lg:text-right">
                <div>
                  <p className="font-mono text-2xl md:text-3xl font-semibold text-text tabular-nums">
                    {tier.price}
                  </p>
                  <p className="mt-0.5 text-xs text-text-muted">{tier.unit}</p>
                </div>

                <Button
                  href={getTierContactHref(tier.id)}
                  variant={tier.highlighted ? "primary" : "secondary"}
                  size="sm"
                  withArrow
                >
                  Choose {tier.name}
                </Button>
              </div>
            </div>
          );
        })}
      </div>

      {/* 3. Custom Quote Form (Two columns aligned top and bottom) */}
      <div
        id="custom-quote"
        className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-stretch border-t border-border pt-14"
      >
        {/* Left: Explains custom scope, aligned top and bottom */}
        <div className="lg:col-span-5 flex flex-col justify-between gap-8">
          <div className="space-y-4">
            <Eyebrow>Custom Scope</Eyebrow>
            <h2 className="text-h2">Request a custom quote</h2>
            <p className="text-body text-text-muted leading-relaxed">
              Need a combined Website + WhatsApp Automation bundle or a
              multi-module CRM? Share your requirements and a co-founder will
              reply within one business day.
            </p>
          </div>

          <div className="border-t border-border pt-4 space-y-1.5">
            <p className="text-xs font-medium text-text">
              Written scope before work starts
            </p>
            <p className="text-xs text-text-muted leading-relaxed">
              {PRICING_HEADER.disclaimer}
            </p>
          </div>
        </div>

        {/* Right: Form container sharing top and bottom edges */}
        <div className="lg:col-span-7 flex flex-col justify-between rounded-card border border-border bg-surface p-6 sm:p-8">
          {quoteSent ? (
            <div className="rounded-card border border-border bg-surface-2/40 p-6 space-y-2">
              <div className="flex items-center gap-2 font-heading text-lg font-semibold text-text">
                <CheckCircle2
                  strokeWidth={1.5}
                  className="h-5 w-5 text-success"
                />
                <span>Custom quote request received</span>
              </div>
              <p className="text-small text-text-muted">
                Thank you, <span className="font-medium text-text">{name}</span>
                .{" "}
                {confirmationEmailSent ? (
                  <>
                    We have notified the EliavaTech team and sent a confirmation
                    email to{" "}
                    <span className="font-medium text-text">
                      {submittedEmail}
                    </span>
                    .
                  </>
                ) : (
                  <>
                    We have notified the EliavaTech team. We could not send an
                    automatic confirmation email, but we will reply to{" "}
                    <span className="font-medium text-text">
                      {submittedEmail}
                    </span>
                    .
                  </>
                )}{" "}
                A co-founder will review your scope and reply within one
                business day.
              </p>
            </div>
          ) : (
            <form
              onSubmit={handleQuoteSubmit}
              className="grid grid-cols-1 sm:grid-cols-2 gap-4"
            >
              <Input
                label="Your Name"
                required
                placeholder="Full name"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
              <Input
                label="Business Email"
                type="email"
                required
                placeholder="name@company.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
              <Select
                label="Package / Service"
                value={service}
                onChange={(e) => setService(e.target.value)}
                options={[...PRICING_SERVICE_OPTIONS]}
              />
              <Select
                label="Estimated Budget Range"
                value={budgetRange}
                onChange={(e) => setBudgetRange(e.target.value)}
                options={[...PRICING_BUDGET_OPTIONS]}
              />
              <div className="sm:col-span-2">
                <Textarea
                  label="Project Scope & Goals"
                  rows={3}
                  required
                  placeholder="Describe your business and what you want to launch or automate"
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                />
              </div>
              <div className="sm:col-span-2">
                <TurnstileWidget
                  id={PRICING_TURNSTILE_ID}
                  onToken={setTurnstileToken}
                />
              </div>
              {submitError && (
                <p role="alert" className="sm:col-span-2 text-xs text-danger">
                  {submitError}
                </p>
              )}
              <div className="sm:col-span-2 flex justify-end">
                <Button
                  type="submit"
                  variant="primary"
                  size="md"
                  isLoading={isSubmitting}
                  withArrow
                >
                  Request a Custom Quote
                </Button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}

export default PricingPageClient;
