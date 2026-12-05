import Link from "next/link";

export default function DocIntroductionPage() {
  return (
<>
<h1>Introduction</h1>
            <span className="badge badge-current"><span className="dot"></span>Current</span>
            <p>Complytic is a free, MIT-licensed Python reference implementation that generates <strong>cryptographically signed, hash-linked execution receipts</strong> for supported AI agent database operations. It gives engineering and security teams a transparent way to create — and independently verify — records of what their agents actually did.</p>
            <h2 id="who-is-it-for">Who it&apos;s for</h2>
            <p>Complytic is built for teams deploying autonomous agents that modify important business data: engineering leaders who need evidence rather than assurances, security teams preparing for reviews, and platform engineers wiring up agent infrastructure.</p>
            <h2 id="what-it-is-not">What it is not</h2>
            <p>Complytic is <strong>pre-alpha</strong> software. It does not enforce policies, does not stop unauthorized agent actions, and does not yet protect signing keys with production-grade isolation. It records and helps verify supported operations — nothing more, and nothing less.</p>
            <div className="callout">Read the <Link href="/security">threat model</Link> before relying on receipts in any production design. Coverage ends at the boundary of supported execution paths.</div>
            <h2 id="how-to-use-these-docs">How to use these docs</h2>
            <p>Start with <Link href="/documentation/installation">Installation</Link> and the <Link href="/documentation/quick-start">Quick Start</Link>, then read <Link href="/documentation/hash-chaining">Hash Chaining</Link> and <Link href="/documentation/verification">Verification</Link> to understand the guarantees — and their limits — before integrating.</p>
</>
  );
}
