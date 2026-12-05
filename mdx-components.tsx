import type { MDXComponents } from "mdx/types";

/* Custom MDX element mapping — articles use plain JSX in source, so the
   default element set is enough. Extend here if needed later. */
export function useMDXComponents(components: MDXComponents): MDXComponents {
  return {
    ...components,
  };
}
