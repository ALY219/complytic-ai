import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ARTICLES, getArticle } from "@/lib/content/blog";

export function generateStaticParams() {
  return ARTICLES.map((a) => ({ slug: a.meta.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const article = getArticle(slug);
  if (!article) return { title: "Resources" };
  return {
    title: `${article.meta.title} — Complytic Resources`,
    description: article.meta.excerpt,
    openGraph: {
      title: article.meta.title,
      description: article.meta.excerpt,
      type: "article",
    },
  };
}

export default async function ArticlePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const entry = getArticle(slug);
  if (!entry) notFound();

  const { meta, Component } = entry;
  const related = ARTICLES.filter((a) => a.meta.slug !== slug).slice(0, 2);

  return (
    <>
      <div className="section section-carbon" style={{ paddingTop: "clamp(6.5rem,11vw,7.5rem)" }}>
        <div className="container">
          <div className="breadcrumbs">
            <Link href="/">Home</Link> / <Link href="/resources">Resources</Link>
          </div>
          <article className="article prose active">
            <div className="article-hero">
              <span className="badge badge-current">
                <span className="dot" />
                {meta.categoryLabel}
              </span>
              <h1>{meta.title}</h1>
              <div className="res-meta">
                <span>By the Complytic team</span>
                <span>·</span>
                <span>{meta.readMinutes} min read</span>
              </div>
            </div>
            <Component />
            <h2>Related reading</h2>
            <div style={{ display: "grid", gap: ".8rem", marginTop: ".8rem" }}>
              {related.map((r) => (
                <Link
                  key={r.meta.slug}
                  href={`/resources/${r.meta.slug}`}
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    gap: "1rem",
                    alignItems: "center",
                    border: "1px solid var(--border)",
                    borderRadius: "12px",
                    padding: ".9rem 1.1rem",
                    fontSize: ".92rem",
                    fontWeight: 600,
                    color: "var(--alabaster)",
                  }}
                >
                  <span>{r.meta.title}</span>
                  <span style={{ color: "var(--teal)", fontFamily: "var(--font-mono)", fontSize: ".8rem", whiteSpace: "nowrap" }}>
                    Read →
                  </span>
                </Link>
              ))}
            </div>
          </article>
        </div>
      </div>
    </>
  );
}
