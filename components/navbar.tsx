import Link from "next/link";
import { site } from "@/lib/site";
import { Container } from "./container";
import { NavLinks } from "./nav-links";

export function Navbar() {
  return (
    <header className="sticky top-0 z-40 border-b border-line/80 bg-paper">
      <Container className="flex h-16 items-center justify-between">
        <Link
          href="/"
          className="font-serif text-2xl leading-none tracking-tight"
          aria-label={`${site.name}, home`}
        >
          Sonu<span className="text-stone">.</span>
        </Link>
        <NavLinks />
      </Container>
    </header>
  );
}
