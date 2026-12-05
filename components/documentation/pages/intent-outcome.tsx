export default function DocIntentOutcomePage() {
  return (
<>
<h1>Intent &amp; Outcome Records</h1>
            <span className="badge badge-current"><span className="dot"></span>Current</span>
            <p>Complytic distinguishes between what an agent <strong>intended</strong> to do and what <strong>actually resulted</strong>. Both matter during audits and investigations.</p>
            <h2 id="intent-receipts">Intent receipts</h2>
            <p>Created before execution. An intent receipt captures the agent identity, the operation type and the data references involved, hashed and signed. If an operation never executes, its intent receipt still exists — useful when investigating why.</p>
            <h2 id="outcome-receipts">Outcome receipts</h2>
            <p>Created after execution, where the integration supports it: success or failure, and the affected records. Outcome receipts link back to the intent that preceded them, so the plan and the effect can be compared.</p>
            <h2 id="why-it-matters">Why it matters</h2>
            <p>Intent-only systems cannot show divergence between declared and actual behavior. Outcome-only systems cannot show what was attempted. The pair — where supported — is what makes an execution record trustworthy for investigations.</p>
</>
  );
}
