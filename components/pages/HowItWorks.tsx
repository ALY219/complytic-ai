import Link from "next/link";
import ChainDemo from "@/components/ui/ChainDemo";

export default function HowItWorksPage() {
  return (
<>
<div className="hero" style={{paddingTop: "clamp(7rem,13vw,9rem)"}}>
    <div className="grid-lines" aria-hidden={"true"}></div>
    <div className="container">
      <span className="badge hero-label">How it works</span>
      <h1 className="hero-title" style={{fontSize: "clamp(2.2rem,4.6vw,3.4rem)", maxWidth: "52rem"}}>From agent action to <span className="grad-text">verifiable record</span>.</h1>
      <p className="hero-sub">Seven steps take a database operation from an autonomous agent to a signed receipt whose integrity anyone can verify. No proprietary verifier, no trust in the producing system.</p>
    </div>
  </div>

  <div className="section" style={{paddingTop: "0"}}>
    <div className="container">
      <div className="flow reveal" style={{maxWidth: "600px"}}>
        <div className="flow-node">AI Agent</div>
        <div className="flow-arrow"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={"2"} strokeLinecap={"round"} strokeLinejoin={"round"}><path d="M12 5v14M6 13l6 6 6-6" /></svg></div>
        <div className="flow-node">Supported Database Wrapper</div>
        <div className="flow-arrow"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={"2"} strokeLinecap={"round"} strokeLinejoin={"round"}><path d="M12 5v14M6 13l6 6 6-6" /></svg></div>
        <div className="flow-node">Intent Receipt</div>
        <div className="flow-arrow"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={"2"} strokeLinecap={"round"} strokeLinejoin={"round"}><path d="M12 5v14M6 13l6 6 6-6" /></svg></div>
        <div className="flow-node">Signing Process</div>
        <div className="flow-arrow"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={"2"} strokeLinecap={"round"} strokeLinejoin={"round"}><path d="M12 5v14M6 13l6 6 6-6" /></svg></div>
        <div className="flow-node">Hash-Linked Receipt Chain</div>
        <div className="flow-arrow"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={"2"} strokeLinecap={"round"} strokeLinejoin={"round"}><path d="M12 5v14M6 13l6 6 6-6" /></svg></div>
        <div className="flow-node">Verification Process</div>
        <div className="flow-arrow"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={"2"} strokeLinecap={"round"} strokeLinejoin={"round"}><path d="M12 5v14M6 13l6 6 6-6" /></svg></div>
        <div className="flow-node" style={{borderColor: "rgba(16,185,129,.5)", background: "linear-gradient(180deg,rgba(16,185,129,.08),#0E1218)"}}>Verifiable Execution Record</div>
      </div>
    </div>
  </div>

  <div className="section section-carbon">
    <div className="container">
      <div className="section-head reveal"><span className="eyebrow">Step by step</span><h2>What happens at each stage.</h2></div>
      <ol className="steps reveal" style={{maxWidth: "48rem", marginInline: "auto"}}>
        <li className="step"><span className="step-num"></span><div><h3>AI Agent</h3><p>An autonomous agent decides to modify data — update a balance, insert a record, delete a row — as part of its workflow.</p></div></li>
        <li className="step"><span className="step-num"></span><div><h3>Supported database wrapper</h3><p>The operation passes through a Complytic-supported wrapper instead of reaching the database directly. Operations performed outside supported paths are not recorded.</p></div></li>
        <li className="step"><span className="step-num"></span><div><h3>Intent receipt</h3><p>The wrapper captures the operation&apos;s intent — agent identity, operation type, data references — and hashes it into an intent receipt before execution proceeds.</p></div></li>
        <li className="step"><span className="step-num"></span><div><h3>Signing process</h3><p>The receipt is signed with the configured signing key. The signature binds the exact receipt content to the key holder, so it cannot be altered without detection.</p></div></li>
        <li className="step"><span className="step-num"></span><div><h3>Hash-linked receipt chain</h3><p>The new receipt stores the hash of the previous receipt. Over time this builds an append-oriented chain of operations — an execution history with built-in tamper evidence.</p></div></li>
        <li className="step"><span className="step-num"></span><div><h3>Verification process</h3><p>A verifier recomputes each hash, checks the links and validates the signatures. Intact chains pass; any modification of receipt content or ordering breaks verification at that point.</p></div></li>
        <li className="step"><span className="step-num"></span><div><h3>Verifiable execution record</h3><p>The result is evidence: a sequence of operations your team, your auditors or your incident responders can independently confirm — for the operations the chain covers.</p></div></li>
      </ol>
    </div>
  </div>

  <div className="section">
    <div className="container grid-2 reveal" style={{alignItems: "start"}}>
      <div>
        <div className="section-head" style={{marginBottom: "1.5rem"}}><span className="eyebrow">Receipt anatomy</span><h2 style={{fontSize: "clamp(1.5rem,2.8vw,2rem)"}}>An illustrative receipt.</h2>
        <p className="lead">Field names are illustrative — the authoritative structure is defined by the source code in the repository.</p></div>
        <p className="lead" style={{fontSize: ".95rem"}}>A receipt binds together the who, the what and the where-in-the-chain. The <span className="inline-code">intent_hash</span> ties the record to the declared operation, <span className="inline-code">prev_receipt_hash</span> ties it to the preceding record, and the signature ties both to a key.</p>
      </div>
      <div className="codeblock">
        <div className="code-head"><span className="code-title">receipt.json — illustrative values</span><button className="copy-btn" data-copy><svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={"2"} strokeLinecap={"round"}><rect x={"9"} y={"9"} width="11" height="11" rx={"2"} /><path d="M5 15V5a2 2 0 0 1 2-2h10" /></svg>Copy</button></div>
        <pre><code>{`{
  <span class="k">"receipt_id"</span>: <span class="s">"rcpt_01jd8k3m9x2v"</span>,
  <span class="k">"timestamp"</span>: <span class="s">"2026-01-15T09:32:11.482Z"</span>,
  <span class="k">"agent_id"</span>: <span class="s">"agent://recon-agent-01"</span>,
  <span class="k">"operation"</span>: <span class="s">"database.update"</span>,
  <span class="k">"intent_hash"</span>: <span class="s">"sha256:3f9ac1b7…e5d20418"</span>,
  <span class="k">"prev_receipt_hash"</span>: <span class="s">"sha256:a41c09f2…77bb903e"</span>,
  <span class="k">"signature"</span>: {
    <span class="k">"algorithm"</span>: <span class="s">"Ed25519"</span>,
    <span class="k">"key_id"</span>: <span class="s">"signer-prod-01"</span>,
    <span class="k">"value"</span>: <span class="s">"b6e4f0d2…91ac77e0"</span>
  }
}`}</code></pre>
      </div>
    </div>
  </div>

  <div className="section section-alt">
    <div className="container">
      <div className="section-head center reveal"><span className="eyebrow">Interactive demonstration</span><h2>Watch a tamper attempt break the chain.</h2>
      <p className="lead">Change the content of one receipt below and watch verification fail from that point forward. This is a conceptual demonstration running real SHA-256 hashing in your browser — not a live cryptographic verification service.</p></div>
      <ChainDemo />
    </div>
  </div>

  <div className="section cta-final" style={{paddingTop: "clamp(3rem,6vw,4.5rem)"}}>
    <div className="container reveal">
      <h2 style={{fontSize: "clamp(1.7rem,3.5vw,2.5rem)", marginBottom: "1rem"}}>See it against your own workflows.</h2>
      <div className="hero-actions" style={{justifyContent: "center"}}>
        <Link href="/book-a-demo" className="btn btn-primary btn-lg">Book a Technical Demo</Link>
        <Link href="/documentation/quick-start" className="btn btn-secondary btn-lg">Read the Quick Start</Link>
      </div>
    </div>
  </div>
</>
  );
}
