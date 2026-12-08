import * as React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { type BlogPostMeta, type TocHeading } from "@/lib/blog";
import { Button } from "@/components/ui/Button";
import { Eyebrow } from "@/components/ui/Eyebrow";

export interface BlogAuthorCardProps {
  author: string;
  authorRole: string;
}

export function BlogAuthorCard({ author, authorRole }: BlogAuthorCardProps) {
  const initials = author
    .split(" ")
    .map((n) => n[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  return (
    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-5 border-y border-border py-6">
      <div className="flex items-center gap-4">
        <div
          aria-label={`${author} monogram`}
          className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-primary/40 bg-surface-2 font-heading text-small font-semibold text-primary"
        >
          {initials}
        </div>
        <div className="space-y-0.5">
          <p className="text-xs text-text-muted">Written by</p>
          <h3 className="font-heading text-base font-semibold text-text">
            {author}
          </h3>
          <p className="text-xs text-text-muted">{authorRole}</p>
        </div>
      </div>

      <Button
        href="/contact"
        variant="secondary"
        size="sm"
        withArrow
        className="shrink-0"
      >
        Discuss Your Project
      </Button>
    </div>
  );
}

export interface BlogSidebarProps {
  toc: TocHeading[];
  relatedPosts: BlogPostMeta[];
}

export function BlogSidebar({ toc, relatedPosts }: BlogSidebarProps) {
  return (
    <aside className="lg:col-span-4 lg:sticky lg:top-28 space-y-10">
      {toc.length > 0 && (
        <div className="border-t border-border pt-5 space-y-3.5">
          <Eyebrow>On This Page</Eyebrow>
          <nav aria-label="Table of contents">
            <ul className="space-y-2 text-small">
              {toc.map((h) => (
                <li key={h.id} className={h.level === 3 ? "pl-3.5" : ""}>
                  <a
                    href={`#${h.id}`}
                    className="block text-text-muted transition-colors hover:text-primary"
                  >
                    {h.text}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      )}

      {relatedPosts.length > 0 && (
        <div className="border-t border-border pt-5 space-y-3.5">
          <Eyebrow>Related Guides</Eyebrow>
          <div className="divide-y divide-border">
            {relatedPosts.map((rel) => (
              <Link
                key={rel.slug}
                href={`/blog/${rel.slug}`}
                className="group block py-3.5 first:pt-1 space-y-1.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-xs"
              >
                <div className="flex items-center justify-between text-xs text-text-muted">
                  <span className="font-medium text-text">{rel.category}</span>
                  <span className="font-mono tabular-nums">
                    {rel.readingTime}
                  </span>
                </div>
                <h3 className="font-heading text-small font-semibold text-text transition-colors group-hover:text-primary">
                  {rel.title}
                </h3>
                <span className="inline-flex items-center gap-1 text-xs font-medium text-primary">
                  <span>Read guide</span>
                  <ArrowRight
                    strokeWidth={1.75}
                    aria-hidden="true"
                    className="h-3 w-3 transition-transform duration-200 group-hover:translate-x-0.5"
                  />
                </span>
              </Link>
            ))}
          </div>
        </div>
      )}
    </aside>
  );
}

