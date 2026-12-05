import Link from "next/link";
import { Container } from "@/components/container";
import { JournalList, ProjectList } from "@/components/content-lists";
import { NewsletterForm } from "@/components/newsletter-form";
import { NewsletterSection } from "@/components/newsletter-section";
import { getJournal, getProjects } from "@/lib/content";
import { pageMetadata } from "@/lib/metadata";
import { site } from "@/lib/site";

export const metadata = {
  ...pageMetadata({ title: `${site.name} | ${site.tagline}`, description: site.description, path: "/" }),
  title: { absolute: `${site.name} | ${site.tagline}` },
};

function SectionHeading({ eyebrow, title, href, linkLabel }: { eyebrow: string; title: string; href: string; linkLabel: string }) {
  return (
    <div className="mb-10 flex items-end justify-between gap-6">
      <div>
        <p className="eyebrow">{eyebrow}</p>
        <h2 className="mt-3 font-serif text-4xl tracking-tight sm:text-5xl">{title}</h2>
      </div>
      <Link href={href} className="link-underline shrink-0 text-sm">
        {linkLabel} →
      </Link>
    </div>
  );
}

export default function HomePage() {
  const projects = getProjects();
  const featured = (projects.some((p) => p.meta.featured) ? projects.filter((p) => p.meta.featured) : projects)
    .slice(0, 3)
    .map((p) => p.meta);
  const journal = getJournal()
    .slice(0, 3)
    .map((entry) => entry.meta);

  return (
    <>
      {/* Hero */}
      <section aria-labelledby="hero-heading">
        <Container className="pt-20 pb-24 sm:pt-32 sm:pb-32">
          <p className="eyebrow">Sonu Banoth · Product, data &amp; AI</p>
          <h1
            id="hero-heading"
            className="mt-8 font-serif text-[clamp(3.25rem,11vw,9.5rem)] leading-[0.92] tracking-[-0.03em]"
          >
            Building.
            <br />
            <span className="italic text-stone">Exploring.</span>
            <br />
            Creating.
          </h1>

          <div className="mt-14 grid gap-12 border-t border-ink pt-10 md:grid-cols-[1.2fr_1fr] md:gap-20">
            <p className="max-w-xl text-lg leading-relaxed sm:text-xl">
              Hi, I&apos;m Sonu, a data engineer turning product manager in Hyderabad. I build data pipelines by day,
              write product case studies on the side, and explore how AI is reshaping the products we use. This is my
              corner of the web: part portfolio, part notebook.{" "}
              <Link href="/about" className="link-underline whitespace-nowrap">
                More about me →
              </Link>
            </p>

            <div>
              <p className="eyebrow">Newsletter</p>
              <p className="mt-3 font-serif text-3xl tracking-tight">{site.newsletter.name}</p>
              <p className="mt-2 mb-4 text-sm leading-relaxed text-stone">
                Occasional letters on building, exploring and creating.
              </p>
              <NewsletterForm source="home-hero" />
            </div>
          </div>
        </Container>
      </section>

      {/* Selected projects */}
      {featured.length > 0 && (
        <section aria-label="Selected projects" className="pt-8">
          <Container>
            <SectionHeading eyebrow="Selected work" title="Projects" href="/projects" linkLabel="All projects" />
            <ProjectList projects={featured} />
          </Container>
        </section>
      )}

      {/* Journal */}
      {journal.length > 0 && (
        <section aria-label="Latest journal entries" className="pt-28">
          <Container>
            <SectionHeading eyebrow="Recent writing" title="Journal" href="/journal" linkLabel="All entries" />
            <JournalList entries={journal} />
          </Container>
        </section>
      )}

      {/* Photography teaser */}
      <section aria-label="Photography" className="pt-28">
        <Container>
          <Link
            href="/photography"
            className="group grid items-center gap-8 bg-beige px-8 py-14 sm:px-14 md:grid-cols-[1fr_auto]"
          >
            <div>
              <p className="eyebrow">Through the lens</p>
              <p className="mt-3 font-serif text-4xl tracking-tight group-hover:italic sm:text-5xl">Photography</p>
              <p className="mt-3 max-w-lg leading-relaxed text-stone">
                Light, places and quiet moments collected on the road.
              </p>
            </div>
            <span className="text-sm">View the gallery →</span>
          </Link>
        </Container>
      </section>

      <NewsletterSection source="home-footer" />
    </>
  );
}
