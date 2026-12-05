import Link from "next/link";

export default function DocHashChainingPage() {
  return (
<>
<h1>Hash Chaining</h1>
            <span className="badge badge-current"><span className="dot"></span>Current</span>
            <p>Hash chaining is the mechanism that makes the receipt sequence tamper-evident. Each receipt embeds the hash of the previous receipt; each hash covers the full content of the record it names.</p>
            <h2 id="how-it-works">How it works</h2>
            <ul>
              <li>Receipt <em>N</em> contains <span className="inline-code">prev_receipt_hash = H(receipt N−1)</span>.</li>
              <li>Changing any byte of receipt <em>N−1</em> changes its hash, so receipt <em>N</em> no longer links.</li>
              <li>Verification walks the chain and reports failure at the first link that no longer matches.</li>
            </ul>
            <h2 id="what-chaining-proves">What chaining proves — and what it doesn&apos;t</h2>
            <p>Chaining proves that the recorded sequence is internally consistent and unchanged since creation — for the receipts you hold. It does not prove completeness: records that were never created (bypassed operations) leave no gap a verifier can see, and truncating the newest records is harder to detect than editing old ones. See <Link href="/documentation/limitations">Limitations</Link>.</p>
            <div className="callout">Try it: the <Link href="/how-it-works">interactive demonstration</Link> computes real SHA-256 hashes in your browser as you tamper with receipts.</div>
</>
  );
}
