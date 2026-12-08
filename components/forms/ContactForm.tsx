"use client";

import * as React from "react";
import Link from "next/link";
import { useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { motion } from "framer-motion";
import { Check, CheckCircle2, AlertCircle, Calendar } from "lucide-react";
import {
  contactFormSchema,
  SERVICE_OPTIONS,
  BUDGET_OPTIONS,
  type ContactFormValues,
} from "@/lib/contact-schema";
import { Input } from "@/components/ui/Input";
import { Textarea } from "@/components/ui/Textarea";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { WhatsAppButton } from "@/components/overlays/WhatsAppButton";
import { trackFormSubmission } from "@/lib/analytics";
import { usePrefersReducedMotion } from "@/lib/motion";
import {
  TURNSTILE_SITE_KEY,
  TurnstileWidget,
  resetTurnstileWidget,
} from "./TurnstileWidget";
import { cn } from "@/lib/utils";

const TURNSTILE_ID = "contact-turnstile";

const BRIEF_STEPS = [
  { step: 1, title: "What do you need?" },
  { step: 2, title: "Tell us about it" },
  { step: 3, title: "How do we reach you?" },
] as const;

function splitServiceOptionLabel(rawLabel: string): {
  title: string;
  pricePrefix?: string;
  priceMono?: string;
} {
  const match = rawLabel.match(/^(.*?)\s*\((from\s+)?(₹[^)]+)\)$/i);
  if (!match) {
    return { title: rawLabel };
  }
  return {
    title: match[1].trim(),
    pricePrefix: match[2] ? match[2].trim() : undefined,
    priceMono: match[3].trim(),
  };
}

function renderLabelWithMonoPrice(label: string) {
  const parts = label.split(/(₹[\d,]+(?:\/mo|\+)?)/g);
  return parts.map((part, idx) =>
    part.startsWith("₹") ? (
      <span key={idx} className="font-mono">
        {part}
      </span>
    ) : (
      <React.Fragment key={idx}>{part}</React.Fragment>
    )
  );
}

export interface ContactFormProps {
  className?: string;
  initialService?: string;
  onBookDiscoveryCall?: (prefill: {
    name: string;
    email: string;
    service: string;
  }) => void;
}

export function ContactForm({
  className,
  initialService,
  onBookDiscoveryCall,
}: ContactFormProps) {
  const reduced = usePrefersReducedMotion();
  const [step, setStep] = React.useState<1 | 2 | 3>(1);
  const [serverError, setServerError] = React.useState<string | null>(null);
  const [submittedData, setSubmittedData] = React.useState<{
    name: string;
    email: string;
    service: string;
    leadId?: string | null;
    confirmationEmailSent: boolean;
  } | null>(null);

  const stepHeadingRef = React.useRef<HTMLHeadingElement | null>(null);
  const didMountRef = React.useRef(false);

  const validInitialService = React.useMemo(() => {
    if (!initialService) return "";
    return SERVICE_OPTIONS.some((o) => o.value === initialService)
      ? initialService
      : "";
  }, [initialService]);

  const {
    register,
    control,
    handleSubmit,
    setValue,
    trigger,
    setFocus,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactFormSchema),
    shouldUnregister: false,
    defaultValues: {
      name: "",
      email: "",
      phone: "",
      company: "",
      service: validInitialService as ContactFormValues["service"],
      budgetRange: "" as ContactFormValues["budgetRange"],
      message: "",
      website: "",
      turnstileToken: "",
    },
  });

  React.useEffect(() => {
    if (validInitialService) {
      setValue("service", validInitialService as ContactFormValues["service"], {
        shouldValidate: false,
      });
    }
  }, [validInitialService, setValue]);

  React.useEffect(() => {
    if (!didMountRef.current) {
      didMountRef.current = true;
      return;
    }
    stepHeadingRef.current?.focus();
  }, [step]);

  const selectedService = useWatch({ control, name: "service" });
  const selectedBudget = useWatch({ control, name: "budgetRange" });

  const selectedServiceLabel = React.useMemo(() => {
    const found = SERVICE_OPTIONS.find((o) => o.value === selectedService);
    return found ? splitServiceOptionLabel(found.label).title : selectedService;
  }, [selectedService]);

  const selectedBudgetLabel = React.useMemo(() => {
    const found = BUDGET_OPTIONS.find((o) => o.value === selectedBudget);
    return found ? found.label : selectedBudget;
  }, [selectedBudget]);

  // Turnstile tokens are single use: refresh the widget after any failed attempt.
  const resetTurnstile = () => {
    if (!TURNSTILE_SITE_KEY) return;
    setValue("turnstileToken", "");
    resetTurnstileWidget(TURNSTILE_ID);
  };

  const handleContinueFromStep1 = async () => {
    const valid = await trigger(["service", "budgetRange"]);
    if (!valid) {
      if (!selectedService) {
        setFocus("service");
      } else {
        setFocus("budgetRange");
      }
      return;
    }
    setStep(2);
  };

  const handleContinueFromStep2 = async () => {
    const valid = await trigger(["message"]);
    if (!valid) {
      setFocus("message");
      return;
    }
    setStep(3);
  };

  const onSubmit = async (values: ContactFormValues) => {
    setServerError(null);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...values, source: "contact" }),
      });

      const payload = (await res.json().catch(() => null)) as {
        ok?: boolean;
        error?: string;
        leadId?: string | null;
        userEmailSent?: boolean;
        fieldErrors?: Record<string, string[] | undefined>;
      } | null;

      if (!res.ok || !payload?.ok) {
        if (payload?.fieldErrors) {
          for (const [key, messages] of Object.entries(payload.fieldErrors)) {
            const firstMsg = messages?.[0];
            if (firstMsg) {
              setError(key as keyof ContactFormValues, {
                type: "server",
                message: firstMsg,
              });
            }
          }
          if (payload.fieldErrors.service || payload.fieldErrors.budgetRange) {
            setStep(1);
          } else if (payload.fieldErrors.message) {
            setStep(2);
          }
        }

        setServerError(
          payload?.error ||
            "Could not submit your request right now. Please try again or reach us directly on WhatsApp."
        );
        resetTurnstile();
        return;
      }

      trackFormSubmission("contact_form", values.service);
      setSubmittedData({
        name: values.name,
        email: values.email,
        service: values.service,
        leadId: payload.leadId,
        confirmationEmailSent: payload.userEmailSent === true,
      });
    } catch {
      setServerError(
        "Network error while sending your message. Please check your connection or message us on WhatsApp."
      );
      resetTurnstile();
    }
  };

  if (submittedData) {
    return (
      <Card
        variant="default"
        padding="lg"
        className={cn("border-success/50 space-y-5", className)}
      >
        <div className="flex items-center gap-3">
          <span className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-success/15 text-success">
            <CheckCircle2 strokeWidth={1.5} className="h-6 w-6" />
          </span>
          <div>
            <p className="text-xs font-medium uppercase tracking-wide text-success">
              Enquiry Received
            </p>
            <h2 className="font-heading text-2xl font-semibold text-text mt-0.5">
              Thank you, {submittedData.name}.
            </h2>
          </div>
        </div>

        <p className="text-body text-text-muted">
          {submittedData.confirmationEmailSent ? (
            <>
              We have received your project details and sent a confirmation to{" "}
              <strong className="text-text">{submittedData.email}</strong>. A co-founder will reply within one business day.
            </>
          ) : (
            <>
              We have received your project details. We could not send an automatic confirmation email, but your request reached our team and a co-founder will reply to{" "}
              <strong className="text-text">{submittedData.email}</strong> within one business day.
            </>
          )}
        </p>

        <div className="pt-4 border-t border-border/60 flex flex-col sm:flex-row sm:items-center gap-3">
          <Button
            type="button"
            variant="primary"
            size="md"
            leftIcon={<Calendar strokeWidth={1.5} className="h-4 w-4" />}
            className="w-full sm:w-auto whitespace-nowrap"
            onClick={() =>
              onBookDiscoveryCall?.({
                name: submittedData.name,
                email: submittedData.email,
                service: submittedData.service,
              })
            }
          >
            Book a discovery call now
          </Button>
          <WhatsAppButton
            variant="inline"
            label="Message us on WhatsApp"
            className="w-full sm:w-auto"
          />
        </div>
      </Card>
    );
  }

  const currentStepMeta = BRIEF_STEPS[step - 1];

  return (
    <Card variant="default" padding="lg" className={cn("space-y-6", className)}>
      <div className="space-y-3 border-b border-border pb-4">
        <div className="flex items-center justify-between gap-2">
          <p
            aria-live="polite"
            className="text-xs font-medium text-text-muted tabular-nums"
          >
            Step {step} of 3
          </p>
          <p className="text-xs font-medium text-text">
            {currentStepMeta.title}
          </p>
        </div>
        <div aria-hidden="true" className="grid grid-cols-3 gap-1.5">
          {BRIEF_STEPS.map((s) => (
            <span
              key={s.step}
              className={cn(
                "h-1 rounded-full transition-colors duration-150",
                step >= s.step ? "bg-primary" : "bg-border"
              )}
            />
          ))}
        </div>

        <div className="pt-1 space-y-1">
          <h2
            ref={stepHeadingRef}
            tabIndex={-1}
            className="font-heading text-2xl font-semibold text-text focus:outline-none"
          >
            {currentStepMeta.title}
          </h2>
          <p className="text-small text-text-muted">
            {step === 1
              ? "Choose the service and budget range that best fit your project."
              : step === 2
              ? "Tell us about the business problem you want to solve."
              : "Share your contact details so a co-founder can reply within one business day."}
          </p>
        </div>
      </div>

      {serverError && (
        <div
          role="alert"
          className="rounded-lg border border-danger/50 bg-danger/10 p-4 space-y-3"
        >
          <div className="flex items-start gap-2.5 text-small text-danger font-medium">
            <AlertCircle strokeWidth={1.5} className="h-5 w-5 shrink-0 mt-0.5" />
            <span>{serverError}</span>
          </div>
          <div className="flex flex-wrap items-center gap-3 pl-7">
            <WhatsAppButton variant="inline" label="Message us on WhatsApp" />
          </div>
        </div>
      )}

      <form
        onSubmit={handleSubmit(onSubmit)}
        onKeyDown={(e) => {
          if (
            e.key === "Enter" &&
            (e.target as HTMLElement)?.tagName !== "TEXTAREA" &&
            step < 3
          ) {
            e.preventDefault();
            if (step === 1) {
              void handleContinueFromStep1();
            } else if (step === 2) {
              void handleContinueFromStep2();
            }
          }
        }}
        noValidate
        className="space-y-5"
      >
        {/* Honeypot field - hidden from humans */}
        <div className="sr-only" aria-hidden="true">
          <label htmlFor="contact-website-hp">Website</label>
          <input
            id="contact-website-hp"
            type="text"
            tabIndex={-1}
            autoComplete="off"
            {...register("website")}
          />
        </div>

        {/* STEP 1: What do you need? */}
        <motion.fieldset
          key="brief-step-1"
          initial={false}
          animate={{ opacity: step === 1 ? 1 : 0 }}
          transition={{ duration: reduced ? 0 : 0.15 }}
          className={cn("space-y-6 border-0 p-0 m-0", step !== 1 && "hidden")}
        >
          <legend className="sr-only">What do you need?</legend>

          <div className="space-y-2.5">
            <span className="block text-small font-medium text-text">
              Service interested in
              <span className="ml-1 text-danger" aria-hidden="true">
                *
              </span>
            </span>

            <div className="border-t border-border divide-y divide-border">
              {SERVICE_OPTIONS.map((opt) => {
                const parsed = splitServiceOptionLabel(opt.label);
                const isSelected = selectedService === opt.value;
                return (
                  <label
                    key={opt.value}
                    className={cn(
                      "relative flex min-h-12 items-center justify-between gap-4 border px-3.5 py-3 cursor-pointer select-none transition-colors duration-150",
                      "has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-primary has-[:focus-visible]:ring-offset-0",
                      isSelected
                        ? "border-primary/40 bg-surface-2/40 text-text"
                        : "border-transparent bg-transparent text-text hover:bg-surface-2/30"
                    )}
                  >
                    <input
                      type="radio"
                      value={opt.value}
                      className="sr-only"
                      {...register("service")}
                    />
                    <span className="text-small font-medium text-text">
                      {parsed.title}
                    </span>
                    <span className="inline-flex items-center gap-2.5 shrink-0">
                      {parsed.priceMono && (
                        <span className="text-xs text-text-muted">
                          {parsed.pricePrefix ? `${parsed.pricePrefix} ` : ""}
                          <span className="font-mono tabular-nums">
                            {parsed.priceMono}
                          </span>
                        </span>
                      )}
                      {isSelected && (
                        <Check
                          strokeWidth={1.75}
                          aria-hidden="true"
                          className="h-4 w-4 text-primary shrink-0"
                        />
                      )}
                    </span>
                  </label>
                );
              })}
            </div>

            {errors.service?.message && (
              <p role="alert" className="text-xs text-danger">
                {errors.service.message}
              </p>
            )}
          </div>

          <div className="space-y-2.5">
            <span className="block text-small font-medium text-text">
              Estimated budget range
              <span className="ml-1 text-danger" aria-hidden="true">
                *
              </span>
            </span>

            <div className="border-t border-border divide-y divide-border">
              {BUDGET_OPTIONS.map((opt) => {
                const isSelected = selectedBudget === opt.value;
                return (
                  <label
                    key={opt.value}
                    className={cn(
                      "relative flex min-h-11 items-center justify-between gap-3 border px-3.5 py-2.5 text-small font-medium cursor-pointer select-none transition-colors duration-150",
                      "has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-primary has-[:focus-visible]:ring-offset-0",
                      isSelected
                        ? "border-primary/40 bg-surface-2/40 text-text"
                        : "border-transparent bg-transparent text-text hover:bg-surface-2/30"
                    )}
                  >
                    <input
                      type="radio"
                      value={opt.value}
                      className="sr-only"
                      {...register("budgetRange")}
                    />
                    <span>{renderLabelWithMonoPrice(opt.label)}</span>
                    {isSelected && (
                      <Check
                        strokeWidth={1.75}
                        aria-hidden="true"
                        className="h-4 w-4 text-primary shrink-0"
                      />
                    )}
                  </label>
                );
              })}
            </div>

            {errors.budgetRange?.message && (
              <p role="alert" className="text-xs text-danger">
                {errors.budgetRange.message}
              </p>
            )}
          </div>

          <div className="flex justify-end pt-1">
            <Button
              type="button"
              variant="primary"
              size="md"
              disabled={!selectedService || !selectedBudget}
              withArrow
              className="w-full sm:w-auto whitespace-nowrap"
              onClick={() => void handleContinueFromStep1()}
            >
              Continue
            </Button>
          </div>
        </motion.fieldset>

        {/* STEP 2: Tell us about it */}
        <motion.fieldset
          key="brief-step-2"
          initial={false}
          animate={{ opacity: step === 2 ? 1 : 0 }}
          transition={{ duration: reduced ? 0 : 0.15 }}
          className={cn("space-y-5 border-0 p-0 m-0", step !== 2 && "hidden")}
        >
          <legend className="sr-only">Tell us about it</legend>

          <Textarea
            label="How can we help your business?"
            required
            rows={6}
            maxLength={2000}
            showCount
            placeholder="Briefly describe what you want to build or fix"
            error={errors.message?.message}
            helperText="Your current bottleneck, timeline, or any reference links."
            {...register("message")}
          />

          <div className="flex flex-col-reverse sm:flex-row sm:items-center justify-between gap-3">
            <Button
              type="button"
              variant="ghost"
              size="md"
              className="w-full sm:w-auto"
              onClick={() => setStep(1)}
            >
              Back
            </Button>
            <Button
              type="button"
              variant="primary"
              size="md"
              withArrow
              className="w-full sm:w-auto whitespace-nowrap"
              onClick={() => void handleContinueFromStep2()}
            >
              Continue
            </Button>
          </div>
        </motion.fieldset>

        {/* STEP 3: How do we reach you? */}
        <motion.fieldset
          key="brief-step-3"
          initial={false}
          animate={{ opacity: step === 3 ? 1 : 0 }}
          transition={{ duration: reduced ? 0 : 0.15 }}
          className={cn("space-y-5 border-0 p-0 m-0", step !== 3 && "hidden")}
        >
          <legend className="sr-only">How do we reach you?</legend>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Input
              label="Your Name"
              placeholder="Full name"
              required
              error={errors.name?.message}
              {...register("name")}
            />
            <Input
              label="Business Email"
              type="email"
              placeholder="name@company.com"
              required
              error={errors.email?.message}
              {...register("email")}
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Input
              label="Phone / WhatsApp (Optional)"
              type="tel"
              placeholder="+91"
              error={errors.phone?.message}
              {...register("phone")}
            />
            <Input
              label="Company (Optional)"
              placeholder="Business name"
              error={errors.company?.message}
              {...register("company")}
            />
          </div>

          <div className="flex items-center justify-between gap-3 border-t border-border/60 pt-4 text-small">
            <p className="text-text-muted truncate">
              <span className="font-medium text-text">
                {selectedServiceLabel}
              </span>
              {" · "}
              <span>
                {selectedBudgetLabel
                  ? renderLabelWithMonoPrice(selectedBudgetLabel)
                  : ""}
              </span>
            </p>
            <button
              type="button"
              onClick={() => setStep(1)}
              className="shrink-0 text-xs font-medium text-primary hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-xs"
            >
              Edit
            </button>
          </div>

          <TurnstileWidget
            id={TURNSTILE_ID}
            onToken={(token) =>
              setValue("turnstileToken", token, { shouldValidate: true })
            }
          />

          <p className="text-xs text-text-muted">
            We use your details only to reply to your enquiry. See our{" "}
            <Link
              href="/privacy"
              className="underline underline-offset-2 hover:text-text"
            >
              Privacy Policy
            </Link>
            .
          </p>

          <div className="flex flex-col-reverse sm:flex-row sm:items-center justify-between gap-3">
            <Button
              type="button"
              variant="ghost"
              size="md"
              className="w-full sm:w-auto"
              onClick={() => setStep(2)}
            >
              Back
            </Button>
            <Button
              type="submit"
              variant="primary"
              size="lg"
              isLoading={isSubmitting}
              withArrow
              className="w-full sm:w-auto shrink-0 whitespace-nowrap"
            >
              Send request
            </Button>
          </div>
        </motion.fieldset>
      </form>
    </Card>
  );
}

export default ContactForm;
