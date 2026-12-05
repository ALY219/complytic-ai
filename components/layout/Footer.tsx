
import Image from "next/image";
import Link from "next/link";
import NewsletterForm from "@/components/forms/NewsletterForm";
import { SITE_CONFIG } from "@/lib/utils";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="foot-grid">
          <div className="foot-brand">
            <Link href="/" className="brand" aria-label="Complytic home">
              <Image
                src="/images/logo-icon.png"
                alt="Complytic logo"
                width={34}
                height={34}
              />
              <span className="wordmark">COMPLYTIC</span>
            </Link>

            <p>
              Cryptographic proof for AI agent execution. Open-source core,
              commercial security services, and a planned hosted platform.
            </p>

            <NewsletterForm />

            <p className="foot-note">
              Product milestones only. Unsubscribe anytime. We never share your email.
            </p>
          </div>

          <div className="foot-col">
            <h4>Product</h4>
            <Link href="/product">Product</Link>
            <Link href="/how-it-works">How It Works</Link>
            <Link href="/security">Security &amp; Threat Model</Link>
            <Link href="/roadmap">Roadmap</Link>
            <Link href="/pricing">Pricing</Link>
          </div>

          <div className="foot-col">
            <h4>Solutions</h4>
            <Link href="/use-cases">Use Cases</Link>
            <Link href="/services">Services</Link>
            <Link href="/book-a-demo">Book a Demo</Link>
            <Link href="/contact">Contact</Link>
          </div>

          <div className="foot-col">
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
            <Link href="/documentation/threat-model">Threat Model</Link>
            <Link href="/security-disclosure">Disclosure Policy</Link>
          </div>

          <div className="foot-col">
            <h4>Legal</h4>
            <Link href="/privacy-policy">Privacy Policy</Link>
            <Link href="/terms">Terms of Service</Link>
            <Link href="/security-disclosure">Security Disclosure</Link>
            <Link href="/acceptable-use">Acceptable Use Policy</Link>
          </div>
        </div>

        <div className="foot-bottom">
          <span>
            © {new Date().getFullYear()} Complytic. Open-source core under the MIT license.
          </span>
          <span>
            Demonstrations on this site are illustrative and use simulated data.
          </span>
        </div>
      </div>
    </footer>
  );
}
