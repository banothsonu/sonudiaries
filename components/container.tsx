import type { ReactNode } from "react";

type Props = {
  children: ReactNode;
  className?: string;
  size?: "default" | "narrow";
};

export function Container({ children, className = "", size = "default" }: Props) {
  const width = size === "narrow" ? "max-w-2xl" : "max-w-6xl";
  return <div className={`mx-auto w-full ${width} px-6 sm:px-8 ${className}`}>{children}</div>;
}
