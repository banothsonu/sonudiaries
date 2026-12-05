import Image from "next/image";
import Link from "next/link";
import { Suspense } from "react";
import { notFound } from "next/navigation";
import { ArticleSkeleton } from "@/components/article-skeleton";
import { Container } from "@/components/container";
import { NewsletterSection } from "@/components/newsletter-section";
import { formatDate, getProject, getProjects } from "@/lib/content";
import { MDXContent } from "@/lib/mdx";
import { pageMetadata } from "@/lib/metadata";

export function generateStaticParams() {
  return getProjects().map((p) => ({ slug: p.meta.slug }));
}

export async function generateMetadata({ params }: PageProps<"/projects/[slug]">) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return {};
  return pageMetadata({
    title: project.meta.title,
    description: project.meta.summary,
    path: `/projects/${slug}`,
    type: "article",
    publishedTime: project.meta.date,
    tags: project.meta.tags,
  });
}

async function ProjectArticle({ params }: { params: PageProps<"/projects/[slug]">["params"] }) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();
  const { meta } = project;

  return (
    <article>
      <Container className="pt-16 sm:pt-24">
        <Link href="/projects" className="link-underline text-sm text-stone">
          ← All projects
        </Link>
        <h1 className="mt-10 max-w-4xl font-serif text-5xl leading-[1.02] tracking-tight sm:text-7xl">
          {meta.title}
        </h1>
        <p className="mt-6 max-w-2xl text-lg leading-relaxed text-stone sm:text-xl">{meta.summary}</p>

        <dl className="mt-12 grid grid-cols-2 gap-6 border-y border-ink py-6 text-sm sm:grid-cols-4">
          <div>
            <dt className="eyebrow">Year</dt>
            <dd className="mt-2">
              <time dateTime={meta.date}>{formatDate(meta.date).split(" ").pop()}</time>
            </dd>
          </div>
          {meta.role && (
            <div>
              <dt className="eyebrow">Role</dt>
              <dd className="mt-2">{meta.role}</dd>
            </div>
          )}
          {meta.tags.length > 0 && (
            <div>
              <dt className="eyebrow">Stack</dt>
              <dd className="mt-2">{meta.tags.join(", ")}</dd>
            </div>
          )}
          {meta.link && (
            <div>
              <dt className="eyebrow">Link</dt>
              <dd className="mt-2">
                <a href={meta.link} target="_blank" rel="noopener noreferrer" className="link-underline">
                  Visit project ↗<span className="sr-only"> (opens in a new tab)</span>
                </a>
              </dd>
            </div>
          )}
        </dl>
      </Container>

      {meta.cover && (
        <Container className="pt-12">
          <Image
            src={meta.cover}
            alt={meta.coverAlt ?? ""}
            width={1600}
            height={1000}
            preload
            sizes="(min-width: 1152px) 1152px, 100vw"
            className="h-auto w-full bg-beige"
          />
        </Container>
      )}

      <Container size="narrow" className="pt-14">
        <div className="prose prose-lg prose-editorial max-w-none">
          <MDXContent source={project.body} />
        </div>
      </Container>
    </article>
  );
}

// The shell (and newsletter) is shared across all project links; the
// article itself reads the URL param inside Suspense so navigation stays instant.
export default function Page({ params }: PageProps<"/projects/[slug]">) {
  return (
    <>
      <Suspense fallback={<ArticleSkeleton />}>
        <ProjectArticle params={params} />
      </Suspense>
      <NewsletterSection source="project-page" />
    </>
  );
}
