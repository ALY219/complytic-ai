import Link from "next/link";

export default function DocThreatModelPage() {
  return (
<>
<h1>Threat Model</h1>
            <span className="badge badge-current"><span className="dot"></span>Current</span>
            <p>Complytic publishes its threat model because a verification product that hides its weaknesses is asking for blind trust. The full, current model lives with the repository; the summary below covers the major threat classes.</p>
            <h2 id="threat-classes">Threat classes</h2>
            <ul>
              <li><strong>Direct database bypass</strong> — agents with independent credentials act outside the wrapper; no receipts are produced. Not prevented technically.</li>
              <li><strong>Signing key compromise</strong> — exposed keys enable fraudulent receipts. Production-grade KMS/HSM isolation is not yet established.</li>
              <li><strong>Signing-service availability</strong> — outages create receipt gaps; fail-open/fail-closed behavior must be chosen deliberately.</li>
              <li><strong>Stored-receipt tampering</strong> — modification is detectable by verification; truncation of recent records is harder to detect.</li>
            </ul>
            <h2 id="assumptions">Assumptions</h2>
            <p>The model assumes honest operators of the verification tooling, clock discipline on receipt-producing hosts, and that agents cannot access signing keys. Break an assumption and the corresponding guarantee weakens — the repository documentation states how.</p>
            <div className="callout">The interactive version with mitigations per threat is on the <Link href="/security">Security &amp; Threat Model page</Link>.</div>
</>
  );
}
