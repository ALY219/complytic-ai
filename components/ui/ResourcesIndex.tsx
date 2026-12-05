"use client";

import { useState } from "react";
import Link from "next/link";

/* Resources index: category chips + text search over the article list. */

export interface ArticleCard {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  categoryLabel: string;
  readMinutes: number;
}

const CATEGORIES = [
  { id: "all", label: "All" },
  { id: "ai-agent-security", label: "AI Agent Security" },
  { id: "cryptographic-verification", label: "Cryptographic Verification" },
  { id: "ai-governance", label: "AI Governance" },
  { id: "engineering-tutorials", label: "Engineering Tutorials" },
  { id: "security-research", label: "Security Research" },
];

export default function ResourcesIndex({ articles }: { articles: ArticleCard[] }) {
  const [filter, setFilter] = useState("all");
  const [query, setQuery] = useState("");

  const visible = articles.filter((a) => {
    const okCat = filter === "all" || a.category === filter;
    const hay = (a.title + " " + a.excerpt).toLowerCase();
    return okCat && (!query || hay.includes(query.toLowerCase()));
  });

  return (
    <>
      <div className="chip-row" id="resChips" role="group" aria-label="Filter articles by category">
        {CATEGORIES.map((c) => (
          <button key={c.id} className={`chip${filter === c.id ? " active" : ""}`} onClick={() => setFilter(c.id)}>
            {c.label}
          </button>
        ))}
      </div>
      <div className="search-box" style={{ maxWidth: "480px" }}>
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7" /><path d="m20 20-3.5-3.5" /></svg>
        <input
          type="search"
          placeholder="Search articles…"
          aria-label="Search articles"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
      </div>
      <div className="res-grid" id="resGrid" style={{ marginTop: "2.5rem" }}>
        {visible.map((a) => (
          <Link key={a.slug} className="res-card" href={`/resources/${a.slug}`}>
            <h3>{a.title}</h3>
            <p>{a.excerpt}</p>
            <div className="res-meta">
              <span>{a.categoryLabel}</span>
              <span>·</span>
              <span>{a.readMinutes} min read</span>
            </div>
          </Link>
        ))}
      </div>
      {visible.length === 0 && (
        <p className="lead" style={{ textAlign: "center", padding: "3rem 0" }}>
          No articles match your search.
        </p>
      )}
    </>
  );
}
