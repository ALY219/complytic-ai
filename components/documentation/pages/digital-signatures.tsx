import Link from "next/link";

export default function DocDigitalSignaturesPage() {
  return (
<>
<h1>Digital Signatures</h1>
            <span className="badge badge-current"><span className="dot"></span>Current</span>
            <p>Signatures make a receipt attributable. Where supported by the actual implementation, Complytic signs receipts using <strong>Ed25519 or ECDSA</strong>; the algorithm in use must be verified in the repository for your deployment.</p>
            <h2 id="what-a-signature-guarantees">What a signature guarantees</h2>
            <ul>
              <li><strong>Integrity</strong> — the signed content has not changed since signing.</li>
              <li><strong>Attribution</strong> — the holder of the signing key created (or approved) the record.</li>
              <li><strong>Non-repudiation</strong> — within the strength of the algorithm and the protection of the key.</li>
            </ul>
            <h2 id="the-key-is-the-trust">The key is the trust</h2>
            <p>A signature is only as trustworthy as the custody of its key. If signing credentials are exposed, fraudulent receipts can be produced. The reference implementation relies on operator-managed keys; <strong>production-grade KMS/HSM isolation is not yet established</strong> — see <Link href="/documentation/key-management">Key Management</Link>.</p>
</>
  );
}
