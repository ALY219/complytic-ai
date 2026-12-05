
"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { SITE_CONFIG } from "@/lib/utils";

const NAV_LINKS = [
  { href: "/product", label: "Product", match: "/product" },
  { href: "/use-cases", label: "Solutions", match: "/use-cases" },
  { href: "/security", label: "Security", match: "/security" },
  { href: "/documentation", label: "Documentation", match: "/documentation" },
  { href: "/pricing", label: "Pricing", match: "/pricing" },
  { href: "/resources", label: "Resources", match: "/resources" },
];

export default function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    if (!open) return;

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };

    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <>
      <header className={`site-header${scrolled ? " scrolled" : ""}`}>
        <div className="nav-inner">
          <Link href="/" className="brand" aria-label="Complytic home">
            <Image
              src="/images/logo-icon.png"
              alt="Complytic logo"
              width={32}
              height={32}
              priority
            />
            <span className="wordmark">COMPLYTIC</span>
          </Link>

          <nav aria-label="Primary">
            <ul className="nav-links">
              {NAV_LINKS.map((l) => (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    className={
                      pathname === l.match || pathname.startsWith(l.match + "/")
                        ? "active"
                        : pathname === "/how-it-works" &&
                            l.match === "/product"
                          ? "active"
                          : undefined
                    }
                  >
                    {l.label}
                  </Link>
                </li>
              ))}

              <li>
                <a
                  href={SITE_CONFIG.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Open Source ↗
                </a>
              </li>
            </ul>
          </nav>

          <div className="nav-cta">
            <a
              className="gh"
              href={SITE_CONFIG.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Complytic on GitHub"
            >
              <svg
                width="17"
                height="17"
                viewBox="0 0 24 24"
                fill="currentColor"
                aria-hidden="true"
              >
                <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.11.79-.25.79-.56 0-.27-.01-1.17-.02-2.12-3.2.7-3.88-1.36-3.88-1.36-.52-1.33-1.28-1.68-1.28-1.68-1.04-.71.08-.7.08-.7 1.15.08 1.76 1.18 1.76 1.18 1.03 1.75 2.69 1.25 3.34.95.1-.74.4-1.25.72-1.54-2.55-.29-5.24-1.28-5.24-5.68 0-1.26.45-2.28 1.18-3.09-.12-.29-.51-1.46.11-3.05 0 0 .96-.31 3.16 1.18a11 11 0 0 1 5.76 0c2.2-1.49 3.16-1.18 3.16-1.18.62 1.59.23 2.76.11 3.05.74.81 1.18 1.83 1.18 3.09 0 4.41-2.69 5.38-5.26 5.66.41.35.78 1.05.78 2.12 0 1.53-.01 2.76-.01 3.14 0 .31.21.67.8.56A10.52 10.52 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z" />
              </svg>
              <span>GitHub</span>
            </a>

            <Link className="btn btn-primary btn-sm" href="/book-a-demo">
              Book a Demo
            </Link>

            <button
              className="menu-btn"
              aria-expanded={open}
              aria-controls="mobileMenu"
              aria-label="Toggle navigation menu"
              onClick={() => setOpen((v) => !v)}
            >
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                aria-hidden="true"
              >
                <path d="M4 7h16M4 12h16M4 17h16" />
              </svg>
            </button>
          </div>
        </div>
      </header>

      <div className={`mobile-menu${open ? " open" : ""}`} id="mobileMenu">
        <div className="mobile-col">
          <h4>Product</h4>
          <Link href="/product">Product</Link>
          <Link href="/how-it-works">How It Works</Link>
          <Link href="/security">Security &amp; Threat Model</Link>
          <Link href="/roadmap">Roadmap</Link>
        </div>

        <div className="mobile-col">
          <h4>Solutions</h4>
          <Link href="/use-cases">Use Cases</Link>
          <Link href="/services">Services</Link>
          <Link href="/pricing">Pricing</Link>
          <Link href="/book-a-demo">Book a Demo</Link>
        </div>

        <div className="mobile-col">
          <h4>Open source</h4>
          <Link href="/documentation">Documentation</Link>
          <Link href="/resources">Resources</Link>
          <a
            href={SITE_CONFIG.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            GitHub Repository ↗
          </a>
        </div>

        <div className="mobile-col">
          <h4>Company</h4>
          <Link href="/about">About</Link>
          <Link href="/contact">Contact</Link>
        </div>

        <div className="mobile-actions">
          <Link className="btn btn-primary" href="/book-a-demo">
            Book a Demo
          </Link>
          <Link className="btn btn-secondary" href="/contact">
            Contact Sales
          </Link>
        </div>
      </div>
    </>
  );
}
