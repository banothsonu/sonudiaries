import Link from "next/link";
import { Container } from "@/components/container";
import { InstagramEmbed } from "@/components/instagram-embed";
import { PageHeader } from "@/components/page-header";
import { instagramPosts } from "@/content/photography";
import { pageMetadata } from "@/lib/metadata";
import { site } from "@/lib/site";

export const metadata = pageMetadata({
  title: "Photography",
  description:
    "Travel photographs and reels by Sonu Banoth (@sonudiaries): Varanasi, Rishikesh, the mountains, temples and monsoon treks across India.",
  path: "/photography",
});

export default function PhotographyPage() {
  const instagram = site.socials.find((s) => s.label === "Instagram");
  return (
    <>
      <PageHeader eyebrow="Photography" title="Frames filled with memories.">
        <p>
          Travel, lifestyle and the moments in between: ghats at dusk, temple stone, mountain light and monsoon trails
          from across India.
        </p>
        <p className="mt-4 flex flex-wrap gap-x-6 gap-y-2 text-base">
          {instagram && (
            <a href={instagram.href} target="_blank" rel="me noopener" className="link-underline text-ink">
              Follow @sonudiaries on Instagram ↗<span className="sr-only"> (opens in a new tab)</span>
            </a>
          )}
          <Link href="/travel" className="link-underline text-ink">
            Plan a trip or work with me →
          </Link>
        </p>
      </PageHeader>
      <Container>
        <ul className="grid gap-x-8 gap-y-14 md:grid-cols-2 xl:grid-cols-3">
          {instagramPosts.map((post) => (
            <li key={post.url} className="flex flex-col">
              <InstagramEmbed url={post.url} title={post.title} />
              <div className="mt-4 border-t border-ink pt-3">
                <div className="flex flex-wrap items-baseline justify-between gap-x-4">
                  <h2 className="font-serif text-xl">{post.title}</h2>
                  <p className="text-sm text-stone">{post.location}</p>
                </div>
                <p className="mt-1 text-sm leading-relaxed text-stone">{post.caption}</p>
              </div>
            </li>
          ))}
        </ul>
      </Container>
    </>
  );
}
