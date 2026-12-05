import Link from "next/link";

export default function DocSigningArchitecturePage() {
  return (
<>
<h1>Signing Architecture</h1>
            <span className="badge badge-current"><span className="dot"></span>Current</span>
            <p>Signing turns a plain record into evidence. Complytic&apos;s signing architecture is deliberately small: capture the receipt content, hash it, sign it with the configured key, and attach the signature and key identity.</p>
            <h2 id="components">Components</h2>
            <ul>
              <li><strong>Receipt builder</strong> — assembles the structured record and computes its hash.</li>
              <li><strong>Signer</strong> — applies the configured signing algorithm (Ed25519/ECDSA where supported) to produce the signature.</li>
              <li><strong>Chain link</strong> — embeds the previous receipt&apos;s hash before signing, so the link itself is covered by the signature.</li>
              <li><strong>Key source</strong> — where key material comes from; operator-managed in the reference implementation.</li>
            </ul>
            <h2 id="design-constraints">Design constraints</h2>
            <p>The signing path must be available whenever supported operations execute, or receipts will have gaps. Decide fail-closed or fail-open behavior explicitly per workflow, and monitor the signing service — see <Link href="/documentation/threat-model">Threat Model</Link>.</p>
</>
  );
}
