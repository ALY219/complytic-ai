import Link from "next/link";

export default function HomePage() {
  return (
<>
<div className="hero">
    <div className="grid-lines" aria-hidden={"true"}></div>
    <div className="container hero-grid">
      <div className="hero-copy">
        <span className="badge hero-label">Open-source cryptographic execution records</span>
        <h1 className="hero-title">Trust What Your <span className="grad-text">AI Agents</span> Execute.</h1>
        <p className="hero-sub">Tamper-evident execution records for AI agent database operations. Capture intended actions, generate cryptographic receipts, and independently verify execution records.</p>
        <div className="hero-actions">
          <a className="btn btn-primary btn-lg" href="https://github.com/ALY219/complytic-receipts" target="_blank" rel="noopener noreferrer">Explore GitHub
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={"2"} strokeLinecap={"round"} strokeLinejoin={"round"} aria-hidden={"true"}><path d="M7 17 17 7M8 7h9v9" /></svg></a>
          <Link href="/book-a-demo" className="btn btn-secondary btn-lg">Book a Technical Demo</Link>
        </div>
        <p className="hero-note">MIT-licensed core · Pre-alpha reference implementation · <Link href="/security">Read the public threat model</Link></p>
      </div>
      <div className="hero-visual" aria-label={"Illustrative execution receipt demonstration"}>
        <div className="receipt-card">
          <div className="receipt-head">
            <div className="receipt-dots" aria-hidden={"true"}><i></i><i></i><i></i></div>
            <span className="receipt-title">execution_receipt.json</span>
            <span className="badge badge-illustrative">Illustrative</span>
          </div>
          <div className="receipt-body">
            <div className="receipt-row">
              <span className="receipt-label">Agent identifier</span>
              <span className="mono-val">agent://ops-bot-7f3a</span>
            </div>
            <div className="receipt-row">
              <span className="receipt-label">Operation type</span>
              <span className="mono-val">database.update · accounts.balance</span>
            </div>
            <div className="receipt-row">
              <span className="receipt-label">Intent hash</span>
              <span className="mono-val"><span className="dim">sha256:</span>9f2c7a1d…e48b30aa</span>
            </div>
            <div className="receipt-row">
              <span className="receipt-label">Previous receipt hash</span>
              <span className="mono-val"><span className="dim">sha256:</span>c41b07e9…02fd15cc</span>
            </div>
            <div className="receipt-row">
              <span className="receipt-label">Signature · Ed25519</span>
              <span className="mono-val">b6e4f0d2…91ac77e0</span>
            </div>
            <div className="verify-chip pulse">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={"2.2"} strokeLinecap={"round"} strokeLinejoin={"round"} aria-hidden={"true"}><path d="M20 6 9 17l-5-5" /></svg>
              VERIFIED · SIGNATURE &amp; CHAIN INTACT
            </div>
          </div>
          <div className="chain-strip" aria-hidden={"true"}>
            <span className="chain-node">rcpt_0311</span><span className="chain-link">→</span>
            <span className="chain-node">rcpt_0312</span><span className="chain-link">→</span>
            <span className="chain-node hot">rcpt_0313</span><span className="chain-link">→</span>
            <span className="chain-node">rcpt_0314</span>
          </div>
        </div>
        <p className="form-note" style={{textAlign: "center"}}>Illustrative demonstration with simulated data — not a live customer system.</p>
      </div>
    </div>
  </div>

  
  <div className="section section-alt">
    <div className="container">
      <div className="section-head center reveal">
        <span className="eyebrow">The problem</span>
        <h2>Application logs alone are not enough.</h2>
        <p className="lead">When an autonomous agent modifies business data, the log it leaves behind is usually produced and stored by the very system you are trying to audit. Ordinary logs answer <em>what the application says happened</em> — not what you can independently prove happened.</p>
      </div>
      <div className="split reveal">
        <div className="split-col bad">
          <h3><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#EF4444" strokeWidth={"2"} strokeLinecap={"round"} aria-hidden={"true"}><path d="M6 6l12 12M18 6 6 18" /></svg>Traditional logs</h3>
          <ul>
            <li className="li-x"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={"2"} strokeLinecap={"round"}><path d="M6 6l12 12M18 6 6 18" /></svg>Often controlled by the application generating them.</li>
            <li className="li-x"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={"2"} strokeLinecap={"round"}><path d="M6 6l12 12M18 6 6 18" /></svg>Can be modified by privileged actors.</li>
            <li className="li-x"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={"2"} strokeLinecap={"round"}><path d="M6 6l12 12M18 6 6 18" /></svg>May lack independent integrity verification.</li>
          </ul>
        </div>
        <div className="split-col good">
          <h3><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#10B981" strokeWidth={"2"} strokeLinecap={"round"} strokeLinejoin={"round"} aria-hidden={"true"}><path d="M20 6 9 17l-5-5" /></svg>Cryptographic receipts</h3>
          <ul>
            <li className="li-c"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={"2"} strokeLinecap={"round"} strokeLinejoin={"round"}><path d="M20 6 9 17l-5-5" /></svg>Hash-linked records.</li>
            <li className="li-c"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={"2"} strokeLinecap={"round"} strokeLinejoin={"round"}><path d="M20 6 9 17l-5-5" /></svg>Digital signatures.</li>
            <li className="li-c"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={"2"} strokeLinecap={"round"} strokeLinejoin={"round"}><path d="M20 6 9 17l-5-5" /></svg>Independent verification.</li>
            <li className="li-c"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={"2"} strokeLinecap={"round"} strokeLinejoin={"round"}><path d="M20 6 9 17l-5-5" /></svg>Transparent verification logic.</li>
          </ul>
        </div>
      </div>
      <p className="lead reveal" style={{textAlign: "center", maxWidth: "46rem", margin: "2.5rem auto 0", fontSize: ".95rem"}}>Cryptographic receipts strengthen integrity evidence for the operations they cover — they do not prove that every action occurred, and they do not prevent all manipulation. Coverage depends on integration.</p>
    </div>
  </div>

  
  <div className="section">
    <div className="container">
      <div className="section-head center reveal">
        <span className="eyebrow">How Complytic works</span>
        <h2>A verifiable record of <span className="grad-text">AI execution</span>.</h2>
        <p className="lead">Complytic wraps supported database operations performed by AI agents and turns each one into a signed, hash-linked receipt — an execution record that a verifier can check without trusting the agent, the application, or the log file.</p>
      </div>
      <ol className="steps reveal" style={{maxWidth: "46rem", marginInline: "auto"}}>
        <li className="step"><span className="step-num" aria-hidden={"true"}></span><div><h3>Agent initiates a database operation</h3><p>An autonomous agent requests a supported write operation — an update, insert or delete — through the integration layer.</p></div></li>
        <li className="step"><span className="step-num" aria-hidden={"true"}></span><div><h3>Supported wrapper prepares an intent receipt</h3><p>Before execution, the wrapper records what is about to happen: the agent, the operation and the data involved, hashed into an intent receipt.</p></div></li>
        <li className="step"><span className="step-num" aria-hidden={"true"}></span><div><h3>Signing process generates a cryptographic signature</h3><p>The receipt is signed with the configured signing key, producing a digital signature that binds the intent to the signer.</p></div></li>
        <li className="step"><span className="step-num" aria-hidden={"true"}></span><div><h3>Receipt is linked to the previous record</h3><p>Each receipt embeds the hash of the previous receipt, forming a hash chain in which altering any record breaks the chain.</p></div></li>
        <li className="step"><span className="step-num" aria-hidden={"true"}></span><div><h3>Verification checks integrity and signatures</h3><p>A verifier — your team, an auditor or a script — recomputes hashes and checks signatures to confirm the record chain is intact.</p></div></li>
      </ol>
      <p className="lead reveal" style={{textAlign: "center", maxWidth: "44rem", margin: "2.5rem auto 0", fontSize: ".95rem"}}>Actual coverage depends on integration and supported execution paths. See the <Link href="/security">threat model</Link> for what is — and is not — covered.</p>
    </div>
  </div>

  
  <div className="section section-carbon">
    <div className="container">
      <div className="section-head reveal">
        <span className="eyebrow">Capabilities</span>
        <h2>What Complytic provides.</h2>
        <p className="lead">Complytic is a pre-alpha, MIT-licensed Python reference implementation. Current capabilities are marked <span className="badge badge-current"><span className="dot"></span>Current</span>; capabilities still being built are marked <span className="badge badge-dev"><span className="dot"></span>In development</span> or <span className="badge badge-planned"><span className="dot"></span>Planned</span>.</p>
      </div>
      <div className="grid-3 reveal">
        <div className="card"><div className="icon-tile"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={"1.8"} strokeLinecap={"round"} strokeLinejoin={"round"}><path d="M12 3l8 4v5c0 5-3.5 8-8 9-4.5-1-8-4-8-9V7l8-4Z" /><path d="m9 12 2 2 4-4" /></svg></div><span className="badge badge-current"><span className="dot"></span>Current</span><h3>Cryptographic signatures</h3><p>Receipts are signed so their origin and integrity can be checked independently of the system that produced them. Ed25519/ECDSA support depends on the actual implementation.</p></div>
        <div className="card"><div className="icon-tile"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={"1.8"} strokeLinecap={"round"}><path d="M10 13a5 5 0 0 0 7.5.5l3-3a5 5 0 0 0-7-7l-1.7 1.7" /><path d="M14 11a5 5 0 0 0-7.5-.5l-3 3a5 5 0 0 0 7 7l1.7-1.7" /></svg></div><span className="badge badge-current"><span className="dot"></span>Current</span><h3>Hash-chained receipts</h3><p>Every receipt embeds the hash of its predecessor. Tampering with an earlier record invalidates every receipt that follows it.</p></div>
        <div className="card"><div className="icon-tile"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={"1.8"} strokeLinecap={"round"} strokeLinejoin={"round"}><path d="M9 12h6M12 9v6" /><rect x={"3"} y={"4"} width="18" height="16" rx={"3"} /></svg></div><span className="badge badge-current"><span className="dot"></span>Current</span><h3>Intent and outcome records</h3><p>Receipts capture what the agent intended to do and what actually resulted, so investigations can reconstruct both plan and effect.</p></div>
        <div className="card"><div className="icon-tile"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={"1.8"} strokeLinecap={"round"}><circle cx={"11"} cy={"11"} r={"7"} /><path d="m20 20-3.5-3.5" /></svg></div><span className="badge badge-current"><span className="dot"></span>Current</span><h3>Independent verification</h3><p>Verification logic is transparent and open source. Anyone holding the receipts and the public key can verify the chain — no vendor trust required.</p></div>
        <div className="card"><div className="icon-tile"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={"1.8"} strokeLinecap={"round"} strokeLinejoin={"round"}><circle cx={"12"} cy={"12"} r={"3"} /><path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M19.1 4.9 17 7M7 17l-2.1 2.1" /></svg></div><span className="badge badge-current"><span className="dot"></span>Current</span><h3>Open-source transparency</h3><p>The entire codebase is MIT-licensed and publicly reviewable. Security decisions, limitations and the threat model are published, not hidden.</p></div>
        <div className="card"><div className="icon-tile"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={"1.8"} strokeLinecap={"round"}><ellipse cx={"12"} cy={"5.5"} rx={"8"} ry={"2.8"} /><path d="M4 5.5V18c0 1.6 3.6 2.9 8 2.9s8-1.3 8-2.9V5.5M4 11.8c0 1.6 3.6 2.9 8 2.9s8-1.3 8-2.9" /></svg></div><span className="badge badge-dev"><span className="dot"></span>In development</span><h3>Database integration reference implementation</h3><p>A wrapper-based reference integration demonstrates how supported database operations become receipts. Broader coverage is on the <Link href="/roadmap">roadmap</Link>.</p></div>
      </div>
    </div>
  </div>

  
  <div className="section">
    <div className="container">
      <div className="section-head center reveal">
        <span className="eyebrow">Use cases</span>
        <h2>Where verifiable execution records matter.</h2>
      </div>
      <div className="grid-3 reveal">
        <div className="card"><h3>AI agent database auditing</h3><p>Give every supported agent write operation a signed, hash-linked record that auditors and engineers can verify independently of application logs.</p></div>
        <div className="card"><h3>Incident investigation</h3><p>After an unexpected agent action, replay the receipt chain to reconstruct what was intended, what executed, and where the sequence diverged.</p></div>
        <div className="card"><h3>Security review preparation</h3><p>Walk into reviews with verifiable execution evidence for agent-driven database changes instead of screenshots and editable log exports.</p></div>
        <div className="card"><h3>Execution history verification</h3><p>Check at any time whether a sequence of recorded operations is still intact — verification recomputes hashes and signatures from the receipts themselves.</p></div>
        <div className="card"><h3>Vendor and agent accountability</h3><p>When third-party agents touch your data, receipts provide a shared, verifiable record of the operations they performed through supported paths.</p></div>
        <div className="card"><h3>Engineering security assessments</h3><p>Use the receipt chain and the public threat model as concrete inputs for assessments of agent architectures and database access design.</p></div>
      </div>
      <div className="center-cta reveal"><Link href="/use-cases" className="btn btn-secondary">Explore all use cases
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={"2"} strokeLinecap={"round"} strokeLinejoin={"round"} aria-hidden={"true"}><path d="M5 12h14M13 6l6 6-6 6" /></svg></Link></div>
    </div>
  </div>

  
  <div className="section section-carbon">
    <div className="container grid-2 reveal" style={{alignItems: "center"}}>
      <div>
        <span className="eyebrow">Open source</span>
        <h2 style={{fontSize: "clamp(1.8rem,3.5vw,2.5rem)", margin: ".75rem 0 1.1rem"}}>Verify the technology.<br /><span className="grad-text">Don&apos;t just trust the vendor.</span></h2>
        <p className="lead" style={{marginBottom: "1.1rem"}}>Complytic&apos;s execution receipts implementation is free, MIT-licensed and open source at <strong style={{color: "var(--alabaster)"}}>github.com/ALY219/complytic-receipts</strong>. The repository is free to explore: developers can inspect the implementation and its available functionality, read the signing and verification logic, and run it themselves — with no commitment and no paid tier required.</p>
        <p className="lead" style={{marginBottom: "1.4rem"}}>We publish our threat model and known limitations alongside the code. Transparency is not marketing here; it is how the project is built.</p>
        <div className="hero-actions" style={{marginBottom: "1.2rem"}}>
          <a className="btn btn-primary" href="https://github.com/ALY219/complytic-receipts" target="_blank" rel="noopener noreferrer">Explore the Open-Source Project</a>
          <a className="btn btn-secondary" href="https://github.com/ALY219/complytic-receipts#readme" target="_blank" rel="noopener noreferrer">Read the README</a>
        </div>
        <p className="form-note">The open-source repository and Complytic&apos;s professional services are separate offerings. Services add optional implementation assistance — they are never required to use the code.</p>
      </div>
      <div className="card" style={{padding: "0", overflow: "hidden"}}>
        <div className="code-head"><span className="code-title">complytic-receipts — quick links</span><span className="badge badge-illustrative">OSS</span></div>
        <div style={{padding: "1.3rem", display: "grid", gap: ".9rem"}}>
          <a className="btn btn-secondary btn-block btn-sm" href="https://github.com/ALY219/complytic-receipts" target="_blank" rel="noopener noreferrer">Open the repository ↗</a>
          <a className="btn btn-secondary btn-block btn-sm" href="https://github.com/ALY219/complytic-receipts#readme" target="_blank" rel="noopener noreferrer">Repository README ↗</a>
          <Link href="/security" className="btn btn-secondary btn-block btn-sm">Public threat model</Link>
          <Link href="/documentation/introduction" className="btn btn-secondary btn-block btn-sm">Documentation</Link>
        </div>
      </div>
    </div>
  </div>

  
  <div className="section">
    <div className="container">
      <div className="section-head reveal">
        <span className="eyebrow">Commercial services</span>
        <h2>Expertise around the open-source core.</h2>
        <p className="lead">The code is free. What you pay for is ours: security reviews, assessments, implementation pilots, production readiness and ongoing support — each with a defined scope.</p>
      </div>
      <div className="table-scroll reveal">
        <table className="table">
          <thead><tr><th>Package</th><th>Starting price</th><th>What you get</th><th></th></tr></thead>
          <tbody>
            <tr><td>Initial Security Review</td><td className="mono">$500 one-time</td><td>Initial architecture review of one agreed agent workflow, with a findings summary and recommended next steps.</td><td><Link href="/pricing" className="btn btn-secondary btn-sm">Details</Link></td></tr>
            <tr><td>Agent Execution Security Assessment</td><td className="mono">$1,500 one-time</td><td>Integration review, threat-model analysis, receipt-chain verification review and a remediation roadmap.</td><td><Link href="/pricing" className="btn btn-secondary btn-sm">Details</Link></td></tr>
            <tr><td>Implementation Pilot</td><td className="mono">$3,500</td><td>Fixed-scope starting package: one agent workflow, one database integration, signed receipts demonstrated end-to-end.</td><td><Link href="/pricing" className="btn btn-secondary btn-sm">Details</Link></td></tr>
            <tr><td>Advanced Integration</td><td className="mono">$6,000</td><td>Fixed-scope starting package: up to two agent workflows, signing architecture review and deployment documentation.</td><td><Link href="/pricing" className="btn btn-secondary btn-sm">Details</Link></td></tr>
            <tr><td>Production Readiness &amp; Integration</td><td className="mono">$8,000</td><td>Fixed-scope starting package: production architecture assessment, hardening recommendations and acceptance testing.</td><td><Link href="/pricing" className="btn btn-secondary btn-sm">Details</Link></td></tr>
            <tr><td>Maintenance &amp; Support</td><td className="mono">From $500/month</td><td>Defined support hours, compatibility updates and a monthly technical review. No 24/7 guarantee.</td><td><Link href="/pricing" className="btn btn-secondary btn-sm">Details</Link></td></tr>
            <tr><td>Technical Workshops</td><td className="mono">$500–$1,500</td><td>Private remote sessions on receipt architecture, agent execution security and verification walkthroughs.</td><td><Link href="/pricing" className="btn btn-secondary btn-sm">Details</Link></td></tr>
          </tbody>
        </table>
      </div>
      <p className="form-note reveal" style={{marginTop: "1rem"}}>Prices shown in USD. The $8,000 maximum applies to published project packages; custom enterprise contracts are quoted separately.</p>
    </div>
  </div>

  
  <div className="section section-alt">
    <div className="container grid-2 reveal" style={{alignItems: "center"}}>
      <div>
        <span className="eyebrow">Security &amp; limitations</span>
        <h2 style={{fontSize: "clamp(1.8rem,3.5vw,2.5rem)", margin: ".75rem 0 1.1rem"}}>Transparency is part of the architecture.</h2>
        <p className="lead" style={{marginBottom: "1.1rem"}}>A security product that hides its weaknesses is asking for blind trust. Complytic publishes its threat model, explains exactly what its receipt chain does and does not protect against, and states plainly where it is pre-alpha.</p>
        <ul className="split-list" style={{listStyle: "none", display: "grid", gap: ".7rem", marginBottom: "1.8rem"}}>
          <li className="li-c" style={{color: "var(--text2)", fontSize: ".94rem"}}><svg viewBox="0 0 24 24" fill="none" stroke="#10B981" strokeWidth={"2"} strokeLinecap={"round"} strokeLinejoin={"round"} style={{width: "17px", height: "17px", flex: "none", marginTop: ".22rem"}}><path d="M20 6 9 17l-5-5" /></svg>Public threat model covering bypass, key compromise and tampering scenarios.</li>
          <li className="li-c" style={{color: "var(--text2)", fontSize: ".94rem"}}><svg viewBox="0 0 24 24" fill="none" stroke="#10B981" strokeWidth={"2"} strokeLinecap={"round"} strokeLinejoin={"round"} style={{width: "17px", height: "17px", flex: "none", marginTop: ".22rem"}}><path d="M20 6 9 17l-5-5" /></svg>Known limitations documented: no runtime enforcement, no production-grade KMS/HSM isolation yet.</li>
          <li className="li-c" style={{color: "var(--text2)", fontSize: ".94rem"}}><svg viewBox="0 0 24 24" fill="none" stroke="#10B981" strokeWidth={"2"} strokeLinecap={"round"} strokeLinejoin={"round"} style={{width: "17px", height: "17px", flex: "none", marginTop: ".22rem"}}><path d="M20 6 9 17l-5-5" /></svg>Open verification logic you can run and review yourself.</li>
        </ul>
        <Link href="/security" className="btn btn-primary">Read the threat model</Link>
      </div>
      <div className="receipt-card">
        <div className="receipt-head"><span className="receipt-title">threat_model — current status</span><span className="badge badge-illustrative">Summary</span></div>
        <div className="receipt-body">
          <div className="receipt-row"><span className="receipt-label">Signed, hash-linked receipts</span><span className="verify-chip" style={{alignSelf: "flex-start"}}><svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={"2.2"} strokeLinecap={"round"} strokeLinejoin={"round"}><path d="M20 6 9 17l-5-5" /></svg>IMPLEMENTED — PRE-ALPHA</span></div>
          <div className="receipt-row"><span className="receipt-label">Runtime policy enforcement</span><span className="badge badge-planned" style={{alignSelf: "flex-start"}}>Planned</span></div>
          <div className="receipt-row"><span className="receipt-label">Production-grade key isolation</span><span className="badge badge-planned" style={{alignSelf: "flex-start"}}>Planned</span></div>
          <div className="receipt-row"><span className="receipt-label">Direct database bypass prevention</span><span className="badge badge-dev" style={{alignSelf: "flex-start"}}>Mitigated operationally</span></div>
          <p style={{fontSize: ".8rem", color: "var(--muted)", lineHeight: "1.6"}}>Complytic records and helps verify supported operations; it does not stop every unauthorized agent action. Route critical operations through controlled paths and restrict direct database credentials.</p>
        </div>
      </div>
    </div>
  </div>

  
  <div className="section">
    <div className="container">
      <div className="section-head center reveal">
        <span className="eyebrow">FAQ</span>
        <h2>Frequently asked questions.</h2>
      </div>
      <div className="faq-grid reveal">
        <details className="faq"><summary>What is Complytic?<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={"2"} strokeLinecap={"round"}><path d="M12 5v14M5 12h14" /></svg></summary><p className="faq-a">Complytic is an open-source Python reference implementation that creates cryptographically signed, hash-linked execution receipts for supported AI agent database operations. It is pre-alpha software with a commercial services business around it — assessments, pilots, integrations and support.</p></details>
        <details className="faq"><summary>What are cryptographic execution receipts?<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={"2"} strokeLinecap={"round"}><path d="M12 5v14M5 12h14" /></svg></summary><p className="faq-a">A receipt is a structured record of an intended operation — agent, operation, data references — bound to a digital signature and linked to the previous receipt by hash. Together the receipts form tamper-evident evidence of the sequence of supported operations, which a verifier can check independently.</p></details>
        <details className="faq"><summary>How does hash chaining work?<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={"2"} strokeLinecap={"round"}><path d="M12 5v14M5 12h14" /></svg></summary><p className="faq-a">Each receipt contains the hash of the receipt before it. Because the hash of any record changes if its content changes, modifying an earlier receipt invalidates every subsequent link. A verifier walking the chain can therefore detect where — and that a tamper attempt occurred.</p></details>
        <details className="faq"><summary>What is the difference between a receipt and a traditional log?<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={"2"} strokeLinecap={"round"}><path d="M12 5v14M5 12h14" /></svg></summary><p className="faq-a">A traditional log is typically written and stored by the application itself and offers no built-in integrity proof. A receipt is signed and hash-linked, so its integrity can be verified independently — and the verification logic is open source rather than vendor-asserted.</p></details>
        <details className="faq"><summary>Is Complytic open source?<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={"2"} strokeLinecap={"round"}><path d="M12 5v14M5 12h14" /></svg></summary><p className="faq-a">Yes. The core is MIT-licensed and publicly available. You can inspect the signing, chaining and verification code, run it yourself, and build on it under the license terms.</p></details>
        <details className="faq"><summary>Does Complytic enforce agent permissions?<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={"2"} strokeLinecap={"round"}><path d="M12 5v14M5 12h14" /></svg></summary><p className="faq-a">No. Complytic is a recording and verification system, not a policy enforcement engine. It does not block an agent from performing an action; it produces verifiable evidence of the supported operations that were executed. Runtime enforcement is a roadmap item, not a current capability.</p></details>
        <details className="faq"><summary>Does Complytic guarantee SOC 2 compliance?<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={"2"} strokeLinecap={"round"}><path d="M12 5v14M5 12h14" /></svg></summary><p className="faq-a">No. Complytic is not a certified compliance solution and does not guarantee SOC 2, ISO 42001 or EU AI Act compliance. Verifiable execution records can contribute evidence to your own audit and compliance processes, but certification depends on your organization&apos;s controls and auditors.</p></details>
        <details className="faq"><summary>Can Complytic be used with any database?<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={"2"} strokeLinecap={"round"}><path d="M12 5v14M5 12h14" /></svg></summary><p className="faq-a">Complytic currently ships as a Python reference implementation with a wrapper-based database integration. Coverage is limited to supported execution paths; supported engines and versions are documented in the repository. Additional database support is on the roadmap, and commercial engagements can extend coverage to your stack.</p></details>
        <details className="faq"><summary>Is Complytic Cloud available?<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={"2"} strokeLinecap={"round"}><path d="M12 5v14M5 12h14" /></svg></summary><p className="faq-a">Not yet. Complytic Cloud — hosted receipt storage, dashboards and organization management — is a planned future product. You can join the early-access interest list on the <Link href="/pricing">pricing page</Link>; it is not currently sold or billed.</p></details>
        <details className="faq"><summary>Can my engineering team request an implementation pilot?<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={"2"} strokeLinecap={"round"}><path d="M12 5v14M5 12h14" /></svg></summary><p className="faq-a">Yes. The Implementation Pilot ($3,500 fixed-scope starting package) covers one agreed agent workflow and one database integration in an isolated test environment, ending with verification testing and technical handover. <Link href="/book-a-demo">Book a technical demo</Link> or <Link href="/contact?type=Implementation Pilot">request a pilot</Link> to scope it.</p></details>
      </div>
    </div>
  </div>

  
  <div className="section section-alt cta-final">
    <div className="container reveal">
      <span className="eyebrow" style={{justifyContent: "center"}}>Get started</span>
      <h2>Make AI execution <span className="grad-text">verifiable</span>.</h2>
      <p className="lead">Start with the open-source core, or talk to us about an assessment, a pilot or production readiness for your agent architecture.</p>
      <div className="hero-actions">
        <a className="btn btn-primary btn-lg" href="https://github.com/ALY219/complytic-receipts" target="_blank" rel="noopener noreferrer">Explore the Open-Source Project</a>
        <Link href="/contact?type=Implementation Pilot" className="btn btn-secondary btn-lg">Discuss an Implementation</Link>
      </div>
    </div>
  </div>
</>
  );
}
