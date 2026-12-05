import Link from "next/link";

export default function DocTroubleshootingPage() {
  return (
<>
<h1>Troubleshooting</h1>
            <span className="badge badge-draft">Draft — verify against repository</span>
            <h2 id="verification-fails-at-one-record">Verification fails at one record</h2>
            <p>A valid signature but broken link means a predecessor was modified; a broken signature means content changed or an unexpected signer produced the record. Locate the first failure, preserve the surrounding receipts, and treat the chain from that point as unproven.</p>
            <h2 id="receipts-have-gaps">Receipts have gaps</h2>
            <p>Gaps usually mean operations bypassed the wrapper, or the signing service was unavailable. Audit database access paths and check signing-service health for the gap window.</p>
            <h2 id="signing-errors">Signing errors</h2>
            <p>Most signing failures are key configuration problems: wrong key material, algorithm mismatch with the implementation&apos;s supported set, or missing permissions. Validate configuration against the repository examples with a throwaway key first.</p>
            <h2 id="still-stuck">Still stuck</h2>
            <p>Search the repository issues, then <Link href="/contact?type=Open-source / Technical Question">ask us directly</Link> — technical questions about the open-source core are welcome.</p>
</>
  );
}
