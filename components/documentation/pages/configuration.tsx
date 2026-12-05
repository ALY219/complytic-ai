export default function DocConfigurationPage() {
  return (
<>
<h1>Configuration</h1>
            <span className="badge badge-draft">Draft — verify against repository</span>
            <p>Complytic is configured around a small set of concerns: signing keys and algorithms, receipt storage, integration behavior (including failure mode) and logging. The authoritative configuration schema is defined in the repository; the categories below are a map, not a schema.</p>
            <h2 id="categories">Categories</h2>
            <ul>
              <li><strong>Signing</strong> — algorithm selection (where supported), key source, key identifiers.</li>
              <li><strong>Storage</strong> — where receipts are written and how access is restricted.</li>
              <li><strong>Integration</strong> — which operations are wrapped, and what happens when signing is unavailable.</li>
              <li><strong>Observability</strong> — how signing and verification events are logged.</li>
            </ul>
            <div className="callout">Treat every configuration change that affects signing or storage as a security change: review it, test it, and re-verify existing chains afterwards.</div>
</>
  );
}
