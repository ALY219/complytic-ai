import Link from "next/link";

export default function DocDatabaseWrappersPage() {
  return (
<>
<h1>Database Wrappers</h1>
            <span className="badge badge-current"><span className="dot"></span>Current</span>
            <p>Database wrappers are the integration surface of Complytic. A supported wrapper sits between an AI agent and the database: when the agent performs a supported operation through it, the wrapper produces receipts around the execution.</p>
            <h2 id="how-wrapping-works">How wrapping works</h2>
            <ul>
              <li>The agent issues a supported write operation through the wrapper.</li>
              <li>The wrapper captures the intent (agent, operation, data references) and triggers signing.</li>
              <li>The receipt is linked to the chain; the operation proceeds per your configured behavior.</li>
              <li>Where supported, an outcome receipt records the result.</li>
            </ul>
            <h2 id="coverage-is-path-dependent">Coverage is path-dependent</h2>
            <p>Receipts exist only for operations that flow through a supported wrapper. An operation issued with independent database credentials never touches the wrapper and is never recorded — the central bypass risk described in the <Link href="/documentation/threat-model">threat model</Link>.</p>
            <div className="callout warn">Design your environment so that agents have no reachable direct path to the database. The wrapper model depends on it.</div>
</>
  );
}
