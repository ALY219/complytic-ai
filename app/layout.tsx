
import type { Metadata } from "next";
import Link from "next/link";
import { Inter, JetBrains_Mono, Space_Grotesk } from "next/font/google";
import "./globals.css";
import Header from "@/components/navigation/Header";
import Footer from "@/components/layout/Footer";
import Reveal from "@/components/ui/Reveal";
import CopyHandler from "@/components/ui/CopyHandler";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Complytic — Trust What Your AI Agents Execute",
    absolute: "Complytic — Trust What Your AI Agents Execute",
  },
  description:
    "Tamper-evident execution records for AI agent database operations. Open-source core, paid security assessments and implementation services.",
  openGraph: {
    type: "website",
    siteName: "Complytic",
    title: "Complytic — Trust What Your AI Agents Execute",
    description:
      "Cryptographic proof for AI agent execution. Verify what your AI agents executed — through signed, hash-linked receipts, not just application logs.",
    url: SITE_URL,
  },
  twitter: {
    card: "summary",
    title: "Complytic — Trust What Your AI Agents Execute",
    description:
      "Cryptographic proof for AI agent execution. Open-source, MIT-licensed core.",
  },
  icons: { icon: "/icons/favicon.png" },
  robots: { index: true, follow: true },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: "Complytic",
  applicationCategory: "DeveloperApplication",
  operatingSystem: "Cross-platform (Python)",
  description:
    "Open-source Python reference implementation that generates cryptographically signed, hash-linked execution receipts for AI agent database operations.",
  license: "https://opensource.org/licenses/MIT",
  author: { "@type": "Organization", name: "Complytic" },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${inter.variable} ${jetbrainsMono.variable}`}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body>
        <Link className="skip-link" href="#main">
          Skip to content
        </Link>
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <Reveal />
        <CopyHandler />
      </body>
    </html>
  );
}
