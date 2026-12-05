import type { ReactNode } from "react";
import DocsChrome from "@/components/documentation/DocsChrome";
import { DOC_ORDER } from "@/lib/content/docs";
import { SITE_CONFIG } from "@/lib/utils";

export default function DocumentationLayout({ children }: { children: ReactNode }) {
  return (
    <>
      <div className="hero" style={{ paddingTop: "clamp(6.5rem,12vw,8rem)", paddingBottom: "clamp(2.5rem,5vw,3.5rem)" }}>
        <div className="grid-lines" aria-hidden="true" />
        <div className="container">
          <span className="badge hero-label">Documentation</span>
          <h1 className="hero-title" style={{ fontSize: "clamp(2rem,4vw,3rem)", maxWidth: "48rem" }}>
            Build with <span className="grad-text">verifiable receipts</span>.
          </h1>
          <p className="hero-sub" style={{ marginBottom: "1.75rem" }}>
            Everything you need to install Complytic, generate your first signed receipt, and verify
            a chain. Written against the reference implementation; specifics marked{" "}
            <span className="badge badge-draft">Draft</span> require verification against the{" "}
            <a href={SITE_CONFIG.githubUrl} target="_blank" rel="noopener noreferrer">
              official repository
            </a>
            .
          </p>
        </div>
      </div>
      <div className="section" style={{ paddingTop: "1rem" }}>
        <div className="container">
          <DocsChrome
            docs={DOC_ORDER.map(({ slug, title, group, searchText }) => ({ slug, title, group, searchText }))}
          >
            {children}
          </DocsChrome>
        </div>
      </div>
    </>
  );
}
