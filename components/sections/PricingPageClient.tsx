"use client";

import * as React from "react";
import { Check, CheckCircle2 } from "lucide-react";
import { PRICING_HEADER, PRICING_TIERS } from "@/content/pricing";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Input } from "@/components/ui/Input";
import { Select } from "@/components/ui/Select";
import { Textarea } from "@/components/ui/Textarea";
import { trackFormSubmission } from "@/lib/analytics";
import {
  PRICING_BUDGET_OPTIONS,
  PRICING_SERVICE_OPTIONS,
} from "@/lib/contact-schema";
import {
  TurnstileWidget,
  resetTurnstileWidget,
} from "@/components/forms/TurnstileWidget";

const PRICING_TURNSTILE_ID = "pricing-turnstile";
import { cn } from "@/lib/utils";

const TIER_SERVICE_MAP: Record<string, string> = {
  "website-starter": "web-development",
  "website-business": "web-development",
  "website-ecommerce": "ecommerce",
  "automation-whatsapp": "whatsapp-ai-automation",
  "automation-ai-assistant": "whatsapp-ai-automation",
  "software-crm-dashboard": "custom-software",
  "care-essential": "cloud-support",
  "care-growth": "cloud-support",
  "care-pro": "cloud-support",
};

function getTierContactHref(tierId: string): string {
  const mapped = TIER_SERVICE_MAP[tierId];
  return mapped ? `/contact?service=${encodeURIComponent(mapped)}` : "/contact";
}

export function PricingPageClient() {
  const [billingMode, setBillingMode] = React.useState<"one-time" | "monthly">("one-time");
  const [quoteSent, setQuoteSent] = React.useState(false);
  const [name, setName] = React.useState("");
  const [email, setEmail] = React.useState("");
  const [service, setService] = React.useState("bundle");
  const [budgetRange, setBudgetRange] = React.useState("25k-50k");
  const [message, setMessage] = React.useState("");
  const [isSubmitting, setIsSubmitting] = React.useState(false);
  const [submitError, setSubmitError] = React.useState<string | null>(null);
  const [submittedEmail, setSubmittedEmail] = React.useState("");
  const [confirmationEmailSent, setConfirmationEmailSent] = React.useState(false);
  const [turnstileToken, setTurnstileToken] = React.useState("");

  const visibleTiers = PRICING_TIERS.filter((tier) => tier.billingMode === billingMode);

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

  return (
    <div className="space-y-14">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 rounded-card border border-border bg-surface p-4">
        <div className="space-y-1">
          <p className="font-mono text-xs font-medium text-primary">{PRICING_HEADER.badge}</p>
          <p className="text-xs text-text-muted">{PRICING_HEADER.disclaimer}</p>
        </div>

        <div
          role="tablist"
          aria-label="Billing view toggle"
          className="inline-flex items-center rounded-input border border-border bg-surface-2/80 p-1 self-start sm:self-center"
        >
          <button
            type="button"
            role="tab"
            aria-selected={billingMode === "one-time"}
            onClick={() => setBillingMode("one-time")}
            className={cn(
              "rounded-md px-3.5 py-1.5 text-xs font-medium transition-colors",
              billingMode === "one-time"
                ? "bg-surface text-text shadow-xs border border-border/80"
                : "text-text-muted hover:text-text border border-transparent"
            )}
          >
            One-time Setup
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={billingMode === "monthly"}
            onClick={() => setBillingMode("monthly")}
            className={cn(
              "rounded-md px-3.5 py-1.5 text-xs font-medium transition-colors",
              billingMode === "monthly"
                ? "bg-surface text-text shadow-xs border border-border/80"
                : "text-text-muted hover:text-text border border-transparent"
            )}
          >
            Monthly Care Plans
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7 lg:gap-8">
        {visibleTiers.map((tier) => (
          <Card
            key={tier.id}
            variant={tier.highlighted ? "elevated" : "default"}
            className={cn(
              "flex flex-col justify-between gap-6 hover:border-primary/50 hover:shadow-[var(--shadow-card-hover)] hover:-translate-y-0.5",
              tier.highlighted && "border-primary/60"
            )}
          >
            <div className="space-y-4">
              <div className="flex items-center justify-between gap-2">
                <Badge variant="default" size="sm">{tier.category}</Badge>
                {tier.badge && <Badge variant="gold" size="sm">{tier.badge}</Badge>}
              </div>
              <div>
                <h2 className="font-heading text-lg md:text-2xl font-semibold text-text">{tier.name}</h2>
                <div className="mt-2 flex items-baseline gap-1.5">
                  <span className="font-mono text-2xl md:text-3xl font-semibold tabular-nums text-primary">{tier.price}</span>
                  <span className="font-mono text-xs text-text-muted">{tier.unit}</span>
                </div>
              </div>
              <p className="text-small text-text-muted">{tier.summary}</p>
              <ul className="space-y-2 pt-2 border-t border-border/60">
                {tier.features.map((feat) => (
                  <li key={feat} className="flex items-start gap-2 text-xs text-text">
                    <Check strokeWidth={1.5} className="h-4 w-4 text-success shrink-0 mt-0.5" />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="pt-2">
              <Button
                href={getTierContactHref(tier.id)}
                variant={tier.highlighted ? "primary" : "secondary"}
                size="md"
                fullWidth
                withArrow
              >
                Choose {tier.name}
              </Button>
            </div>
          </Card>
        ))}
      </div>

      <Card variant="default" padding="lg" id="custom-quote" className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-5 space-y-3">
          <p className="font-mono text-xs font-medium text-primary">Custom Scope</p>
          <h2 className="text-h3">Request a custom quote</h2>
          <p className="text-small text-text-muted leading-relaxed">
            Need a combined Website + WhatsApp Automation bundle or a multi-module CRM? Share your requirements and we will reply within one business day.
          </p>
          <p className="text-xs text-text-muted pt-2">{PRICING_HEADER.disclaimer}</p>
        </div>

        <div className="lg:col-span-7">
          {quoteSent ? (
            <div className="rounded-card border border-success/40 bg-success/10 p-6 space-y-2">
              <div className="flex items-center gap-2 font-heading text-lg font-semibold text-text">
                <CheckCircle2 strokeWidth={1.5} className="h-5 w-5 text-success" />
                <span>Custom quote request received</span>
              </div>
              <p className="text-small text-text-muted">
                Thank you, <span className="font-medium text-text">{name}</span>.{" "}
                {confirmationEmailSent ? (
                  <>
                    We have notified the EliavaTech team and sent a confirmation email to{" "}
                    <span className="font-medium text-text">{submittedEmail}</span>.
                  </>
                ) : (
                  <>
                    We have notified the EliavaTech team. We could not send an automatic confirmation email, but we will reply to{" "}
                    <span className="font-medium text-text">{submittedEmail}</span>.
                  </>
                )}{" "}
                A co-founder will review your scope and reply within one business day.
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
                <TurnstileWidget id={PRICING_TURNSTILE_ID} onToken={setTurnstileToken} />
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
      </Card>
    </div>
  );
}

export default PricingPageClient;
