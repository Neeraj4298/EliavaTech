import type { Metadata } from "next";
import {
  draftPreviewEnabled,
  getAllBlogPosts,
  getBlogCategories,
} from "@/lib/blog";
import { buildBreadcrumbSchema, buildPageMetadata } from "@/lib/seo";
import { JsonLd } from "@/components/seo/JsonLd";
import { Section } from "@/components/layout/Section";
import { SplitHeading } from "@/components/motion/SplitHeading";
import { BlogListingClient } from "@/components/blog/BlogListingClient";
import { CTABandSection } from "@/components/sections/home/CTABandSection";

const showingDrafts = draftPreviewEnabled();

export const metadata: Metadata = buildPageMetadata({
  title: "Blog & Practical Guides",
  description:
    "Clear, practical guides on business website costs in India, WhatsApp automation for clinics, custom CRM software, and digital strategy for small businesses.",
  path: "/blog",
  ogTag: "Blog & Guides",
  // Hide the listing from search engines while it can show unreviewed drafts.
  noIndex: showingDrafts && getAllBlogPosts().some((p) => p.draft),
  keywords: [
    "website development company India",
    "business website cost India",
    "WhatsApp automation service",
    "custom CRM development India",
  ],
});

export default function BlogPage() {
  const posts = getAllBlogPosts().map((p) => ({
    title: p.title,
    slug: p.slug,
    excerpt: p.excerpt,
    category: p.category,
    publishedAt: p.publishedAt,
    updatedAt: p.updatedAt,
    author: p.author,
    authorRole: p.authorRole,
    draft: p.draft,
    keywords: p.keywords,
    readingTime: p.readingTime,
    wordCount: p.wordCount,
  }));
  const categories = getBlogCategories();

  const breadcrumbSchema = buildBreadcrumbSchema([
    { name: "Home", path: "/" },
    { name: "Blog", path: "/blog" },
  ]);

  return (
    <div className="flex flex-col">
      <JsonLd data={breadcrumbSchema} />

      <Section className="border-b border-border/60">
        <div className="max-w-3xl space-y-5">
          <div className="inline-flex items-center gap-2.5">
            <span
              aria-hidden="true"
              className="h-px w-5 bg-primary/70 shrink-0"
            />
            <p className="text-xs font-medium text-text-muted">
              Insights and Practical Guides
            </p>
          </div>
          <SplitHeading
            text="Clear answers on websites, automation and software"
            as="h1"
            className="text-h1 block"
          />
          <p className="text-body text-text-muted max-w-xl">
            Practical guides written to help Indian business owners evaluate
            website investments, WhatsApp automation and custom CRM software.
          </p>
          {posts.some((p) => p.draft) && (
            <p className="text-xs text-text-muted">
              Draft preview (not public)
            </p>
          )}
        </div>
      </Section>

      <Section className="bg-bg">
        <BlogListingClient posts={posts} categories={categories} />
      </Section>

      <CTABandSection />
    </div>
  );
}



