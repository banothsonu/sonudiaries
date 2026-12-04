import type { ReactNode } from "react";
import { Container } from "./container";

type Props = {
  eyebrow: string;
  title: string;
  children?: ReactNode;
};

export function PageHeader({ eyebrow, title, children }: Props) {
  return (
    <Container className="pt-20 pb-14 sm:pt-28">
      <p className="eyebrow">{eyebrow}</p>
      <h1 className="mt-5 max-w-4xl font-serif text-5xl leading-[1.02] tracking-tight sm:text-7xl">
        {title}
      </h1>
      {children ? (
        <div className="mt-6 max-w-2xl text-lg leading-relaxed text-stone">{children}</div>
      ) : null}
    </Container>
  );
}
