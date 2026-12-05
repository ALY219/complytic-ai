import Link from "next/link";

export default function DocKeyManagementPage() {
  return (
<>
<h1>Key Management</h1>
            <span className="badge badge-dev"><span className="dot"></span>In development</span>
            <p>Everything about receipt trust concentrates here: whoever controls the signing key controls the meaning of every signature it produces.</p>
            <h2 id="today">Today</h2>
            <p>The reference implementation uses operator-managed signing keys — supplied through your environment&apos;s configuration. There is <strong>no production-grade KMS/HSM isolation yet</strong>. Treat signing keys as your highest-value secrets: strong storage, minimal access, and documented rotation procedures.</p>
            <h2 id="recommended-practices">Recommended practices</h2>
            <ul>
              <li>Hold signing keys in the strongest secret store available to you.</li>
              <li>Separate signing keys per environment; never share production keys with test systems.</li>
              <li>Define rotation and revocation procedures <em>before</em> you need them, and note that rotation introduces verifier-visible key changes.</li>
              <li>Monitor signing usage; unexpected signature production is an incident.</li>
            </ul>
            <h2 id="roadmap">Roadmap</h2>
            <p>Isolated key management and hardened signing infrastructure are planned; progress is tracked on the <Link href="/roadmap">roadmap</Link>.</p>
</>
  );
}
