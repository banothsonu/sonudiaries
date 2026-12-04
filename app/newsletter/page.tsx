import { Container } from "@/components/container";
import { NewsletterForm } from "@/components/newsletter-form";
import { PageHeader } from "@/components/page-header";
import { pageMetadata } from "@/lib/metadata";
import { site } from "@/lib/site";

export const metadata = pageMetadata({
  title: site.newsletter.name,
  description: `Subscribe to ${site.newsletter.name}: occasional letters from Sonu on building, exploring and creating.`,
  path: "/newsletter",
});

const expectations = [
  { title: "What you'll get", text: "Behind-the-scenes notes on projects, new journal entries, photos and things worth your time." },
  { title: "How often", text: "Roughly once a month. Only when there's something worth saying." },
  { title: "Your inbox, respected", text: "No spam, no selling your data. Unsubscribe with one click, any time." },
];

export default function NewsletterPage() {
  return (
    <>
      <PageHeader eyebrow="Newsletter" title={site.newsletter.name}>
        <p>{site.newsletter.pitch}</p>
      </PageHeader>
      <Container>
        <div className="border-t border-ink pt-10">
          <NewsletterForm source="newsletter-page" />
        </div>
        <div className="mt-20 grid gap-10 sm:grid-cols-3">
          {expectations.map((item) => (
            <div key={item.title} className="border-t border-line pt-5">
              <h2 className="font-serif text-2xl">{item.title}</h2>
              <p className="mt-2 leading-relaxed text-stone">{item.text}</p>
            </div>
          ))}
        </div>
      </Container>
    </>
  );
}
