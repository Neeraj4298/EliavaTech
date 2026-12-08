import type { Metadata } from "next";
import Image from "next/image";
import { ABOUT_CONTENT } from "@/content/about";
import { getSocialLinks } from "@/content/site";
import { SocialPlatformIcon } from "@/components/layout/Footer";
import { PageHero } from "@/components/layout/PageHero";
import { Section } from "@/components/layout/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { LedgerList } from "@/components/ui/LedgerList";
import { ProcessTimelineSection } from "@/components/sections/home/ProcessTimelineSection";
import { CTABandSection } from "@/components/sections/home/CTABandSection";
import { buildBreadcrumbSchema, buildPageMetadata } from "@/lib/seo";
import { JsonLd } from "@/components/seo/JsonLd";
import { cn } from "@/lib/utils";

export const metadata: Metadata = buildPageMetadata({
  title: "About Us: Heritage, Mission & Founding Team",
  description:
    "Learn about EliavaTech's story, the meaning of Eliava, our four core values, and our three co-founders.",
  path: "/about",
  ogTag: "About EliavaTech",
});

export default function AboutPage() {
  const socialLinks = getSocialLinks();
  const breadcrumb = buildBreadcrumbSchema([
    { name: "Home", path: "/" },
    { name: "About", path: "/about" },
  ]);

  const valueLedgerRows = ABOUT_CONTENT.values.map((val, idx) => ({
    id: val.title,
    lead: String(idx + 1).padStart(2, "0"),
    title: val.title,
    description: val.description,
  }));

  return (
    <div className="flex flex-col">
      <JsonLd data={breadcrumb} />

      <PageHero
        eyebrow={ABOUT_CONTENT.hero.eyebrow}
        title={ABOUT_CONTENT.hero.title}
        description={ABOUT_CONTENT.hero.subtext}
        actions={
          socialLinks.length > 0 ? (
            <>
              {socialLinks.map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-10 items-center gap-2 rounded-lg border border-border bg-surface px-3.5 text-xs font-medium text-text transition-colors duration-200 hover:border-primary/40 hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                >
                  <SocialPlatformIcon
                    platform={social.id}
                    className="h-3.5 w-3.5 text-primary"
                  />
                  <span>Follow on {social.name}</span>
                </a>
              ))}
            </>
          ) : undefined
        }
      />

      {/* 1. Story (2-column: heading left, paragraphs right) */}
      <Section className="bg-bg">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-20 items-start">
          <div className="lg:col-span-5 space-y-3">
            <Eyebrow>Mission &amp; Direction</Eyebrow>
            <h2 className="text-h2">{ABOUT_CONTENT.story.heading}</h2>
          </div>

          <div className="lg:col-span-7 space-y-5 text-body text-text-muted leading-relaxed">
            {ABOUT_CONTENT.story.paragraphs.map((para, idx) => (
              <p key={idx}>{para}</p>
            ))}
          </div>
        </div>
      </Section>

      {/* 2. Name Meaning (Quiet pull-quote block, no gold border card) */}
      <Section className="border-y border-border/60 bg-surface/40">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-20 items-start">
          <div className="lg:col-span-5 space-y-3">
            <Eyebrow>{ABOUT_CONTENT.nameMeaning.badge}</Eyebrow>
            <h2 className="text-h2">{ABOUT_CONTENT.nameMeaning.heading}</h2>
            <p className="text-xs text-text-muted">Pronounced eh-lee-AH-vah</p>
          </div>

          <div className="lg:col-span-7">
            <blockquote className="border-l-2 border-border pl-6 font-heading text-lg md:text-xl font-medium text-text leading-relaxed">
              {ABOUT_CONTENT.nameMeaning.body}
            </blockquote>
          </div>
        </div>
      </Section>

      {/* 3. Values (4-row LedgerList) */}
      <Section className="bg-bg">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-stretch">
          <div className="lg:col-span-5">
            <SectionHeading
              eyebrow="Core Principles"
              title="Four values that govern our work"
              description="How we write code, price projects, and partner with business owners."
            />
          </div>

          <div className="lg:col-span-7 flex flex-col justify-between">
            <LedgerList items={valueLedgerRows} />
          </div>
        </div>
      </Section>

      {/* 4. Founders (3 aligned columns separated by hairlines) */}
      <Section className="border-t border-border/60 bg-surface/40">
        <div className="space-y-12 md:space-y-14">
          <SectionHeading
            eyebrow="Founding Team"
            title="Three co-founders across strategy, engineering, and design"
            description="Every project is scoped, designed, and engineered directly by our founding team."
          />

          <div className="grid grid-cols-1 lg:grid-cols-3 border-t border-border divide-y lg:divide-y-0 lg:divide-x divide-border">
            {ABOUT_CONTENT.founders.map((founder, idx) => (
              <div
                key={founder.id}
                className={cn(
                  "py-8 lg:py-10 flex flex-col justify-between gap-6",
                  idx === 0 && "lg:pr-10",
                  idx === 1 && "lg:px-10",
                  idx === 2 && "lg:pl-10"
                )}
              >
                <div className="space-y-5">
                  <div className="flex items-center justify-between gap-3">
                    <div
                      aria-label={
                        founder.photo
                          ? undefined
                          : `${founder.name} monogram`
                      }
                      className={cn(
                        "relative inline-flex h-16 w-16 shrink-0 items-center justify-center overflow-hidden rounded-full border bg-surface-2 font-heading text-lg font-semibold",
                        founder.accent === "gold"
                          ? "border-gold/40 text-gold"
                          : "border-primary/40 text-primary"
                      )}
                    >
                      {founder.photo ? (
                        <Image
                          src={founder.photo}
                          alt={founder.name}
                          fill
                          sizes="64px"
                          className="object-cover"
                        />
                      ) : (
                        founder.initials
                      )}
                    </div>

                    <span className="font-mono text-xs text-text-muted tabular-nums">
                      {String(idx + 1).padStart(2, "0")}
                    </span>
                  </div>

                  {/* Focus line as heading */}
                  <h3 className="font-heading text-xl font-semibold text-text leading-snug">
                    {founder.focus}
                  </h3>

                  <div>
                    <p className="text-base font-medium text-text">
                      {founder.name}
                    </p>
                    <p className="mt-0.5 text-xs text-text-muted">
                      {founder.role}
                    </p>
                  </div>

                  <p className="text-small text-text-muted leading-relaxed">
                    {founder.bio}
                  </p>
                </div>

                <p className="border-t border-border pt-4 text-xs text-text-muted leading-relaxed">
                  {founder.youllWorkWith}
                </p>
              </div>
            ))}
          </div>
        </div>
      </Section>

      <ProcessTimelineSection />
      <CTABandSection />
    </div>
  );
}

