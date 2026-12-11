import Link from "next/link";
import { ArrowLeft, Compass } from "lucide-react";
import { Section } from "@/components/layout/Section";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Button } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <Section className="bg-bg py-20 md:py-28">
      <div className="max-w-2xl space-y-6">
        <Eyebrow>Page not found · 404</Eyebrow>
        <h1 className="text-h1 block text-balance">
          We could not find that page
        </h1>
        <p className="text-body text-text-muted leading-relaxed">
          The link you followed may have moved or no longer exists. You can head
          back to the home page, browse our services and pricing, or contact our
          founding team directly.
        </p>

        <div className="flex flex-wrap items-center gap-3 pt-2">
          <Button
            href="/"
            variant="primary"
            size="md"
            leftIcon={<ArrowLeft strokeWidth={1.5} className="h-4 w-4" />}
          >
            Back to Home
          </Button>
          <Button
            href="/services"
            variant="secondary"
            size="md"
            leftIcon={<Compass strokeWidth={1.5} className="h-4 w-4" />}
          >
            Explore Services
          </Button>
          <Button href="/contact" variant="ghost" size="md" withArrow>
            Contact Us
          </Button>
        </div>

        <div className="border-t border-border pt-6 flex flex-wrap items-center gap-x-6 gap-y-2 text-small text-text-muted">
          <Link href="/pricing" className="hover:text-primary">
            Founding Pricing
          </Link>
          <Link href="/work" className="hover:text-primary">
            Concept Projects
          </Link>
          <Link href="/industries" className="hover:text-primary">
            Industries
          </Link>
          <Link href="/blog" className="hover:text-primary">
            Blog &amp; Guides
          </Link>
        </div>
      </div>
    </Section>
  );
}
