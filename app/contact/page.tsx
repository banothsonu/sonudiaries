import Link from "next/link";
import { Container } from "@/components/container";
import { ContactForm } from "@/components/contact-form";
import { PageHeader } from "@/components/page-header";
import { pageMetadata } from "@/lib/metadata";
import { site } from "@/lib/site";

export const metadata = pageMetadata({
  title: "Contact",
  description: "Get in touch with Sonu for collaborations, projects, photography or just to say hello.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <>
      <PageHeader eyebrow="Contact" title="Let's talk.">
        <p>Collaborations, project ideas, photography, or simply hello. I read everything and reply when I can.</p>
      </PageHeader>

      <Container className="grid gap-16 border-t border-ink pt-12 md:grid-cols-[1fr_1.5fr]">
        <div className="space-y-10">
          <div>
            <h2 className="eyebrow">Email</h2>
            <a href={`mailto:${site.email}`} className="link-underline mt-3 inline-block font-serif text-3xl">
              {site.email}
            </a>
          </div>
          <div>
            <h2 className="eyebrow">Elsewhere</h2>
            <ul className="mt-3 space-y-2">
              {site.socials.map((social) => (
                <li key={social.label}>
                  <a href={social.href} target="_blank" rel="me noopener" className="link-underline">
                    {social.label} ↗<span className="sr-only"> (opens in a new tab)</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="eyebrow">Travel & brand collaborations</h2>
            <p className="mt-3 leading-relaxed">
              Itineraries, hotel stays, UGC and destination campaigns:{" "}
              <Link href="/travel" className="link-underline">
                see how we can work together →
              </Link>
            </p>
          </div>
        </div>

        <ContactForm />
      </Container>
    </>
  );
}
