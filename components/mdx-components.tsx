import Image from "next/image";
import Link from "next/link";
import type { ComponentPropsWithoutRef, ReactNode } from "react";

// Components available inside MDX files. Standard markdown elements are
// styled by the `prose-editorial` class; these add a few editorial extras.

function A({ href = "", ...props }: ComponentPropsWithoutRef<"a">) {
  if (href.startsWith("/") || href.startsWith("#")) {
    return <Link href={href} {...props} />;
  }
  return <a href={href} target="_blank" rel="noopener noreferrer" {...props} />;
}

/** <Figure src="/photos/x.jpg" alt="..." caption="..." width={1600} height={1067} /> */
function Figure({
  src,
  alt,
  caption,
  width = 1600,
  height = 1067,
}: {
  src: string;
  alt: string;
  caption?: string;
  width?: number;
  height?: number;
}) {
  return (
    <figure className="not-prose my-10">
      <Image
        src={src}
        alt={alt}
        width={width}
        height={height}
        unoptimized={src.endsWith(".svg")}
        className="h-auto w-full bg-beige"
        sizes="(min-width: 768px) 42rem, 100vw"
      />
      {caption ? <figcaption className="mt-3 text-sm text-stone">{caption}</figcaption> : null}
    </figure>
  );
}

/** <Callout>Short highlighted note</Callout> */
function Callout({ children }: { children: ReactNode }) {
  return <aside className="not-prose my-8 border-l-2 border-ink bg-beige/60 px-6 py-5 leading-relaxed">{children}</aside>;
}

export const mdxComponents = { a: A, Figure, Callout };
