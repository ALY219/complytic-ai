import Link from "next/link";

export default function DocFirstReceiptPage() {
  return (
<>
<h1>First Receipt</h1>
            <span className="badge badge-draft">Draft — verify against repository</span>
            <p>Your first receipt proves the full loop works: intent captured, signature created, chain linked. Use a scratch environment and throwaway keys — not production credentials.</p>
            <h2 id="what-to-expect">What to expect</h2>
            <p>A receipt is a structured record (see the <Link href="/how-it-works">receipt anatomy</Link>) containing at minimum the agent identifier, operation type, intent hash, previous receipt hash and signature metadata. Its exact fields are defined by the source code.</p>
            <h2 id="checks-before-proceeding">Checks before proceeding</h2>
            <ul>
              <li>Verification succeeds on an unmodified chain.</li>
              <li>Deliberately altering a receipt&apos;s content makes verification fail — test this.</li>
              <li>Receipt storage permissions prevent unprivileged writes.</li>
            </ul>
            <div className="callout warn">If any of these checks fail, stop and resolve before generating further receipts. A receipt chain that was never verified is not evidence.</div>
</>
  );
}
