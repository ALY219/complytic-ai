import Link from "next/link";
import ThreatFilter from "@/components/ui/ThreatFilter";

export default function SecurityPage() {
  return (
<>
<div className="hero" style={{paddingTop: "clamp(7rem,13vw,9rem)"}}>
    <div className="grid-lines" aria-hidden={"true"}></div>
    <div className="container">
      <span className="badge hero-label">Security &amp; threat model</span>
      <h1 className="hero-title" style={{fontSize: "clamp(2.2rem,4.6vw,3.4rem)", maxWidth: "54rem"}}>A security product that documents <span className="grad-text">its own limits</span>.</h1>
      <p className="hero-sub">Complytic&apos;s threat model is public, versioned and honest. We describe exactly what the receipt chain protects, what it does not, and which mitigations remain your responsibility.</p>
      <div className="hero-actions">
        <a className="btn btn-primary btn-lg" href="#security-threats">Jump to threat model</a>
        <Link href="/security-disclosure" className="btn btn-secondary btn-lg">Report a vulnerability</Link>
      </div>
    </div>
  </div>

  <div className="section" style={{paddingTop: "0"}}>
    <div className="container grid-2 reveal" style={{alignItems: "start", gap: "clamp(2rem,4vw,3.5rem)"}}>
      <div className="prose" style={{maxWidth: "none"}}>
        <h2 style={{marginTop: "0"}}>Security philosophy</h2>
        <p>Complytic exists because trust should be verifiable. That principle applies to us, too: our cryptographic design, our code and our limitations are all public. We would rather lose a deal to honest documentation than win one on exaggerated claims.</p>
        <p>We treat the receipt chain as <strong>evidence infrastructure</strong>. Evidence that is incomplete must be labeled incomplete; evidence that can be bypassed must say where. Anything else would undermine the exact trust Complytic is built to create.</p>
        <h2>Cryptographic architecture</h2>
        <p>Receipts are signed with the algorithms supported by the actual implementation — <strong>Ed25519/ECDSA where available</strong> — and linked by SHA-256-family hashes into an append-oriented chain. Signing keys are configured by you; verification requires only the public key and the receipts.</p>
        <p>The verification logic is open source: it recomputes hashes, walks the chain and validates signatures. Anyone can run it, review it, or reimplement it.</p>
        <h2>Key-management architecture</h2>
        <p>In the current reference implementation, signing keys are managed by the operator&apos;s environment. <strong>Production-grade key isolation — KMS/HSM-backed signing, key rotation policy, hardware protection — is not yet established</strong> and is a roadmap priority. Until then, treat key custody as the weakest link and protect signing credentials accordingly.</p>
      </div>
      <div>
        <div className="receipt-card">
          <div className="receipt-head"><span className="receipt-title">crypto — at a glance</span><span className="badge badge-illustrative">Summary</span></div>
          <div className="receipt-body">
            <div className="receipt-row"><span className="receipt-label">Signing algorithms</span><span className="mono-val">Ed25519 / ECDSA — where supported</span></div>
            <div className="receipt-row"><span className="receipt-label">Chain linkage</span><span className="mono-val">SHA-256-family hash of previous receipt</span></div>
            <div className="receipt-row"><span className="receipt-label">Key isolation</span><span className="badge badge-planned" style={{alignSelf: "flex-start"}}>KMS/HSM — planned</span></div>
            <div className="receipt-row"><span className="receipt-label">Independent audit</span><span className="badge badge-dev" style={{alignSelf: "flex-start"}}>Not yet performed</span></div>
            <div className="receipt-row"><span className="receipt-label">Verification logic</span><span className="mono-val">Open source — MIT</span></div>
          </div>
        </div>
        <p className="form-note">Exact algorithm support must be verified against the repository for your deployment.</p>
      </div>
    </div>
  </div>

  <div className="section section-carbon" id="security-threats">
    <div className="container">
      <div className="section-head reveal"><span className="eyebrow">Threat model</span><h2>What could go wrong — and what to do about it.</h2>
      <p className="lead">Select a category to filter. Each threat lists the risk, the current protection level and the mitigation we recommend. This table is informational; it is not a substitute for your own risk assessment.</p></div>
      <ThreatFilter />
    </div>
  </div>

  <div className="section">
    <div className="container">
      <div className="section-head reveal"><span className="eyebrow">Honest limits</span><h2>Current security limitations.</h2></div>
      <div className="grid-2 reveal">
        <div className="split-col bad" style={{borderColor: "var(--border)"}}>
          <h3><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#F59E0B" strokeWidth={"2"} strokeLinecap={"round"}><path d="M12 8v5M12 16.5v.5M10.3 3.9 2.5 17a2 2 0 0 0 1.7 3h15.6a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0Z" /></svg>True today</h3>
          <ul>
            <li className="li-x"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={"2"} strokeLinecap={"round"}><path d="M6 6l12 12M18 6 6 18" /></svg>Pre-alpha software — not independently audited, certified or production-hardened.</li>
            <li className="li-x"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={"2"} strokeLinecap={"round"}><path d="M6 6l12 12M18 6 6 18" /></svg>No runtime enforcement — receipts record, they do not stop.</li>
            <li className="li-x"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={"2"} strokeLinecap={"round"}><path d="M6 6l12 12M18 6 6 18" /></svg>No production-grade KMS/HSM key isolation yet.</li>
            <li className="li-x"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={"2"} strokeLinecap={"round"}><path d="M6 6l12 12M18 6 6 18" /></svg>Direct database bypass is not technically prevented.</li>
          </ul>
        </div>
        <div className="split-col good">
          <h3><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#38BDF8" strokeWidth={"2"} strokeLinecap={"round"}><circle cx={"12"} cy={"12"} r={"9"} /><path d="M12 8v4M12 16h.01" /></svg>Planned improvements</h3>
          <ul>
            <li className="li-c"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={"2"} strokeLinecap={"round"} strokeLinejoin={"round"}><path d="M20 6 9 17l-5-5" /></svg>Isolated, hardened signing infrastructure.</li>
            <li className="li-c"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={"2"} strokeLinecap={"round"} strokeLinejoin={"round"}><path d="M20 6 9 17l-5-5" /></svg>Configurable fail-closed behavior across integrations.</li>
            <li className="li-c"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={"2"} strokeLinecap={"round"} strokeLinejoin={"round"}><path d="M20 6 9 17l-5-5" /></svg>Broader integration coverage to shrink bypass surface.</li>
            <li className="li-c"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={"2"} strokeLinecap={"round"} strokeLinejoin={"round"}><path d="M20 6 9 17l-5-5" /></svg>Stronger chain anchoring and retention tooling.</li>
          </ul>
        </div>
      </div>
    </div>
  </div>

  <div className="section section-alt">
    <div className="container grid-2 reveal" style={{alignItems: "center"}}>
      <div className="prose" style={{maxWidth: "none"}}>
        <h2 style={{marginTop: "0"}}>Responsible vulnerability disclosure</h2>
        <p>We welcome security research on Complytic. If you believe you have found a vulnerability, please report it privately rather than opening a public issue.</p>
        <p>Send details through the security contact published in the repository&apos;s <span className="inline-code">SECURITY.md</span>, including reproduction steps and affected components. We commit to acknowledging reports promptly, working with you on a fix, and publicly crediting researchers once the issue is resolved — coordinated disclosure, no legal threats.</p>
        <p>Please do not test against systems you do not own or operate.</p>
      </div>
      <div className="card">
        <h3 style={{marginBottom: "1rem"}}>Disclosure principles</h3>
        <ul style={{listStyle: "none", display: "grid", gap: ".75rem"}}>
          <li className="li-c" style={{color: "var(--text2)", fontSize: ".92rem"}}><svg viewBox="0 0 24 24" fill="none" stroke="#10B981" strokeWidth={"2"} strokeLinecap={"round"} strokeLinejoin={"round"} style={{width: "16px", height: "16px", flex: "none", marginTop: ".25rem"}}><path d="M20 6 9 17l-5-5" /></svg>Private reporting first, public credit after resolution.</li>
          <li className="li-c" style={{color: "var(--text2)", fontSize: ".92rem"}}><svg viewBox="0 0 24 24" fill="none" stroke="#10B981" strokeWidth={"2"} strokeLinecap={"round"} strokeLinejoin={"round"} style={{width: "16px", height: "16px", flex: "none", marginTop: ".25rem"}}><path d="M20 6 9 17l-5-5" /></svg>No action against good-faith research within scope.</li>
          <li className="li-c" style={{color: "var(--text2)", fontSize: ".92rem"}}><svg viewBox="0 0 24 24" fill="none" stroke="#10B981" strokeWidth={"2"} strokeLinecap={"round"} strokeLinejoin={"round"} style={{width: "16px", height: "16px", flex: "none", marginTop: ".25rem"}}><path d="M20 6 9 17l-5-5" /></svg>Findings reflected honestly in the public threat model.</li>
        </ul>
        <p style={{fontSize: ".82rem", color: "var(--muted)", marginTop: "1.2rem"}}>The canonical reporting channel is defined in the repository&apos;s SECURITY.md file.</p>
      </div>
    </div>
  </div>
</>
  );
}
