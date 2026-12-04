import Image from "next/image";
import { Container } from "@/components/container";
import { PageHeader } from "@/components/page-header";
import { photos } from "@/content/photography";
import { pageMetadata } from "@/lib/metadata";
import { site } from "@/lib/site";

export const metadata = pageMetadata({
  title: "Photography",
  description: "Photographs by Sonu: light, places and quiet moments collected on the road.",
  path: "/photography",
});

export default function PhotographyPage() {
  const instagram = site.socials.find((s) => s.label === "Instagram");
  return (
    <>
      <PageHeader eyebrow="Photography" title="Light, places and quiet moments.">
        <p>A slowly growing collection of photographs from travels and everyday life.</p>
        {instagram && (
          <p className="mt-4">
            <a href={instagram.href} target="_blank" rel="me noopener" className="link-underline text-base text-ink">
              More on Instagram @sonudiaries ↗<span className="sr-only"> (opens in a new tab)</span>
            </a>
          </p>
        )}
      </PageHeader>
      <Container>
        <ul className="columns-1 gap-6 sm:columns-2 lg:columns-3">
          {photos.map((photo, i) => (
            <li key={photo.src} className="mb-6 break-inside-avoid">
              <figure>
                <Image
                  src={photo.src}
                  alt={photo.alt}
                  width={photo.width}
                  height={photo.height}
                  unoptimized={photo.src.endsWith(".svg")}
                  preload={i < 2}
                  sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                  className="h-auto w-full bg-beige"
                />
                {(photo.caption || photo.location) && (
                  <figcaption className="mt-3 flex justify-between gap-4 text-sm">
                    <span className="font-serif text-lg italic">{photo.caption}</span>
                    <span className="text-stone">{photo.location}</span>
                  </figcaption>
                )}
              </figure>
            </li>
          ))}
        </ul>
      </Container>
    </>
  );
}
