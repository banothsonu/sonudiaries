import { evaluateSync } from "@mdx-js/mdx";
import * as runtime from "react/jsx-runtime";
import remarkGfm from "remark-gfm";
import { mdxComponents } from "@/components/mdx-components";

/**
 * Compiles and renders an MDX string on the server.
 * Synchronous on purpose: with Cache Components enabled, sync work is
 * prerendered into static HTML at build time.
 */
export function MDXContent({ source }: { source: string }) {
  const { default: Content } = evaluateSync(source, {
    ...runtime,
    remarkPlugins: [remarkGfm],
  });
  return <Content components={mdxComponents} />;
}
