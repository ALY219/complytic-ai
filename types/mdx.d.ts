import type { ComponentType } from "react";

declare module "*.mdx" {
  /** Article metadata exported by each content/blog/*.mdx file. */
  export const meta: {
    slug: string;
    title: string;
    category: string;
    categoryLabel: string;
    readMinutes: number;
    excerpt: string;
  };
  const MDXContent: ComponentType<Record<string, never>>;
  export default MDXContent;
}
