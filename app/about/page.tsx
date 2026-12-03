import type { Metadata } from "next";
import { ABOUT_CONTENT } from "@/content/about";
import { getSocialLinks } from "@/content/site";
import { SocialPlatformIcon } from "@/components/layout/Footer";
import { Section } from "@/components/layout/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Badge } from "@/components/ui/Badge";
import { Card } from "@/components/ui/Card";
import { SplitHeading } from "@/components/motion/SplitHeading";
import { StaggerGroup, StaggerItem } from "@/components/motion/StaggerGroup";
import { ProcessTimelineSection } from "@/components/sections/home/ProcessTimelineSection";
import { CTABandSection } from "@/components/sections/home/CTABandSection";
import { buildBreadcrumbSchema, buildPageMetadata } from "@/lib/seo";
import { JsonLd } from "@/components/seo/JsonLd";

export const metadata: Metadata = buildPageMetadata({
  title: "About Us — Heritage, Mission & Founding Team",
  description:
    "Learn about EliavaTech's story, the meaning of Eliava, our four core values, and our three co-founders.",
  path: "/about",
  ogTag: "About EliavaTech · Building What's Next.",
});

export default function AboutPage() {
  const socialLinks = getSocialLinks();
  const breadcrumb = buildBreadcrumbSchema([
    { name: "Home", path: "/" },
    { name: "About", path: "/about" },
  ]);

  return (
    <div className="flex flex-col">
      <JsonLd data={breadcrumb} />
      <Section className="border-b border-border/60">
        <div className="max-w-3xl space-y-5">
          <div className="inline-flex items-center gap-2.5">
            <span aria-hidden="true" className="h-px w-5 bg-primary/70 shrink-0" />
            <p className="font-mono text-xs font-medium text-text-muted">{ABOUT_CONTENT.hero.eyebrow}</p>
          </div>
          <SplitHeading text={ABOUT_CONTENT.hero.title} as="h1" className="text-h1 block" />
          <p className="text-body text-text-muted">{ABOUT_CONTENT.hero.subtext}</p>
          {socialLinks.length > 0 && (
            <div className="flex flex-wrap items-center gap-2.5 pt-1">
              {socialLinks.map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-pill border border-border bg-surface px-4 py-2 text-xs font-medium text-text transition-colors hover:border-primary/50 hover:bg-primary/10 hover:text-primary"
                >
                  <SocialPlatformIcon
                    platform={social.id}
                    className="h-3.5 w-3.5 text-primary"
                  />
                  <span>Follow on {social.name}</span>
                </a>
              ))}
            </div>
          )}
        </div>
      </Section>

      <Section>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          <div className="lg:col-span-7 space-y-5">
            <p className="font-mono text-xs font-medium text-primary">Mission &amp; Direction</p>
            <h2 className="text-h2">{ABOUT_CONTENT.story.heading}</h2>
            <div className="space-y-5 text-body text-text-muted leading-relaxed">
              {ABOUT_CONTENT.story.paragraphs.map((para, idx) => (
                <p key={idx}>{para}</p>
              ))}
            </div>
          </div>

          <Card variant="elevated" padding="lg" className="lg:col-span-5 space-y-4 border-gold/40">
            <p className="font-mono text-xs font-medium text-gold">{ABOUT_CONTENT.nameMeaning.badge}</p>
            <h2 className="text-h3">{ABOUT_CONTENT.nameMeaning.heading}</h2>
            <p className="text-small text-text-muted leading-relaxed">{ABOUT_CONTENT.nameMeaning.body}</p>
            <p className="pt-3 border-t border-border/60 font-mono text-xs text-text-muted">
              Pronounced eh-lee-AH-vah · Building What&apos;s Next.
            </p>
          </Card>
        </div>
      </Section>

      <Section className="border-y border-border/60 bg-surface/40">
        <div className="space-y-12 md:space-y-14">
          <SectionHeading
            eyebrow="Core Principles"
            title="Four values that govern our work"
            description="How we write code, price projects, and partner with business owners."
          />
          <StaggerGroup className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-7">
            {ABOUT_CONTENT.values.map((val, idx) => (
              <StaggerItem key={val.title} className="h-full">
                <Card variant="default" className="h-full space-y-3.5 hover:border-primary/50 hover:shadow-[var(--shadow-card-hover)] hover:-translate-y-0.5">
                  <span className="font-mono text-xs text-primary">0{idx + 1}</span>
                  <h3 className="font-heading text-xl font-semibold text-text">{val.title}</h3>
                  <p className="text-small text-text-muted leading-relaxed">{val.description}</p>
                </Card>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>
      </Section>

      <Section>
        <div className="space-y-12 md:space-y-14">
          <SectionHeading
            eyebrow="Founding Team"
            title="Three co-founders across strategy, engineering, and design."
            description="Every project is scoped, designed, and engineered directly by our founding team."
          />
          <StaggerGroup className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {ABOUT_CONTENT.founders.map((founder, idx) => (
              <StaggerItem key={founder.id} className="h-full">
                <Card variant="default" className="group h-full space-y-4 hover:border-primary/50 hover:shadow-[var(--shadow-card-hover)] hover:-translate-y-0.5">
                  <div className="flex items-center justify-between">
                    <div
                      aria-label={`${founder.name} monogram`}
                      className="inline-flex h-11 w-11 items-center justify-center rounded-input border border-border bg-surface-2 font-mono text-small font-semibold text-primary transition-transform duration-200 group-hover:scale-105"
                    >
                      {founder.initials}
                    </div>
                    <Badge variant={founder.accent} size="sm">{founder.focus}</Badge>
                  </div>
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="font-heading text-xl font-semibold text-text group-hover:text-primary transition-colors">{founder.name}</h3>
                      <span className="font-mono text-xs text-text-muted tabular-nums">0{idx + 1}</span>
                    </div>
                    <p className="font-mono text-xs text-primary mt-0.5">{founder.role}</p>
                  </div>
                  <p className="text-small text-text-muted leading-relaxed">{founder.bio}</p>
                </Card>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>
      </Section>

      <ProcessTimelineSection />
      <CTABandSection />
    </div>
  );
}

