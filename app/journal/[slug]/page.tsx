import Link from "next/link";
import { Suspense } from "react";
import { notFound } from "next/navigation";
import { ArticleSkeleton } from "@/components/article-skeleton";
import { Container } from "@/components/container";
import { NewsletterSection } from "@/components/newsletter-section";
import { formatDate, getJournal, getJournalEntry } from "@/lib/content";
import { MDXContent } from "@/lib/mdx";
import { pageMetadata } from "@/lib/metadata";
import { site } from "@/lib/site";

export function generateStaticParams() {
  return getJournal().map((entry) => ({ slug: entry.meta.slug }));
}

export async function generateMetadata({ params }: PageProps<"/journal/[slug]">) {
  const { slug } = await params;
  const entry = getJournalEntry(slug);
  if (!entry) return {};
  return pageMetadata({
    title: entry.meta.title,
    description: entry.meta.summary,
    path: `/journal/${slug}`,
    type: "article",
    publishedTime: entry.meta.date,
    tags: entry.meta.tags,
  });
}

async function JournalArticle({ params }: { params: PageProps<"/journal/[slug]">["params"] }) {
  const { slug } = await params;
  const entry = getJournalEntry(slug);
  if (!entry) notFound();
  const { meta } = entry;

  // Structured data so search engines understand this is an article.
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: meta.title,
    description: meta.summary,
    datePublished: meta.date,
    author: { "@type": "Person", name: site.author, url: site.url },
    mainEntityOfPage: `${site.url}/journal/${meta.slug}`,
    keywords: meta.tags.join(", "),
  };

  return (
    <article>
      <Container size="narrow" className="pt-16 sm:pt-24">
        <Link href="/journal" className="link-underline text-sm text-stone">
          ← Journal
        </Link>
        <p className="eyebrow mt-10">
          <time dateTime={meta.date}>{formatDate(meta.date)}</time>
          <span aria-hidden> · </span>
          {meta.readingTime} min read
        </p>
        <h1 className="mt-5 font-serif text-5xl leading-[1.05] tracking-tight sm:text-6xl">{meta.title}</h1>
        <p className="mt-6 text-lg leading-relaxed text-stone sm:text-xl">{meta.summary}</p>
        <hr className="mt-10 border-ink" />

        <div className="prose prose-lg prose-editorial max-w-none pt-10">
          <MDXContent source={entry.body} />
        </div>

        {meta.tags.length > 0 && (
          <ul className="mt-12 flex flex-wrap gap-2" aria-label="Tags">
            {meta.tags.map((tag) => (
              <li key={tag} className="rounded-full border border-line px-3 py-1 text-xs text-stone">
                {tag}
              </li>
            ))}
          </ul>
        )}
      </Container>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />
    </article>
  );
}

// The shell (and newsletter) is shared across all journal links; the
// article itself reads the URL param inside Suspense so navigation stays instant.
export default function Page({ params }: PageProps<"/journal/[slug]">) {
  return (
    <>
      <Suspense fallback={<ArticleSkeleton narrow />}>
        <JournalArticle params={params} />
      </Suspense>
      <NewsletterSection source="journal-entry" />
    </>
  );
}
