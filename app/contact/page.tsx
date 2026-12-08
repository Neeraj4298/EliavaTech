import * as React from "react";
import type { Metadata } from "next";
import { Phone } from "lucide-react";
import { PageHero } from "@/components/layout/PageHero";
import { Section } from "@/components/layout/Section";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { LedgerList } from "@/components/ui/LedgerList";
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

  const directChannelRows = [
    {
      id: "email",
      lead: "Business Email",
      title: BUSINESS.email,
      description: "Direct inbox monitored by our founding team.",
    },
    {
      id: "phone",
      lead: "Phone & WhatsApp",
      title: BUSINESS.phoneDisplay,
      description: "Call or message us during Indian business hours.",
    },
    {
      id: "location",
      lead: BUSINESS.serviceAreaTitle,
      title: BUSINESS.serviceAreaLine,
      description: BUSINESS.serviceAreaNote,
    },
  ];

  return (
    <div className="flex flex-col">
      <JsonLd data={breadcrumb} />

      <PageHero
        eyebrow="We reply within one business day"
        title="Tell us about the business problem you want to solve"
        description="Send a project brief, book a 30-minute video call on our calendar, or message us on WhatsApp."
      />

      <Section className="bg-bg">
        {/* Both columns share the same top edge */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
          <div className="lg:col-span-7">
            <React.Suspense
              fallback={
                <div className="h-[520px] w-full rounded-card border border-border bg-surface p-6" />
              }
            >
              <ContactWorkspace />
            </React.Suspense>
          </div>

          <div className="lg:col-span-5 lg:sticky lg:top-28 self-start space-y-8">
            {/* Direct Contact Channels as a LedgerList sharing the top edge */}
            <LedgerList items={directChannelRows} />

            {/* What happens next */}
            <div className="space-y-3">
              <Eyebrow>What Happens Next</Eyebrow>
              <ol className="border-t border-border divide-y divide-border">
                {WHAT_HAPPENS_NEXT.map((item, idx) => (
                  <li
                    key={item}
                    className="flex items-baseline gap-3 py-3 text-small text-text"
                  >
                    <span className="font-mono text-xs text-text-muted shrink-0 tabular-nums">
                      {String(idx + 1).padStart(2, "0")}
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ol>
            </div>

            {/* Direct actions */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <WhatsAppButton
                variant="inline"
                label="Chat on WhatsApp"
                className="w-full justify-center"
              />
              <a
                href={`tel:${BUSINESS.phoneE164}`}
                className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-lg border border-border bg-surface px-4 text-small font-medium text-text transition-colors duration-200 hover:border-primary/40 hover:bg-surface-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
              >
                <Phone
                  strokeWidth={1.5}
                  aria-hidden="true"
                  className="h-4 w-4 shrink-0 text-primary"
                />
                <span>Call now</span>
              </a>
            </div>

            {socialLinks.length > 0 && (
              <div className="border-t border-border pt-4 flex flex-wrap items-center gap-6">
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

