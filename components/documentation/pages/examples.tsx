import Link from "next/link";

export default function DocExamplesPage() {
  return (
<>
<h1>Examples</h1>
            <span className="badge badge-draft">Draft — verify against repository</span>
            <p>The repository is the source of runnable examples. This page describes the example patterns to look for and what each demonstrates.</p>
            <h2 id="example-patterns">Example patterns</h2>
            <ul>
              <li><strong>Single wrapped operation</strong> — the minimal loop: agent operation → intent receipt → signature → verification. Start here.</li>
              <li><strong>Sequence with chaining</strong> — several operations in order, showing <span className="inline-code">prev_receipt_hash</span> linkage across the series.</li>
              <li><strong>Tamper detection</strong> — a deliberately modified receipt and the resulting verification failure report.</li>
              <li><strong>Fail-mode behavior</strong> — what happens when the signing process is unavailable, under your chosen configuration.</li>
            </ul>
            <h2 id="running-them">Running them</h2>
            <p>Run examples with throwaway keys in an isolated environment. If an example&apos;s behavior differs from this documentation, the source code is authoritative — and please <Link href="/contact?type=Open-source / Technical Question">tell us</Link>.</p>
</>
  );
}
