import Link from "next/link";

export default function DocSupportedIntegrationsPage() {
  return (
<>
<h1>Supported Integrations</h1>
            <span className="badge badge-draft">Draft — verify against repository</span>
            <p>Complytic&apos;s receipt coverage applies to operations that flow through supported wrappers. The current reference implementation demonstrates a wrapper-based database integration; the definitive list of supported engines, versions and operation types is maintained in the repository.</p>
            <h2 id="how-to-check-support">How to check support</h2>
            <ul>
              <li>Consult the repository&apos;s integration documentation for supported engines and versions.</li>
              <li>Confirm which operation types (insert, update, delete, transactional patterns) produce receipts in your version.</li>
              <li>Test against a staging copy of your schema before relying on coverage in production.</li>
            </ul>
            <h2 id="extending-coverage">Extending coverage</h2>
            <p>If your stack is not yet covered, options are: contribute a wrapper, or scope the work through a commercial engagement — see <Link href="/services">Services</Link> and <Link href="/pricing">Pricing</Link>.</p>
</>
  );
}
