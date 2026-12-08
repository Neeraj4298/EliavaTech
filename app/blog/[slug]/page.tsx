import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import {
  getAllBlogPosts,
  getBlogPostBySlug,
  getRelatedBlogPosts,
} from "@/lib/blog";
import {
  buildArticleSchema,
  buildBreadcrumbSchema,
  buildPageMetadata,
} from "@/lib/seo";
import { JsonLd } from "@/components/seo/JsonLd";
import { PageHero } from "@/components/layout/PageHero";
import { Section } from "@/components/layout/Section";
import { MdxRenderer } from "@/components/blog/MdxRenderer";
import { BlogAuthorCard, BlogSidebar } from "@/components/blog/BlogSidebar";
import { CTABandSection } from "@/components/sections/home/CTABandSection";

export function generateStaticParams() {
  return getAllBlogPosts().map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);
  if (!post) return { title: "Article Not Found" };

  return buildPageMetadata({
    title: post.title,
    description: post.excerpt,
    path: `/blog/${post.slug}`,
    ogTag: `${post.category} (${post.readingTime})`,
    type: "article",
    publishedTime: post.publishedAt,
    modifiedTime: post.updatedAt,
    authors: [post.author],
    keywords: post.keywords,
    noIndex: post.draft,
  });
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);
  if (!post) notFound();

  const relatedPosts = getRelatedBlogPosts(post.slug, post.category, 2);
  const articleSchema = buildArticleSchema({
    title: post.title,
    description: post.excerpt,
    slug: post.slug,
    publishedAt: post.publishedAt,
    updatedAt: post.updatedAt,
    author: post.author,
    category: post.category,
    wordCount: post.wordCount,
  });
  const breadcrumbSchema = buildBreadcrumbSchema([
    { name: "Home", path: "/" },
    { name: "Blog", path: "/blog" },
    { name: post.title, path: `/blog/${post.slug}` },
  ]);

  return (
    <div className="flex flex-col">
      <JsonLd data={[articleSchema, breadcrumbSchema]} />

      <PageHero
        eyebrow={`${post.category} · ${post.readingTime} · ${post.publishedAt}`}
        title={post.title}
        description={post.excerpt}
        actions={
          <div className="flex flex-wrap items-center gap-3">
            <Link
              href="/blog"
              className="inline-flex h-10 items-center gap-1.5 rounded-lg border border-border bg-surface px-3.5 text-xs font-medium text-text transition-colors hover:border-primary/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
            >
              <ArrowLeft
                strokeWidth={1.5}
                aria-hidden="true"
                className="h-3.5 w-3.5 text-text-muted"
              />
              <span>All guides</span>
            </Link>
            {post.draft && (
              <span className="text-xs text-text-muted">
                Draft preview (not indexed)
              </span>
            )}
          </div>
        }
      />

      <Section className="bg-bg">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Reading Column: max-w-prose */}
          <article className="lg:col-span-8 max-w-prose space-y-12">
            <MdxRenderer source={post.content} />
            <BlogAuthorCard author={post.author} authorRole={post.authorRole} />
          </article>

          {/* Sticky Table of Contents & Related Guides on the Right */}
          <BlogSidebar toc={post.toc} relatedPosts={relatedPosts} />
        </div>
      </Section>

      <CTABandSection />
    </div>
  );
}


