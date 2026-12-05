import Link from "next/link";

export default function UseCasesPage() {
  return (
<>
<div className="hero" style={{paddingTop: "clamp(7rem,13vw,9rem)"}}>
    <div className="grid-lines" aria-hidden={"true"}></div>
    <div className="container">
      <span className="badge hero-label">Solutions</span>
      <h1 className="hero-title" style={{fontSize: "clamp(2.2rem,4.6vw,3.4rem)", maxWidth: "52rem"}}>Where verifiable execution <span className="grad-text">changes the conversation</span>.</h1>
      <p className="hero-sub">Across industries, the same question keeps appearing: an AI agent modified important data — can you prove what it did? These are the situations where cryptographic receipts help, and where they still need complementary infrastructure.</p>
    </div>
  </div>

  <div className="section" style={{paddingTop: "0"}}>
    <div className="container">
      <div className="cards reveal">
        <div className="card">
          <div className="icon-tile"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={"1.8"} strokeLinecap={"round"}><circle cx={"12"} cy={"12"} r={"3"} /><path d="M12 2v4M12 18v4M2 12h4M18 12h4M4.9 4.9l2.8 2.8M16.3 16.3l2.8 2.8M19.1 4.9l-2.8 2.8M7.7 16.3l-2.8 2.8" /></svg></div>
          <h3>AI agent auditability</h3>
          <p><strong>Problem.</strong> Autonomous agents write to production systems faster than any human reviewer can watch.</p>
          <p><strong>Why logs fall short.</strong> Agent activity logs are typically produced by the agent framework itself and are editable by anyone with access.</p>
          <p><strong>How receipts help.</strong> Every supported database operation becomes a signed, hash-linked record that a reviewer can verify independently.</p>
          <p><strong>Complytic today.</strong> Receipt generation and verification for supported wrapper paths, via the Python reference implementation.</p>
          <p><strong>Still needed.</strong> Coverage of non-supported execution paths and complementary network/session auditing for full assurance.</p>
        </div>
        <div className="card">
          <div className="icon-tile"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={"1.8"} strokeLinecap={"round"} strokeLinejoin={"round"}><path d="M3 17l5-6 4 3 6-8 3 4" /><path d="M3 21h18" /></svg></div>
          <h3>Financial and transaction workflows</h3>
          <p><strong>Problem.</strong> Agents that touch ledgers, payments or risk data operate where the cost of an unexplained change is highest.</p>
          <p><strong>Why logs fall short.</strong> Transaction logs answer &quot;what does the system say happened&quot; — a privileged insider or compromised agent can alter that narrative.</p>
          <p><strong>How receipts help.</strong> Signed, hash-linked records of supported operations provide tamper-evident sequence evidence for investigations and reviews.</p>
          <p><strong>Complytic today.</strong> Receipt evidence for supported operations — a contribution to your audit evidence, not a certification.</p>
          <p><strong>Still needed.</strong> Your existing transaction controls, reconciliation processes and regulatory reporting infrastructure.</p>
        </div>
        <div className="card">
          <div className="icon-tile"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={"1.8"} strokeLinecap={"round"} strokeLinejoin={"round"}><path d="M12 21s-7-4.6-9.5-9A5.4 5.4 0 0 1 12 6.3 5.4 5.4 0 0 1 21.5 12C19 16.4 12 21 12 21Z" /></svg></div>
          <h3>Healthcare data operations</h3>
          <p><strong>Problem.</strong> Agent-driven changes to patient-adjacent records raise questions about who changed what, when and why.</p>
          <p><strong>Why logs fall short.</strong> Application-level logs rarely provide integrity guarantees an independent reviewer can trust.</p>
          <p><strong>How receipts help.</strong> Cryptographic records of supported operations strengthen the audit trail around sensitive data workflows.</p>
          <p><strong>Complytic today.</strong> Receipt evidence only — Complytic makes no compliance claims and does not replace HIPAA-relevant controls.</p>
          <p><strong>Still needed.</strong> Access controls, consent management and the compliance program your regulator expects.</p>
        </div>
        <div className="card">
          <div className="icon-tile"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={"1.8"} strokeLinecap={"round"} strokeLinejoin={"round"}><path d="M12 3l8 4v5c0 5-3.5 8-8 9-4.5-1-8-4-8-9V7l8-4Z" /></svg></div>
          <h3>Insurance claims processing</h3>
          <p><strong>Problem.</strong> Automated claim decisions and adjustments need a defensible record of what the automation actually did.</p>
          <p><strong>Why logs fall short.</strong> Disputes require evidence that survives scrutiny — an editable log is a weak witness.</p>
          <p><strong>How receipts help.</strong> Hash-chained receipts let you demonstrate that a recorded sequence of supported operations has not been rewritten.</p>
          <p><strong>Complytic today.</strong> Receipt generation and verification through supported integrations.</p>
          <p><strong>Still needed.</strong> Claims-system-specific integrations and your adjudication and dispute processes.</p>
        </div>
        <div className="card">
          <div className="icon-tile"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={"1.8"} strokeLinecap={"round"}><ellipse cx={"12"} cy={"5.5"} rx={"8"} ry={"2.8"} /><path d="M4 5.5V18c0 1.6 3.6 2.9 8 2.9s8-1.3 8-2.9V5.5M4 11.8c0 1.6 3.6 2.9 8 2.9s8-1.3 8-2.9" /></svg></div>
          <h3>Enterprise database operations</h3>
          <p><strong>Problem.</strong> Multiple agents, services and people write to shared databases; attributing changes accurately is chronically hard.</p>
          <p><strong>Why logs fall short.</strong> Shared log infrastructure is a single point of silent modification.</p>
          <p><strong>How receipts help.</strong> Per-operation signed receipts with agent identity create an attributable, tamper-evident history for supported paths.</p>
          <p><strong>Complytic today.</strong> Wrapper-based reference integration; broader engine coverage is on the <Link href="/roadmap">roadmap</Link>.</p>
          <p><strong>Still needed.</strong> Key management hardening and operational deployment support — available through <Link href="/services">commercial engagements</Link>.</p>
        </div>
        <div className="card">
          <div className="icon-tile"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={"1.8"} strokeLinecap={"round"} strokeLinejoin={"round"}><circle cx={"11"} cy={"11"} r={"7"} /><path d="m20 20-3.5-3.5M8.5 11h5M11 8.5v5" /></svg></div>
          <h3>AI incident investigation</h3>
          <p><strong>Problem.</strong> After an agent misbehaves, teams reconstruct events from logs that may themselves be incomplete or altered.</p>
          <p><strong>Why logs fall short.</strong> If the investigating party cannot verify log integrity, findings are contestable.</p>
          <p><strong>How receipts help.</strong> Verification pinpoints the first link where the chain breaks — evidence of where and that tampering or divergence occurred.</p>
          <p><strong>Complytic today.</strong> Receipt chain verification tooling from the repository.</p>
          <p><strong>Still needed.</strong> Forensic process, privileged-access management and root-cause tooling around the receipts.</p>
        </div>
        <div className="card">
          <div className="icon-tile"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={"1.8"} strokeLinecap={"round"} strokeLinejoin={"round"}><path d="M17 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" /><circle cx={"9.5"} cy={"7"} r={"3.5"} /><path d="M22 21v-2a4 4 0 0 0-3-3.9M16 3.1a4 4 0 0 1 0 7.8" /></svg></div>
          <h3>Vendor due diligence</h3>
          <p><strong>Problem.</strong> Third-party agents touch your data; their promises are only as good as their evidence.</p>
          <p><strong>Why logs fall short.</strong> Vendor-supplied logs are the vendor&apos;s own narrative — hard to verify from the outside.</p>
          <p><strong>How receipts help.</strong> Receipts give both parties a shared, verifiable record of the supported operations the vendor&apos;s agents performed.</p>
          <p><strong>Complytic today.</strong> The verification tooling is open source — your team can check evidence without trusting the vendor.</p>
          <p><strong>Still needed.</strong> Contractual agreements covering receipt production, retention and handover.</p>
        </div>
      </div>
      <div className="cta-final section-tight reveal" style={{textAlign: "center"}}>
        <h2 style={{fontSize: "clamp(1.7rem,3.5vw,2.4rem)", marginBottom: "1rem"}}>Have a use case we didn&apos;t cover?</h2>
        <p className="lead" style={{maxWidth: "36rem", margin: "0 auto 1.8rem"}}>Tell us what your agents do and where the evidence gap is. We&apos;ll tell you honestly whether Complytic fits today.</p>
        <Link href="/contact?type=General Inquiry" className="btn btn-primary btn-lg">Discuss Your Use Case</Link>
      </div>
    </div>
  </div>
</>
  );
}
