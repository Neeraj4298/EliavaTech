import type { Metadata } from "next";
import { Mail, Phone, MapPin, Clock, ArrowUpRight } from "lucide-react";
import { Section } from "@/components/layout/Section";
import { Card } from "@/components/ui/Card";
import { SplitHeading } from "@/components/motion/SplitHeading";
import { ContactForm } from "@/components/forms/ContactForm";
import { BookingEmbed } from "@/components/forms/BookingEmbed";
import { SocialPlatformIcon } from "@/components/layout/Footer";
import { WhatsAppButton } from "@/components/overlays/WhatsAppButton";
import { buildBreadcrumbSchema, buildPageMetadata } from "@/lib/seo";
import { JsonLd } from "@/components/seo/JsonLd";
import { BUSINESS, getSocialLinks } from "@/content/site";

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
            <p className="font-mono text-xs font-medium text-text-muted">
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
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-7 space-y-8">
            <ContactForm />
            <BookingEmbed />
          </div>

          <div className="lg:col-span-5 space-y-6 lg:sticky lg:top-24">
            <Card variant="elevated" padding="lg" className="space-y-6">
              <div className="space-y-2 border-b border-border pb-4">
                <div className="flex items-center gap-2 text-success font-mono text-xs">
                  <Clock strokeWidth={1.5} className="h-4 w-4" />
                  <span>Response Time: Within 1 Business Day</span>
                </div>
                <h2 className="text-h3">Direct Contact Channels</h2>
                <p className="text-small text-text-muted">
                  Speak directly with the founding engineering and design team.
                </p>
              </div>

              <div className="space-y-3">
                <div className="flex items-start gap-3.5 rounded-input border border-border bg-surface p-4">
                  <Mail strokeWidth={1.5} className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                  <div>
                    <p className="font-mono text-xs text-text-muted">
                      Business Email
                    </p>
                    <a
                      href={`mailto:${BUSINESS.email}`}
                      className="font-heading text-base font-semibold text-text hover:text-primary"
                    >
                      {BUSINESS.email}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3.5 rounded-input border border-border bg-surface p-4">
                  <Phone strokeWidth={1.5} className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                  <div>
                    <p className="font-mono text-xs text-text-muted">
                      Phone &amp; WhatsApp
                    </p>
                    <a
                      href={`tel:${BUSINESS.phoneE164}`}
                      className="font-heading text-base font-semibold text-text hover:text-primary"
                    >
                      {BUSINESS.phoneDisplay}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3.5 rounded-input border border-border bg-surface p-4">
                  <MapPin strokeWidth={1.5} className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                  <div>
                    <p className="font-mono text-xs text-text-muted">
                      {BUSINESS.serviceAreaTitle}
                    </p>
                    <p className="font-heading text-base font-semibold text-text">
                      {BUSINESS.serviceAreaLine}
                    </p>
                    <p className="text-xs text-text-muted mt-0.5">
                      {BUSINESS.serviceAreaNote}
                    </p>
                  </div>
                </div>
              </div>

              <div className="pt-2 border-t border-border space-y-3">
                <p className="text-xs text-text-muted">
                  Prefer instant messaging? Start a prefilled WhatsApp chat:
                </p>
                <WhatsAppButton
                  variant="inline"
                  label="Chat on WhatsApp Now"
                  className="w-full"
                />
              </div>
            </Card>

            {socialLinks.length > 0 && (
              <Card variant="default" padding="md" className="space-y-3">
                <p className="font-mono text-xs text-text-muted font-normal">
                  Connect on Social
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {socialLinks.map((social) => (
                    <a
                      key={social.name}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex items-center justify-between gap-2 rounded-input border border-border bg-surface-2 px-3.5 py-3 text-small font-medium text-text transition-colors hover:border-primary/50 hover:bg-primary/10 hover:text-primary"
                    >
                      <span className="flex items-center gap-2.5 min-w-0">
                        <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-input border border-border bg-surface text-primary group-hover:border-primary/40">
                          <SocialPlatformIcon
                            platform={social.id}
                            className="h-4 w-4"
                          />
                        </span>
                        <span className="truncate">
                          <span className="block font-heading text-small font-semibold leading-tight">
                            {social.name}
                          </span>
                          <span className="block font-mono text-[11px] text-text-muted truncate">
                            {social.handle}
                          </span>
                        </span>
                      </span>
                      <ArrowUpRight
                        strokeWidth={1.5}
                        className="h-4 w-4 shrink-0 text-text-muted transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-primary"
                      />
                    </a>
                  ))}
                </div>
              </Card>
            )}
          </div>
        </div>
      </Section>
    </div>
  );
}

