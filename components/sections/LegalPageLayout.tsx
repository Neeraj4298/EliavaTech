"use client";

import * as React from "react";
import { LEGAL_LAST_UPDATED, type LegalSection } from "@/content/legal";
import { BUSINESS } from "@/content/site";
import {
  resetCookieConsent,
  setCookieConsent,
  useCookieConsent,
} from "@/lib/analytics";
import { PageHero } from "@/components/layout/PageHero";
import { Section } from "@/components/layout/Section";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Button } from "@/components/ui/Button";
import { CheckList } from "@/components/ui/CheckList";
import { cn } from "@/lib/utils";

export interface LegalPageLayoutProps {
  eyebrow: string;
  title: string;
  subtitle: string;
  lastUpdated?: string;
  sections: LegalSection[];
  showCookieControls?: boolean;
}

export function LegalPageLayout({
  eyebrow,
  title,
  subtitle,
  lastUpdated = LEGAL_LAST_UPDATED,
  sections,
  showCookieControls = false,
}: LegalPageLayoutProps) {
  const consent = useCookieConsent();

  return (
    <div className="flex flex-col">
      <PageHero
        eyebrow={`${eyebrow} · Last updated ${lastUpdated}`}
        title={title}
        description={subtitle}
      />

      <Section className="bg-bg">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Sticky Section Index on Desktop */}
          <aside className="lg:col-span-4 lg:sticky lg:top-28 border-t border-border pt-5 space-y-3.5">
            <Eyebrow>Sections</Eyebrow>
            <nav aria-label="Document sections">
              <ul className="space-y-2 text-small">
                {sections.map((sec) => (
                  <li key={sec.id}>
                    <a
                      href={`#${sec.id}`}
                      className="block text-text-muted transition-colors hover:text-primary"
                    >
                      {sec.heading}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          </aside>
          {/* Single Readable Column */}
          <div className="lg:col-span-8 max-w-prose space-y-10">
            {/* Cookie Controls as a Simple Row */}
            {showCookieControls && (
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-y border-border py-5">
                <div className="space-y-1">
                  <div className="flex items-center gap-2 text-small font-medium text-text">
                    <span
                      aria-hidden="true"
                      className={cn(
                        "h-1.5 w-1.5 rounded-full shrink-0",
                        consent === "accepted"
                          ? "bg-success"
                          : consent === "declined"
                          ? "bg-primary"
                          : "bg-gold"
                      )}
                    />
                    <span>
                      Analytics:{" "}
                      {consent === "accepted"
                        ? "Accepted"
                        : consent === "declined"
                        ? "Essential only"
                        : "Not yet chosen"}
                    </span>
                  </div>
                  <p className="text-xs text-text-muted">
                    Update or withdraw your Google Analytics 4 preference at any
                    time.
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <Button
                    type="button"
                    variant="primary"
                    size="sm"
                    onClick={() => setCookieConsent("accepted")}
                  >
                    Accept Analytics
                  </Button>
                  <Button
                    type="button"
                    variant="secondary"
                    size="sm"
                    onClick={() => setCookieConsent("declined")}
                  >
                    Use Essential Only
                  </Button>
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    onClick={() => resetCookieConsent()}
                  >
                    Re-open Cookie Banner
                  </Button>
                </div>
              </div>
            )}

            <div className="divide-y divide-border">
              {sections.map((sec) => (
                <section
                  key={sec.id}
                  id={sec.id}
                  className="scroll-mt-28 py-7 first:pt-0 space-y-3.5"
                >
                  <h2 className="text-h3 text-text">{sec.heading}</h2>
                  {sec.paragraphs.map((p, idx) => (
                    <p
                      key={idx}
                      className="text-body text-text-muted leading-relaxed"
                    >
                      {p}
                    </p>
                  ))}
                  {sec.bullets && (
                    <div className="pt-1">
                      <CheckList items={sec.bullets} />
                    </div>
                  )}
                </section>
              ))}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4 border-t border-border pt-6">
              <div className="space-y-1">
                <h2 className="font-heading text-base font-semibold text-text">
                  Questions about privacy or data removal?
                </h2>
                <p className="text-xs text-text-muted">
                  Email us at {BUSINESS.email}.
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <Button href="/privacy" variant="ghost" size="sm">
                  Privacy
                </Button>
                <Button href="/terms" variant="ghost" size="sm">
                  Terms
                </Button>
                <Button href="/cookies" variant="ghost" size="sm">
                  Cookies
                </Button>
                <Button href="/contact" variant="primary" size="sm" withArrow>
                  Contact Us
                </Button>
              </div>
            </div>
          </div>
        </div>
      </Section>
    </div>
  );
}

export default LegalPageLayout;
