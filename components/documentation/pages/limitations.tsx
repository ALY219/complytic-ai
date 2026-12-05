export default function DocLimitationsPage() {
  return (
<>
<h1>Limitations</h1>
            <span className="badge badge-current"><span className="dot"></span>Current</span>
            <p>This page exists so you never have to discover Complytic&apos;s limits the hard way. It is a first-class part of the documentation, not a footnote.</p>
            <h2 id="hard-limits">Hard limits</h2>
            <ul>
              <li>No runtime enforcement — receipts record and help verify; they do not stop actions.</li>
              <li>Coverage ends at supported execution paths; bypassed operations are invisible to the chain.</li>
              <li>No production-grade key isolation yet — key custody is entirely your environment&apos;s responsibility.</li>
              <li>Pre-alpha software — expect breaking changes; do not treat it as independently audited.</li>
            </ul>
            <h2 id="evidence-limits">Evidence limits</h2>
            <ul>
              <li>Receipts prove the integrity of recorded operations, not the completeness of coverage.</li>
              <li>Truncation of the newest records is harder to detect than mid-chain edits; export chain heads regularly.</li>
              <li>Receipt timestamps inherit your hosts&apos; clock quality.</li>
            </ul>
            <p>Design with these limits in mind, and the receipts you do hold will be worth exactly what you expect them to be.</p>
</>
  );
}
