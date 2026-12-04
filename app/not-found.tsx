import Link from "next/link";
import { Container } from "@/components/container";

export const metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <Container className="py-32 sm:py-44">
      <p className="eyebrow">404</p>
      <h1 className="mt-5 font-serif text-6xl tracking-tight sm:text-8xl">
        Lost, <span className="italic text-stone">but exploring.</span>
      </h1>
      <p className="mt-6 max-w-lg text-lg text-stone">
        This page doesn&apos;t exist, or it has moved somewhere new.
      </p>
      <Link href="/" className="link-underline mt-10 inline-block">
        ← Back home
      </Link>
    </Container>
  );
}
