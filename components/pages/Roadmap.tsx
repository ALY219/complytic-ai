import Link from "next/link";

export default function RoadmapPage() {
  return (
<>
<div className="hero" style={{paddingTop: "clamp(7rem,13vw,9rem)"}}>
    <div className="grid-lines" aria-hidden={"true"}></div>
    <div className="container">
      <span className="badge hero-label">Roadmap</span>
      <h1 className="hero-title" style={{fontSize: "clamp(2.1rem,4.4vw,3.2rem)", maxWidth: "52rem"}}>What works today, and what comes <span className="grad-text">next</span>.</h1>
      <p className="hero-sub">Current capabilities are verified against the repository. Items are marked by status — never by promised dates, because we don&apos;t invent delivery dates.</p>
    </div>
  </div>

  <div className="section" style={{paddingTop: "0"}}>
    <div className="container">
      <div className="rm-grid reveal">
        <div className="rm-col current">
          <span className="badge badge-current"><span className="dot"></span>Current reference implementation</span>
          <ul>
            <li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={"2"} strokeLinecap={"round"} strokeLinejoin={"round"}><path d="M20 6 9 17l-5-5" /></svg>Python reference implementation</li>
            <li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={"2"} strokeLinecap={"round"} strokeLinejoin={"round"}><path d="M20 6 9 17l-5-5" /></svg>Cryptographic receipt generation</li>
            <li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={"2"} strokeLinecap={"round"} strokeLinejoin={"round"}><path d="M20 6 9 17l-5-5" /></svg>Hash-linked receipt records</li>
            <li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={"2"} strokeLinecap={"round"} strokeLinejoin={"round"}><path d="M20 6 9 17l-5-5" /></svg>Intent / outcome receipt concepts</li>
            <li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={"2"} strokeLinecap={"round"} strokeLinejoin={"round"}><path d="M20 6 9 17l-5-5" /></svg>Verification tooling, according to actual repository capabilities</li>
          </ul>
        </div>
        <div className="rm-col">
          <span className="badge badge-dev"><span className="dot"></span>In development / to be validated</span>
          <ul>
            <li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={"2"} strokeLinecap={"round"}><path d="M12 5v14M5 12h14" /></svg>Improved integration coverage</li>
            <li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={"2"} strokeLinecap={"round"}><path d="M12 5v14M5 12h14" /></svg>Key-management hardening</li>
            <li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={"2"} strokeLinecap={"round"}><path d="M12 5v14M5 12h14" /></svg>Configurable fail-closed behavior</li>
            <li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={"2"} strokeLinecap={"round"}><path d="M12 5v14M5 12h14" /></svg>Additional database support</li>
            <li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={"2"} strokeLinecap={"round"}><path d="M12 5v14M5 12h14" /></svg>More robust deployment</li>
          </ul>
        </div>
        <div className="rm-col">
          <span className="badge badge-planned"><span className="dot"></span>Future</span>
          <ul>
            <li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={"2"} strokeLinecap={"round"}><path d="M12 5v14M5 12h14" /></svg>Complytic Cloud</li>
            <li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={"2"} strokeLinecap={"round"}><path d="M12 5v14M5 12h14" /></svg>Hosted receipt storage</li>
            <li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={"2"} strokeLinecap={"round"}><path d="M12 5v14M5 12h14" /></svg>Dashboard and analytics</li>
            <li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={"2"} strokeLinecap={"round"}><path d="M12 5v14M5 12h14" /></svg>Multi-tenant organization management</li>
            <li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={"2"} strokeLinecap={"round"}><path d="M12 5v14M5 12h14" /></svg>Advanced access controls</li>
            <li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={"2"} strokeLinecap={"round"}><path d="M12 5v14M5 12h14" /></svg>Enterprise integrations</li>
          </ul>
        </div>
      </div>
      <div className="prose reveal" style={{maxWidth: "52rem", marginTop: "3rem"}}>
        <h2>How we treat the roadmap</h2>
        <p>Only what is verified in the repository is marked current. In-development items are visible in the codebase but not yet validated for production use. Future items are direction, not commitments — we do not publish delivery dates, and features move between columns only when the work proves them.</p>
        <p>Commercial engagements (see <Link href="/services">services</Link>) can pull specific integration and hardening work forward for your stack — scoped explicitly, and feeding improvements back to the open-source core where licensing allows.</p>
        <div className="callout">Interested in the hosted platform? Complytic Cloud is planned — join the early-access interest list on the <Link href="/pricing">pricing page</Link>. It is not currently available for purchase.</div>
      </div>
    </div>
  </div>
</>
  );
}
