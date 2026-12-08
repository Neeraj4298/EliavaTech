"use client";

import * as React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Search } from "lucide-react";
import { type BlogPostMeta } from "@/lib/blog";
import { Logo } from "@/components/brand/Logo";
import { Reveal } from "@/components/motion/Reveal";
import { EASE_STANDARD, usePrefersReducedMotion } from "@/lib/motion";
import { cn } from "@/lib/utils";

export interface BlogListingClientProps {
  posts: BlogPostMeta[];
  categories: string[];
}

const EDITORIAL_DATE_FORMATTER = new Intl.DateTimeFormat("en-IN", {
  day: "2-digit",
  month: "short",
  year: "numeric",
  timeZone: "UTC",
});

function formatEditorialDate(isoDate: string): string {
  const match = isoDate.match(/^(\d{4})-(\d{2})-(\d{2})$/);
  if (!match) return isoDate;
  const dt = new Date(
    Date.UTC(Number(match[1]), Number(match[2]) - 1, Number(match[3]))
  );
  if (Number.isNaN(dt.getTime())) return isoDate;
  return EDITORIAL_DATE_FORMATTER.format(dt);
}

export function BlogListingClient({
  posts,
  categories,
}: BlogListingClientProps) {
  const prefersReducedMotion = usePrefersReducedMotion();
  const [selectedCategory, setSelectedCategory] = React.useState("All");
  const [query, setQuery] = React.useState("");
  const tabRefs = React.useRef<Array<HTMLButtonElement | null>>([]);

  const filteredPosts = React.useMemo(() => {
    return posts.filter((post) => {
      const matchCat =
        selectedCategory === "All" || post.category === selectedCategory;
      const q = query.trim().toLowerCase();
      const matchQuery =
        !q ||
        post.title.toLowerCase().includes(q) ||
        post.excerpt.toLowerCase().includes(q) ||
        post.category.toLowerCase().includes(q);
      return matchCat && matchQuery;
    });
  }, [posts, selectedCategory, query]);

  const handleTabKeyDown = (
    e: React.KeyboardEvent<HTMLButtonElement>,
    idx: number
  ) => {
    const count = categories.length;
    if (count === 0) return;
    if (e.key === "ArrowRight" || e.key === "ArrowDown") {
      e.preventDefault();
      const next = (idx + 1) % count;
      setSelectedCategory(categories[next]);
      tabRefs.current[next]?.focus();
    } else if (e.key === "ArrowLeft" || e.key === "ArrowUp") {
      e.preventDefault();
      const prev = (idx - 1 + count) % count;
      setSelectedCategory(categories[prev]);
      tabRefs.current[prev]?.focus();
    } else if (e.key === "Home") {
      e.preventDefault();
      setSelectedCategory(categories[0]);
      tabRefs.current[0]?.focus();
    } else if (e.key === "End") {
      e.preventDefault();
      setSelectedCategory(categories[count - 1]);
      tabRefs.current[count - 1]?.focus();
    }
  };

  if (posts.length === 0) {
    return (
      <div className="py-16 text-center space-y-2">
        <p className="font-heading text-lg font-semibold text-text">
          New guides are coming soon
        </p>
        <p className="text-small text-text-muted">
          We are preparing practical guides for business owners. Meanwhile, you
          can{" "}
          <Link
            href="/contact"
            className="text-primary underline underline-offset-2"
          >
            ask us a question
          </Link>
          .
        </p>
      </div>
    );
  }

  const hasActiveSearch = query.trim().length > 0;
  const featuredPost = !hasActiveSearch ? filteredPosts[0] : undefined;
  const listPosts = !hasActiveSearch ? filteredPosts.slice(1) : filteredPosts;

  return (
    <div>
      {/* 1. Controls Row (plain text category tabs + underlined search) */}
      <Reveal amount={0.2} yOffset={16} duration={0.5}>
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-border">
          <div
            role="tablist"
            aria-label="Blog categories"
            className="flex items-center gap-6 overflow-x-auto snap-x snap-mandatory no-scrollbar w-full md:w-auto"
          >
            {categories.map((cat, idx) => {
              const active = cat === selectedCategory;
              return (
                <button
                  key={cat}
                  ref={(el) => {
                    tabRefs.current[idx] = el;
                  }}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  tabIndex={active ? 0 : -1}
                  onClick={() => setSelectedCategory(cat)}
                  onKeyDown={(e) => handleTabKeyDown(e, idx)}
                  className={cn(
                    "snap-start shrink-0 pb-1.5 text-small border-b transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-xs",
                    active
                      ? "border-text text-text"
                      : "border-transparent text-text-muted hover:text-text"
                  )}
                >
                  {cat}
                </button>
              );
            })}
          </div>

          <div className="relative w-full md:w-56 lg:w-72 shrink-0">
            <Search
              strokeWidth={1.5}
              aria-hidden="true"
              className="pointer-events-none absolute left-0 top-1/2 -translate-y-1/2 h-4 w-4 text-text-muted"
            />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search guides"
              aria-label="Search blog articles"
              className="w-full bg-transparent border-b border-border focus:border-text pl-6 pr-2 py-1.5 text-small text-text placeholder:text-text-muted transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-xs"
            />
          </div>
        </div>
      </Reveal>

      {filteredPosts.length === 0 ? (
        <div className="py-16 text-center space-y-2">
          <p className="font-heading text-lg font-semibold text-text">
            No articles match your filter
          </p>
          <p className="text-small text-text-muted">
            Try selecting &ldquo;All&rdquo; categories or clearing your search
            query.
          </p>
        </div>
      ) : (
        <motion.div
          key={`${selectedCategory}-${query.trim()}`}
          initial={prefersReducedMotion ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{
            duration: prefersReducedMotion ? 0 : 0.25,
            ease: EASE_STANDARD,
          }}
        >
          {/* 2. Featured Post (hidden when a search query is active) */}
          {featuredPost && (
            <Reveal amount={0.2} yOffset={16} duration={0.5}>
              <Link
                href={`/blog/${featuredPost.slug}`}
                className="group block border-b border-border py-12 lg:py-16 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-lg"
              >
                <article className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
                  {/* Left (cols 1-7) */}
                  <div className="lg:col-span-7 space-y-5">
                    <p className="text-xs text-text-muted">
                      {featuredPost.category} · {featuredPost.readingTime}
                      {featuredPost.draft ? " · Draft" : ""}
                    </p>

                    <h2 className="font-heading text-h2 text-text transition-colors duration-200 group-hover:text-primary">
                      {featuredPost.title}
                    </h2>

                    <p className="text-body text-text-muted max-w-xl">
                      {featuredPost.excerpt}
                    </p>

                    <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                      <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                        <span className="text-small text-text">
                          {featuredPost.author}, {featuredPost.authorRole}
                        </span>
                        <span
                          aria-hidden="true"
                          className="text-small text-text-muted"
                        >
                          ·
                        </span>
                        <time
                          dateTime={featuredPost.publishedAt}
                          className="text-small text-text-muted tabular-nums whitespace-nowrap"
                        >
                          {formatEditorialDate(featuredPost.publishedAt)}
                        </time>
                      </div>

                      <span className="inline-flex items-center gap-1.5 text-small font-medium text-text transition-colors duration-200 group-hover:text-primary">
                        <span>Read the guide</span>
                        <ArrowRight
                          strokeWidth={1.5}
                          aria-hidden="true"
                          className={cn(
                            "h-4 w-4 shrink-0",
                            !prefersReducedMotion &&
                              "transition-transform duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-1"
                          )}
                        />
                      </span>
                    </div>
                  </div>

                  {/* Right (cols 8-12): Typographic Cover */}
                  <div className="lg:col-span-5">
                    <div className="relative overflow-hidden rounded-card border border-border bg-surface-2/40 aspect-[4/3] flex items-end p-6">
                      <Logo
                        variant="monogram"
                        size="lg"
                        style={
                          {
                            "--gold": "var(--text)",
                          } as React.CSSProperties
                        }
                        className="absolute left-6 top-6 text-text"
                      />

                      <span
                        aria-hidden="true"
                        className={cn(
                          "pointer-events-none select-none font-heading text-5xl lg:text-6xl font-semibold leading-none tracking-[-0.03em] text-text/10 pr-20",
                          !prefersReducedMotion &&
                            "transition-transform duration-400 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-1"
                        )}
                      >
                        {featuredPost.category}
                      </span>

                      <span className="absolute bottom-6 right-6 text-xs text-text-muted">
                        {featuredPost.readingTime}
                      </span>
                    </div>
                  </div>
                </article>
              </Link>
            </Reveal>
          )}

          {/* 3. List of Remaining Posts (hairline rows, NOT cards) */}
          {listPosts.length > 0 && (
            <div>
              {listPosts.map((post, idx) => (
                <Reveal
                  key={post.slug}
                  amount={0.2}
                  yOffset={16}
                  duration={0.5}
                  delay={Math.min(idx, 5) * 0.08}
                >
                  <Link
                    href={`/blog/${post.slug}`}
                    className="group block border-b border-border py-8 -mx-4 px-4 rounded-lg transition-colors duration-200 hover:bg-surface-2/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                  >
                    <article className="grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-10 items-baseline">
                      {/* cols 1-2 (lg): Date */}
                      <div className="lg:col-span-2">
                        <time
                          dateTime={post.publishedAt}
                          className="text-small text-text-muted tabular-nums whitespace-nowrap"
                        >
                          {formatEditorialDate(post.publishedAt)}
                        </time>
                      </div>

                      {/* cols 3-9 (lg): Title + Excerpt */}
                      <div className="lg:col-span-7 space-y-2">
                        <h2 className="font-heading text-xl lg:text-2xl font-semibold text-text transition-colors duration-200 group-hover:text-primary">
                          {post.title}
                        </h2>
                        <p className="text-small text-text-muted max-w-2xl line-clamp-2">
                          {post.excerpt}
                        </p>
                      </div>

                      {/* cols 10-12 (lg), right-aligned: Category & Reading Time + ArrowRight */}
                      <div className="lg:col-span-3 flex items-baseline justify-between lg:justify-end gap-4 lg:text-right">
                        <div className="space-y-0.5 text-xs text-text-muted lg:text-right">
                          <p>{post.category}</p>
                          <p>
                            {post.readingTime}
                            {post.draft ? " · Draft" : ""}
                          </p>
                        </div>

                        <ArrowRight
                          strokeWidth={1.5}
                          aria-hidden="true"
                          className={cn(
                            "h-4 w-4 shrink-0 text-text-muted transition-colors duration-200 group-hover:text-primary",
                            !prefersReducedMotion &&
                              "transition-transform duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-1"
                          )}
                        />
                      </div>
                    </article>
                  </Link>
                </Reveal>
              ))}
            </div>
          )}
        </motion.div>
      )}
    </div>
  );
}

export default BlogListingClient;
