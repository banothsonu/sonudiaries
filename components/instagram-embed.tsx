"use client";

import Script from "next/script";
import { useEffect } from "react";

declare global {
  interface Window {
    instgrm?: { Embeds: { process: () => void } };
  }
}

// Renders an official Instagram embed. Without JavaScript (or before the
// script loads) it shows a plain link to the post.
export function InstagramEmbed({ url, title }: { url: string; title: string }) {
  // On client-side navigation the script is already loaded, so ask it to
  // process any new embeds on the page.
  useEffect(() => {
    window.instgrm?.Embeds.process();
  }, []);

  return (
    <>
      <blockquote
        className="instagram-media"
        data-instgrm-permalink={url}
        data-instgrm-version="14"
        data-instgrm-captioned
        style={{ margin: 0, minWidth: 0, width: "100%", maxWidth: "100%", background: "#fff", border: 0 }}
      >
        <a href={url} target="_blank" rel="noopener" className="link-underline block p-4 text-sm">
          View “{title}” on Instagram ↗<span className="sr-only"> (opens in a new tab)</span>
        </a>
      </blockquote>
      <Script
        id="instagram-embed"
        src="https://www.instagram.com/embed.js"
        strategy="lazyOnload"
        onReady={() => window.instgrm?.Embeds.process()}
      />
    </>
  );
}
