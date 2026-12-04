import * as React from "react";
import type { Metadata } from "next";
import { Mail, Phone, MapPin } from "lucide-react";
import { Section } from "@/components/layout/Section";
import { SplitHeading } from "@/components/motion/SplitHeading";
import { ContactWorkspace } from "@/components/forms/ContactWorkspace";
import { SocialPlatformIcon } from "@/components/layout/Footer";
import { WhatsAppButton } from "@/components/overlays/WhatsAppButton";
import { buildBreadcrumbSchema, buildPageMetadata } from "@/lib/seo";
import { JsonLd } from "@/components/seo/JsonLd";
import { BUSINESS, getSocialLinks } from "@/content/site";

const WHAT_HAPPENS_NEXT = [
  "We reply within one business day.",
  "A 30-minute call to understand the problem.",
  "A clear scope, timeline and price.",
] as const;

export const metadata: Metadata = buildPageMetadata({
  title: "Contact & Consultation Booking",
  description:
    "Book a free consultation call or send us your project brief. We reply within one business day.",
  path: "/contact",
  ogTag: "We reply within one business day",
});

export default function ContactPage() {
  const socialLinks = getSocialLinks();
  const breadcrumb = buildBreadcrumbSchema([
    { name: "Home", path: "/" },
    { name: "Contact", path: "/contact" },
  ]);

  return (
    <div className="flex flex-col">
      <JsonLd data={breadcrumb} />
      <Section className="border-b border-border/60">
        <div className="max-w-3xl space-y-5">
          <div className="inline-flex items-center gap-2.5">
            <span aria-hidden="true" className="h-px w-5 bg-primary/70 shrink-0" />
            <p className="text-xs font-medium uppercase tracking-wide text-text-muted">
              We reply within one business day
            </p>
          </div>
          <SplitHeading
            text="Tell us about the business problem you want to solve"
            as="h1"
            className="text-h1 block"
          />
          <p className="text-body text-text-muted">
            Send a project brief using the form below, book a 30-minute video call directly on our calendar, or message us on WhatsApp.
          </p>
        </div>
      </Section>

      <Section>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          <div className="lg:col-span-7">
            <React.Suspense
              fallback={
                <div className="h-[520px] w-full rounded-card border border-border bg-surface p-6" />
              }
            >
              <ContactWorkspace />
            </React.Suspense>
          </div>

          <div className="lg:col-span-5 lg:sticky lg:top-24 self-start space-y-0">
            <div className="space-y-1.5 pb-4">
              <h3 className="font-heading text-lg font-semibold text-text">
                Direct Contact Channels
              </h3>
              <p className="text-small text-text-muted">
                Speak directly with the founding engineering and design team.
              </p>
            </div>

            <div>
              <div className="flex items-start gap-3.5 border-t border-border/60 py-4">
                <Mail strokeWidth={1.5} className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                <div className="space-y-0.5">
                  <p className="text-xs text-text-muted">
                    Business Email
                  </p>
                  <a
                    href={`mailto:${BUSINESS.email}`}
                    className="block text-base font-medium text-text hover:text-primary transition-colors"
                  >
                    {BUSINESS.email}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3.5 border-t border-border/60 py-4">
                <Phone strokeWidth={1.5} className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                <div className="space-y-0.5">
                  <p className="text-xs text-text-muted">
                    Phone &amp; WhatsApp
                  </p>
                  <a
                    href={`tel:${BUSINESS.phoneE164}`}
                    className="block font-mono text-base font-medium text-text hover:text-primary transition-colors"
                  >
                    {BUSINESS.phoneDisplay}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3.5 border-t border-border/60 py-4">
                <MapPin strokeWidth={1.5} className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                <div className="space-y-0.5">
                  <p className="text-xs text-text-muted">
                    {BUSINESS.serviceAreaTitle}
                  </p>
                  <p className="text-base font-medium text-text">
                    {BUSINESS.serviceAreaLine}
                  </p>
                  <p className="text-xs text-text-muted pt-0.5">
                    {BUSINESS.serviceAreaNote}
                  </p>
                </div>
              </div>
            </div>

            <div className="border-t border-border/60 py-4 space-y-2.5">
              <p className="text-xs font-medium uppercase tracking-wide text-text-muted">
                What happens next
              </p>
              <ol className="space-y-2">
                {WHAT_HAPPENS_NEXT.map((item, idx) => (
                  <li
                    key={item}
                    className="flex items-baseline gap-2.5 text-small text-text"
                  >
                    <span className="font-semibold text-primary shrink-0 tabular-nums">
                      {idx + 1}.
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ol>
            </div>

            <div className="pt-4 border-t border-border/60 space-y-3">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <WhatsAppButton
                  variant="inline"
                  label="Chat on WhatsApp"
                  className="w-full"
                />
                <a
                  href={`tel:${BUSINESS.phoneE164}`}
                  className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-lg border border-border bg-surface px-4 text-small font-medium text-text transition-colors duration-150 hover:border-text-muted/50 hover:bg-surface-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                >
                  <Phone strokeWidth={1.5} className="h-4 w-4 shrink-0" />
                  <span>Call now</span>
                </a>
              </div>
            </div>

            {socialLinks.length > 0 && (
              <div className="pt-4 mt-4 border-t border-border/60 flex items-center gap-6">
                {socialLinks.map((social) => (
                  <a
                    key={social.name}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-small font-medium text-text-muted transition-colors hover:text-text"
                  >
                    <SocialPlatformIcon
                      platform={social.id}
                      className="h-4 w-4 text-text-muted"
                    />
                    <span>{social.name}</span>
                  </a>
                ))}
              </div>
            )}
          </div>
        </div>
      </Section>
    </div>
  );
}

