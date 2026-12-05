import Link from "next/link";

export default function DocQuickStartPage() {
  return (
<>
<h1>Quick Start</h1>
            <span className="badge badge-draft">Draft — verify against repository</span>
            <p>This walkthrough shows the conceptual flow: wrap a supported database operation, generate a signed receipt, and verify the chain. Function and configuration names below are illustrative — use the API documented in the repository source.</p>
            <h2 id="1-configure">1. Configure signing</h2>
            <div className="codeblock"><div className="code-head"><span className="code-title">config — illustrative</span><button className="copy-btn" data-copy><svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={"2"} strokeLinecap={"round"}><rect x={"9"} y={"9"} width="11" height="11" rx={"2"} /><path d="M5 15V5a2 2 0 0 1 2-2h10" /></svg>Copy</button></div>
<pre><code>{`<span class="c"># Signing configuration — field names to be verified in the repo.</span>
signing:
  algorithm: ed25519        <span class="c"># where supported by the implementation</span>
  key_source: env           <span class="c"># key material supplied via environment</span>
  key_id: signer-dev-01`}</code></pre></div>
            <h2 id="2-generate-a-receipt">2. Generate a receipt</h2>
            <p>Route a supported operation through the wrapper. The wrapper records the intent, signs it, and links it to the previous receipt before the operation executes.</p>
            <h2 id="3-verify">3. Verify</h2>
            <p>Run the verification tooling from the repository over your receipt store. An intact chain reports signature and linkage success for every record; any modification reports failure at the first affected link.</p>
            <div className="callout">The <Link href="/how-it-works">interactive chain demo</Link> shows visually what verification detects.</div>
</>
  );
}
