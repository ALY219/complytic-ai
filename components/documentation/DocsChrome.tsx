"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

/* Documentation chrome: search box, mobile toggle, sidebar links and the
   docs-main wrapper. Children (the active article) are passed through. */

export interface DocLink {
  slug: string;
  title: string;
  group: string;
  searchText: string;
}

export default function DocsChrome({ docs, children }: { docs: DocLink[]; children: React.ReactNode }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");

  const q = query.trim().toLowerCase();
  const groups: { name: string; items: DocLink[] }[] = [];
  for (const d of docs) {
    let g = groups.find((x) => x.name === d.group);
    if (!g) {
      g = { name: d.group, items: [] };
      groups.push(g);
    }
    g.items.push(d);
  }

  return (
    <>
      <div className="search-box" style={{ maxWidth: "520px" }}>
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7" /><path d="m20 20-3.5-3.5" /></svg>
        <input
          type="search"
          placeholder="Search documentation…"
          aria-label="Search documentation"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
      </div>
      <button
        className="docs-mobile-toggle"
        aria-expanded={open}
        aria-controls="docsSidebar"
        onClick={() => setOpen((v) => !v)}
      >
        Documentation sections
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true"><path d="M6 9l6 6 6-6" /></svg>
      </button>
      <div className="docs-layout">
        <aside className={`docs-sidebar${open ? " open" : ""}`} id="docsSidebar" aria-label="Documentation navigation">
          {groups.map((g) => {
            const items = g.items.filter(
              (d) => !q || (d.title + " " + d.searchText).toLowerCase().includes(q),
            );
            if (items.length === 0) return null;
            return (
              <div className="docs-group" key={g.name}>
                <h4>{g.name}</h4>
                {items.map((d) => (
                  <Link
                    key={d.slug}
                    href={`/documentation/${d.slug}`}
                    className={`docs-link${pathname === `/documentation/${d.slug}` ? " active" : ""}`}
                    onClick={() => setOpen(false)}
                  >
                    {d.title}
                  </Link>
                ))}
              </div>
            );
          })}
        </aside>
        <div className="docs-main">{children}</div>
        <DocsToc />
      </div>
    </>
  );
}

/* "On this page" table of contents — scans headings of the active article. */
function DocsToc() {
  const pathname = usePathname();
  const [items, setItems] = useState<{ id: string; text: string; level: number }[]>([]);

  useEffect(() => {
    const main = document.querySelector(".docs-main .doc-page");
    if (!main) return;
    const heads = Array.from(main.querySelectorAll("h2[id], h3[id]"));
    setItems(
      heads.map((h) => ({
        id: h.id,
        text: h.textContent ?? "",
        level: h.tagName === "H3" ? 3 : 2,
      })),
    );
  }, [pathname]);

  if (items.length === 0) return null;
  return (
    <aside className="docs-toc" aria-label="Table of contents">
      <h4>On this page</h4>
      <nav>
        {items.map((i) => (
          <a key={i.id} className="toc-link" href={`#${i.id}`} style={{ paddingLeft: i.level === 3 ? "1.7rem" : ".9rem" }}>
            {i.text}
          </a>
        ))}
      </nav>
    </aside>
  );
}
