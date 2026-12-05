import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { DOC_ORDER, getDoc } from "@/lib/content/docs";
import { SITE_CONFIG } from "@/lib/utils";

export function generateStaticParams() {
  return DOC_ORDER.map((d) => ({ slug: d.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const doc = getDoc(slug);
  if (!doc) return { title: "Documentation" };
  return {
    title: `${doc.title} — Complytic Documentation`,
    description: doc.searchText.slice(0, 155),
  };
}

export default async function DocumentationPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const doc = getDoc(slug);
  if (!doc) notFound();

  const idx = DOC_ORDER.indexOf(doc);
  const prev = idx > 0 ? DOC_ORDER[idx - 1] : null;
  const next = idx < DOC_ORDER.length - 1 ? DOC_ORDER[idx + 1] : null;
  const Content = doc.Component;

  return (
    <>
      <div className="breadcrumbs" aria-label="Breadcrumb">
        <Link href="/documentation">Docs</Link> / <span>{doc.group}</span> /{" "}
        <span style={{ color: "var(--teal)" }}>{doc.title}</span>
      </div>
      <article className="doc-page prose active">
        <Content />
      </article>
      <nav className="pager" aria-label="Documentation pagination">
        {prev ? (
          <Link href={`/documentation/${prev.slug}`}>
            <span className="dir">← Previous</span>
            <span className="dest">{prev.title}</span>
          </Link>
        ) : (
          <span style={{ flex: 1 }} />
        )}
        {next ? (
          <Link href={`/documentation/${next.slug}`} className="next">
            <span className="dir">Next →</span>
            <span className="dest">{next.title}</span>
          </Link>
        ) : (
          <span style={{ flex: 1 }} />
        )}
      </nav>
      <p className="form-note" style={{ marginTop: "1.5rem" }}>
        The authoritative source for functionality is the{" "}
        <a href={SITE_CONFIG.githubUrl} target="_blank" rel="noopener noreferrer">
          open-source repository
        </a>{" "}
        and its README.
      </p>
    </>
  );
}
