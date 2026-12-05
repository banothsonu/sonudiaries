import { site } from "@/lib/site";
import { Container } from "./container";
import { NewsletterForm } from "./newsletter-form";

export function NewsletterSection({ source = "section" }: { source?: string }) {
  return (
    <section aria-labelledby="newsletter-heading" className="mt-32">
      <Container>
        <div className="grid gap-10 bg-ink px-8 py-14 text-paper sm:px-14 sm:py-20 md:grid-cols-2 md:items-end">
          <div>
            <p className="eyebrow !text-sand">The newsletter</p>
            <h2 id="newsletter-heading" className="mt-4 font-serif text-4xl tracking-tight sm:text-5xl">
              {site.newsletter.name}
            </h2>
            <p className="mt-5 max-w-md leading-relaxed text-paper/75">{site.newsletter.pitch}</p>
          </div>
          <NewsletterForm tone="dark" source={source} />
        </div>
      </Container>
    </section>
  );
}
