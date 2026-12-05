import type { MetadataRoute } from "next";
import { DOC_ORDER } from "@/lib/content/docs";
import { ARTICLES } from "@/lib/content/blog";

const BASE = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

const ROUTES = [
  "",
  "/product",
  "/how-it-works",
  "/use-cases",
  "/security",
  "/pricing",
  "/services",
  "/about",
  "/resources",
  "/contact",
  "/book-a-demo",
  "/roadmap",
  "/privacy-policy",
  "/terms",
  "/security-disclosure",
  "/acceptable-use",
];

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  return [
    ...ROUTES.map((r) => ({
      url: `${BASE}${r}`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: r === "" ? 1 : 0.8,
    })),
    ...DOC_ORDER.map((d) => ({
      url: `${BASE}/documentation/${d.slug}`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.6,
    })),
    ...ARTICLES.map((a) => ({
      url: `${BASE}/resources/${a.meta.slug}`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.6,
    })),
  ];
}
