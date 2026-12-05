export default function DocVerificationPage() {
  return (
<>
<h1>Verification</h1>
            <span className="badge badge-current"><span className="dot"></span>Current</span>
            <p>Verification is the act of checking a receipt chain: recomputing hashes, confirming links and validating signatures. It requires only the receipts and the public verification key — never the signing key.</p>
            <h2 id="what-verification-checks">What verification checks</h2>
            <ol>
              <li>Each receipt&apos;s signature is valid for its content and key.</li>
              <li>Each receipt&apos;s <span className="inline-code">prev_receipt_hash</span> matches the hash of its predecessor.</li>
              <li>The chain has no unexpected gaps or reorderings.</li>
            </ol>
            <h2 id="failure-modes">Failure modes</h2>
            <p>Verification reports the first failing record. A signature failure means content changed or the signer differs; a link failure means an earlier record was modified. Either way, treat the chain from that point as unproven and investigate.</p>
            <h2 id="operationalizing">Operationalizing</h2>
            <p>Schedule verification — a chain that is never checked protects nothing. Alert on failures and on receipt gaps. The verification tooling in the repository is the reference for implementing your own checks.</p>
</>
  );
}
