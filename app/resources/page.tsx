import type { Metadata } from "next";
import ResourcesIndex from "@/components/ui/ResourcesIndex";
import { ARTICLES } from "@/lib/content/blog";

export const metadata: Metadata = {
  title: "Resources — Complytic",
  description:
    "Technical writing on agent security, cryptographic verification and governance — original editorial content without fabricated statistics.",
};

export default function ResourcesPage() {
  return (
    <>
      <div
        className="hero"
        style={{ paddingTop: "clamp(6.5rem,12vw,8rem)", paddingBottom: "clamp(2.5rem,5vw,3.5rem)" }}
      >
        <div className="grid-lines" aria-hidden="true" />
        <div className="container">
          <span className="badge hero-label">Resources</span>
          <h1 className="hero-title" style={{ fontSize: "clamp(2rem,4vw,3rem)", maxWidth: "48rem" }}>
            Technical writing on <span className="grad-text">verifiable AI execution</span>.
          </h1>
          <p className="hero-sub">
            Original editorial content on agent security, cryptographic verification and governance —
            written by the Complytic team, without fabricated research, statistics or customer
            stories.
          </p>
        </div>
      </div>
      <div className="section" style={{ paddingTop: "1rem" }}>
        <div className="container">
          <ResourcesIndex articles={ARTICLES.map((a) => a.meta)} />
        </div>
      </div>
    </>
  );
}
