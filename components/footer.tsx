import Link from "next/link";
import { cacheLife } from "next/cache";
import { navItems, site } from "@/lib/site";
import { Container } from "./container";

// The current year is a timestamp, so it is cached rather than computed
// per request. This keeps every page fully prerendered.
async function CurrentYear() {
  "use cache";
  cacheLife("days");
  return <>{new Date().getFullYear()}</>;
}

export function Footer() {
  return (
    <footer className="mt-32 border-t border-line">
      <Container className="grid gap-12 py-16 md:grid-cols-[2fr_1fr_1fr]">
        <div>
          <p className="font-serif text-3xl tracking-tight">{site.tagline}</p>
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-stone">
            A personal archive of work, notes and photographs.
          </p>
          <a href={`mailto:${site.email}`} className="link-underline mt-6 inline-block text-sm">
            {site.email}
          </a>
        </div>

        <nav aria-label="Footer">
          <p className="eyebrow mb-4">Explore</p>
          <ul className="space-y-2 text-sm">
            {navItems.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="link-underline">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <p className="eyebrow mb-4">Elsewhere</p>
          <ul className="space-y-2 text-sm">
            {site.socials.map((social) => (
              <li key={social.label}>
                <a href={social.href} className="link-underline" rel="me noopener" target="_blank">
                  {social.label}
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </Container>
      <Container className="flex flex-col gap-2 border-t border-line py-6 text-xs text-stone sm:flex-row sm:justify-between">
        <p>
          © <CurrentYear /> {site.author}. All rights reserved.
        </p>
        <p>sonudiaries.com</p>
      </Container>
    </footer>
  );
}
