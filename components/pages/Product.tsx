import Link from "next/link";

export default function ProductPage() {
  return (
<>
<div className="hero" style={{paddingTop: "clamp(7rem,13vw,9rem)"}}>
    <div className="grid-lines" aria-hidden={"true"}></div>
    <div className="container">
      <span className="badge hero-label">Product</span>
      <h1 className="hero-title" style={{fontSize: "clamp(2.2rem,4.6vw,3.4rem)", maxWidth: "52rem"}}>Cryptographic Proof for <span className="grad-text">AI Agent Execution</span>.</h1>
      <p className="hero-sub">Complytic turns supported AI agent database operations into signed, hash-linked execution receipts — records your team can verify independently, without trusting the agent, the application or the log store.</p>
      <div className="hero-actions">
        <Link href="/documentation/introduction" className="btn btn-primary btn-lg">Read the Documentation</Link>
        <a className="btn btn-secondary btn-lg" href="https://github.com/ALY219/complytic-receipts" target="_blank" rel="noopener noreferrer">Explore GitHub</a>
      </div>
    </div>
  </div>

  <div className="section" style={{paddingTop: "0"}}>
    <div className="container">
      <div className="section-head reveal"><span className="eyebrow">Overview</span><h2>What Complytic is.</h2></div>
      <div className="grid-2 reveal" style={{alignItems: "start"}}>
        <div className="prose" style={{maxWidth: "none"}}>
          <p>Complytic is a free, MIT-licensed Python reference implementation with a focused purpose: create cryptographically signed, hash-linked execution receipts for the database operations your AI agents perform through supported integration paths.</p>
          <p>Each receipt captures the intent behind an operation and, where supported, its outcome. Receipts are signed with configured keys and chained together by hash, so the resulting sequence is tamper-evident: change any record and every later link fails verification.</p>
          <p>Verification is independent by design. Anyone with the receipts and the public verification key can check signatures and recompute the chain using transparent, open-source logic — no proprietary tooling, no vendor trust required.</p>
          <p><strong>Complytic is not a runtime enforcement engine.</strong> It records and helps verify what happened; it does not stop unauthorized actions, and it does not replace database access controls. Its value is evidence, not prevention.</p>
        </div>
        <div className="card" style={{position: "sticky", top: "96px"}}>
          <span className="badge badge-current"><span className="dot"></span>Current status</span>
          <h3 style={{marginTop: "1rem"}}>Pre-alpha reference implementation</h3>
          <p style={{marginBottom: "1.2rem"}}>Complytic generates signed, hash-linked execution receipts for supported operations. It does not yet provide runtime enforcement, production-grade key isolation, or protection against every direct database bypass.</p>
          <ul style={{listStyle: "none", display: "grid", gap: ".65rem"}}>
            <li className="li-c" style={{color: "var(--text2)", fontSize: ".9rem"}}><svg viewBox="0 0 24 24" fill="none" stroke="#10B981" strokeWidth={"2"} strokeLinecap={"round"} strokeLinejoin={"round"} style={{width: "16px", height: "16px", flex: "none", marginTop: ".25rem"}}><path d="M20 6 9 17l-5-5" /></svg>Signed, hash-linked receipt generation</li>
            <li className="li-c" style={{color: "var(--text2)", fontSize: ".9rem"}}><svg viewBox="0 0 24 24" fill="none" stroke="#10B981" strokeWidth={"2"} strokeLinecap={"round"} strokeLinejoin={"round"} style={{width: "16px", height: "16px", flex: "none", marginTop: ".25rem"}}><path d="M20 6 9 17l-5-5" /></svg>Intent and outcome receipt concepts</li>
            <li className="li-c" style={{color: "var(--text2)", fontSize: ".9rem"}}><svg viewBox="0 0 24 24" fill="none" stroke="#10B981" strokeWidth={"2"} strokeLinecap={"round"} strokeLinejoin={"round"} style={{width: "16px", height: "16px", flex: "none", marginTop: ".25rem"}}><path d="M20 6 9 17l-5-5" /></svg>Open-source verification tooling</li>
          </ul>
          <p style={{fontSize: ".8rem", color: "var(--muted)", marginTop: "1.2rem"}}>Capabilities must be verified against the repository before being relied upon in production designs.</p>
        </div>
      </div>
    </div>
  </div>

  <div className="section section-carbon">
    <div className="container">
      <div className="section-head reveal"><span className="eyebrow">Core concepts</span><h2>Why execution receipts matter.</h2>
      <p className="lead">An autonomous agent that writes to your database is a new class of insider: fast, tireless and only as trustworthy as its tooling. Receipts give that activity a memory you can audit.</p></div>
      <div className="grid-3 reveal">
        <div className="card"><div className="icon-tile"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={"1.8"} strokeLinecap={"round"} strokeLinejoin={"round"}><path d="M12 3v18M5 8l7-5 7 5M5 16l7 5 7-5" /></svg></div><h3>Intent receipts</h3><p>Recorded before execution: which agent, which operation, which data references. The intent is hashed and signed, binding the agent to a declared action prior to its execution.</p></div>
        <div className="card"><div className="icon-tile"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={"1.8"} strokeLinecap={"round"} strokeLinejoin={"round"}><path d="M12 3v18M5 8l7 5 7-5M5 16l7 5 7-5" transform={"scale(1,-1) translate(0,-24)"} /></svg></div><h3>Outcome receipts</h3><p>Recorded after execution where supported: what actually happened — success, failure, affected records — linked to the intent that preceded it.</p></div>
        <div className="card"><div className="icon-tile"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={"1.8"} strokeLinecap={"round"} strokeLinejoin={"round"}><path d="M15 7h3a3 3 0 0 1 3 3v4a3 3 0 0 1-3 3h-3M9 17H6a3 3 0 0 1-3-3v-4a3 3 0 0 1 3-3h3M8 12h8" /></svg></div><h3>Hash-chain architecture</h3><p>Every receipt embeds the hash of its predecessor. The chain is append-oriented: rewriting history breaks verification at the first modified link, exactly as the <Link href="/how-it-works">interactive demo</Link> shows.</p></div>
        <div className="card"><div className="icon-tile"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={"1.8"} strokeLinecap={"round"} strokeLinejoin={"round"}><rect x={"4"} y={"10"} width="16" height="11" rx={"2.5"} /><path d="M8 10V7a4 4 0 0 1 8 0v3" /></svg></div><h3>Digital signatures</h3><p>Receipts are signed using the algorithms supported by the implementation (Ed25519/ECDSA where available). Signatures bind receipt content to a signing key you control.</p></div>
        <div className="card"><div className="icon-tile"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={"1.8"} strokeLinecap={"round"}><circle cx={"11"} cy={"11"} r={"7"} /><path d="m20 20-3.5-3.5M8.5 11l1.8 1.8 3.2-3.6" /></svg></div><h3>Independent verification</h3><p>Verification recomputes hashes and checks signatures using published, open-source logic. Your auditors can run it themselves — the strongest kind of trust is the kind you can reproduce.</p></div>
        <div className="card"><div className="icon-tile"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={"1.8"} strokeLinecap={"round"}><path d="M4 6h16M4 12h16M4 18h10" /></svg></div><h3>Transparent coverage</h3><p>Receipts cover operations that flow through supported wrappers. Operations outside those paths are not recorded — a limitation we document rather than obscure.</p></div>
      </div>
    </div>
  </div>

  <div className="section">
    <div className="container">
      <div className="section-head center reveal"><span className="eyebrow">Architecture</span><h2>Integration architecture.</h2>
      <p className="lead">A conceptual view of how agent operations become verifiable receipts. The reference implementation follows this pattern; concrete components are documented in the repository.</p></div>
      <div className="flow reveal" style={{maxWidth: "640px"}}>
        <div className="flow-node">AI Agent<small>autonomous workflow performing database writes</small></div>
        <div className="flow-arrow"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={"2"} strokeLinecap={"round"} strokeLinejoin={"round"}><path d="M12 5v14M6 13l6 6 6-6" /></svg></div>
        <div className="flow-node">Supported Database Wrapper<small>intercepts supported operations</small></div>
        <div className="flow-arrow"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={"2"} strokeLinecap={"round"} strokeLinejoin={"round"}><path d="M12 5v14M6 13l6 6 6-6" /></svg></div>
        <div className="flow-node">Intent Receipt<small>agent · operation · data references → hash</small></div>
        <div className="flow-arrow"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={"2"} strokeLinecap={"round"} strokeLinejoin={"round"}><path d="M12 5v14M6 13l6 6 6-6" /></svg></div>
        <div className="flow-node">Signing Process<small>signature binds the receipt to a key</small></div>
        <div className="flow-arrow"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={"2"} strokeLinecap={"round"} strokeLinejoin={"round"}><path d="M12 5v14M6 13l6 6 6-6" /></svg></div>
        <div className="flow-node">Hash-Linked Receipt Chain<small>prev_hash links each record to its predecessor</small></div>
        <div className="flow-arrow"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={"2"} strokeLinecap={"round"} strokeLinejoin={"round"}><path d="M12 5v14M6 13l6 6 6-6" /></svg></div>
        <div className="flow-node">Verification<small>signatures + chain integrity recomputed independently</small></div>
      </div>
      <p className="form-note reveal" style={{textAlign: "center", maxWidth: "42rem", margin: "1.75rem auto 0"}}>Conceptual diagram. Operations outside supported wrapper paths are not recorded; direct database credentials bypass the chain entirely.</p>
    </div>
  </div>

  <div className="section section-carbon">
    <div className="container">
      <div className="section-head reveal"><span className="eyebrow">Open source &amp; services</span><h2>Two separate offerings, one clear boundary.</h2>
      <p className="lead">The execution receipts implementation is open source and free to explore; the commercial services are optional professional help around it. Neither requires the other.</p></div>
      <div className="split reveal">
        <div className="split-col good">
          <h3><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#10B981" strokeWidth={"2"} strokeLinecap={"round"} strokeLinejoin={"round"}><path d="M20 6 9 17l-5-5" /></svg>The open-source repository — free</h3>
          <ul>
            <li className="li-c"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={"2"} strokeLinecap={"round"} strokeLinejoin={"round"}><path d="M20 6 9 17l-5-5" /></svg>Public and MIT-licensed at github.com/ALY219/complytic-receipts.</li>
            <li className="li-c"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={"2"} strokeLinecap={"round"} strokeLinejoin={"round"}><path d="M20 6 9 17l-5-5" /></svg>Free to explore, inspect and use — no purchase, registration or engagement required.</li>
            <li className="li-c"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={"2"} strokeLinecap={"round"} strokeLinejoin={"round"}><path d="M20 6 9 17l-5-5" /></svg>Developers can examine the implementation and its available functionality directly in the source code.</li>
            <li className="li-c"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={"2"} strokeLinecap={"round"} strokeLinejoin={"round"}><path d="M20 6 9 17l-5-5" /></svg>The repository&apos;s README is the entry point for setup and usage.</li>
            <li className="li-c"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={"2"} strokeLinecap={"round"} strokeLinejoin={"round"}><path d="M20 6 9 17l-5-5" /></svg>What the repository provides is defined by its actual source code — capabilities are verified there, not on this website.</li>
          </ul>
        </div>
        <div className="split-col" style={{background: "var(--carbon)"}}>
          <h3><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#2DD4BF" strokeWidth={"2"} strokeLinecap={"round"} strokeLinejoin={"round"}><path d="M17 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" /><circle cx={"9.5"} cy={"7"} r={"3.5"} /><path d="M22 21v-2a4 4 0 0 0-3-3.9M16 3.1a4 4 0 0 1 0 7.8" /></svg>Professional services — optional</h3>
          <ul>
            <li className="li-c"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={"2"} strokeLinecap={"round"} strokeLinejoin={"round"}><path d="M20 6 9 17l-5-5" /></svg>Implementation assistance, security assessments, integrations, technical workshops and support — each with a defined scope.</li>
            <li className="li-c"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={"2"} strokeLinecap={"round"} strokeLinejoin={"round"}><path d="M20 6 9 17l-5-5" /></svg>A separate offering: buying services is never a requirement for using the open-source repository.</li>
            <li className="li-c"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={"2"} strokeLinecap={"round"} strokeLinejoin={"round"}><path d="M20 6 9 17l-5-5" /></svg>Paid engagements do not unlock hidden repository features — the code is complete as published.</li>
            <li className="li-c"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={"2"} strokeLinecap={"round"} strokeLinejoin={"round"}><path d="M20 6 9 17l-5-5" /></svg>Scope boundaries and exclusions are stated per package on the <Link href="/services">services page</Link>.</li>
          </ul>
        </div>
      </div>
    </div>
  </div>

  <div className="section section-alt">
    <div className="container">
      <div className="section-head reveal"><span className="eyebrow">Status</span><h2>Current capabilities and known limitations.</h2></div>
      <div className="split reveal">
        <div className="split-col good">
          <h3><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#10B981" strokeWidth={"2"} strokeLinecap={"round"} strokeLinejoin={"round"}><path d="M20 6 9 17l-5-5" /></svg>Current capabilities</h3>
          <ul>
            <li className="li-c"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={"2"} strokeLinecap={"round"} strokeLinejoin={"round"}><path d="M20 6 9 17l-5-5" /></svg>Python reference implementation, MIT-licensed.</li>
            <li className="li-c"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={"2"} strokeLinecap={"round"} strokeLinejoin={"round"}><path d="M20 6 9 17l-5-5" /></svg>Generation of signed execution receipts for supported operations.</li>
            <li className="li-c"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={"2"} strokeLinecap={"round"} strokeLinejoin={"round"}><path d="M20 6 9 17l-5-5" /></svg>Hash-linked receipt records (chain construction).</li>
            <li className="li-c"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={"2"} strokeLinecap={"round"} strokeLinejoin={"round"}><path d="M20 6 9 17l-5-5" /></svg>Intent and outcome receipt concepts.</li>
            <li className="li-c"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={"2"} strokeLinecap={"round"} strokeLinejoin={"round"}><path d="M20 6 9 17l-5-5" /></svg>Verification tooling, according to actual repository capabilities.</li>
          </ul>
        </div>
        <div className="split-col bad">
          <h3><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#F59E0B" strokeWidth={"2"} strokeLinecap={"round"}><path d="M12 8v5M12 16.5v.5M10.3 3.9 2.5 17a2 2 0 0 0 1.7 3h15.6a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0Z" /></svg>Known limitations</h3>
          <ul>
            <li className="li-x"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={"2"} strokeLinecap={"round"}><path d="M6 6l12 12M18 6 6 18" /></svg>No comprehensive runtime enforcement of agent behavior.</li>
            <li className="li-x"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={"2"} strokeLinecap={"round"}><path d="M6 6l12 12M18 6 6 18" /></svg>No production-grade signing-key isolation (KMS/HSM) yet.</li>
            <li className="li-x"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={"2"} strokeLinecap={"round"}><path d="M6 6l12 12M18 6 6 18" /></svg>Does not prevent direct database bypass outside supported wrappers.</li>
            <li className="li-x"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={"2"} strokeLinecap={"round"}><path d="M6 6l12 12M18 6 6 18" /></svg>Coverage limited to supported execution paths and integrations.</li>
            <li className="li-x"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={"2"} strokeLinecap={"round"}><path d="M6 6l12 12M18 6 6 18" /></svg>Pre-alpha software — not independently audited or certified.</li>
          </ul>
        </div>
      </div>
      <div className="center-cta reveal">
        <Link href="/roadmap" className="btn btn-primary btn-lg">See the Roadmap</Link>
        <a className="btn btn-secondary btn-lg" href="https://github.com/ALY219/complytic-receipts" target="_blank" rel="noopener noreferrer" style={{marginLeft: ".9rem"}}>Explore GitHub</a>
      </div>
    </div>
  </div>
</>
  );
}
