import Link from "next/link";

export default function DocExecutionReceiptsPage() {
  return (
<>
<h1>Execution Receipts</h1>
            <span className="badge badge-current"><span className="dot"></span>Current</span>
            <p>An execution receipt is a signed, structured record of a supported AI agent database operation. Receipts exist to answer one question verifiably: <strong>what did this agent cause to happen?</strong></p>
            <h2 id="properties">Properties</h2>
            <ul>
              <li><strong>Signed</strong> — a digital signature binds the receipt content to a signing key, so content cannot change without detection.</li>
              <li><strong>Hash-linked</strong> — each receipt references the hash of its predecessor, making the sequence tamper-evident.</li>
              <li><strong>Scoped</strong> — receipts cover operations flowing through supported wrappers; anything outside those paths is out of scope.</li>
            </ul>
            <h2 id="lifecycle">Lifecycle</h2>
            <p>A receipt is created before (intent) or around (outcome) the operation it describes, appended to the chain, and stored in your receipt store. From that point it is immutable evidence: verification either passes or names the link where it fails.</p>
            <h2 id="retention">Retention</h2>
            <p>You own retention. Store receipts in append-oriented storage with restricted write access, and export chain heads periodically — see <Link href="/documentation/limitations">Limitations</Link> for why truncation matters.</p>
</>
  );
}
