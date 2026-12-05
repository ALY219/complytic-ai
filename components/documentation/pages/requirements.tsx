import Link from "next/link";

export default function DocRequirementsPage() {
  return (
<>
<h1>Requirements</h1>
            <span className="badge badge-draft">Draft — verify against repository</span>
            <p>The reference implementation is written in Python. The authoritative list of supported Python versions and dependencies lives in the repository (<span className="inline-code">pyproject.toml</span> or <span className="inline-code">requirements.txt</span>); the items below describe the general operating environment.</p>
            <h2 id="runtime">Runtime</h2>
            <ul>
              <li>A supported Python 3 runtime (check the repository for the exact minimum version).</li>
              <li>Filesystem access for receipt storage, or the database backend you configure.</li>
              <li>Access to a configurable signing key (see <Link href="/documentation/key-management">Key Management</Link>).</li>
            </ul>
            <h2 id="operational">Operational</h2>
            <ul>
              <li>A clock-synchronized host — receipt timestamps are only as trustworthy as your clock discipline.</li>
              <li>Restricted permissions on receipt storage (append-oriented, minimal writers).</li>
              <li>Monitoring for signing-process availability if receipts must not have gaps.</li>
            </ul>
</>
  );
}
