import { Container } from "./container";

// Shown for a moment during client navigation while an article streams in.
// Mirrors the article layout to avoid layout shift.
export function ArticleSkeleton({ narrow = false }: { narrow?: boolean }) {
  return (
    <Container size={narrow ? "narrow" : "default"} className="animate-pulse pt-16 sm:pt-24" aria-hidden>
      <div className="h-4 w-24 bg-beige" />
      <div className="mt-10 h-14 w-3/4 bg-beige sm:h-20" />
      <div className="mt-6 h-6 w-2/3 bg-beige" />
      <div className="mt-12 h-px w-full bg-line" />
      <div className="mt-10 space-y-4">
        <div className="h-4 w-full bg-beige" />
        <div className="h-4 w-11/12 bg-beige" />
        <div className="h-4 w-4/5 bg-beige" />
      </div>
    </Container>
  );
}
