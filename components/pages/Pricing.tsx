import Link from "next/link";
import WaitlistForm from "@/components/forms/WaitlistForm";

export default function PricingPage() {
  return (
<>
<div className="hero" style={{paddingTop: "clamp(7rem,13vw,9rem)"}}>
    <div className="grid-lines" aria-hidden={"true"}></div>
    <div className="container">
      <span className="badge hero-label">Pricing</span>
      <h1 className="hero-title" style={{fontSize: "clamp(2.1rem,4.4vw,3.2rem)", maxWidth: "54rem"}}>Expertise to make AI execution <span className="grad-text">verifiable</span>.</h1>
      <p className="hero-sub">Start with an independent review, validate your implementation, and build toward stronger execution assurance. All prices in USD.</p>
    </div>
  </div>

  <div className="section" style={{paddingTop: "1rem"}}>
    <div className="container">
      <div className="price-grid reveal">
        <div className="price-card">
          <span className="badge badge-current"><span className="dot"></span>Open source</span>
          <h3 className="price-name">Free Community / Open-Source Edition</h3>
          <p className="price">$0</p>
          <p className="price-desc">The official open-source repository — free to explore. Inspect the implementation and its available functionality, with no commitment and no paid tier required.</p>
          <ul className="includes">
            <li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={"2"} strokeLinecap={"round"} strokeLinejoin={"round"}><path d="M20 6 9 17l-5-5" /></svg>MIT-licensed Python reference implementation at github.com/ALY219/complytic-receipts</li>
            <li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={"2"} strokeLinecap={"round"} strokeLinejoin={"round"}><path d="M20 6 9 17l-5-5" /></svg>README with setup and usage entry points</li>
            <li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={"2"} strokeLinecap={"round"} strokeLinejoin={"round"}><path d="M20 6 9 17l-5-5" /></svg>Public threat model and published limitations</li>
            <li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={"2"} strokeLinecap={"round"} strokeLinejoin={"round"}><path d="M20 6 9 17l-5-5" /></svg>Self-service verification</li>
            <li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={"2"} strokeLinecap={"round"} strokeLinejoin={"round"}><path d="M20 6 9 17l-5-5" /></svg>A separate offering from professional services — services are optional, never required</li>
          </ul>
          <a className="btn btn-secondary btn-block" href="https://github.com/ALY219/complytic-receipts" target="_blank" rel="noopener noreferrer">View on GitHub</a>
        </div>

        <div className="price-card">
          <span className="badge badge-illustrative">Entry point</span>
          <h3 className="price-name">Initial Security Review</h3>
          <p className="price">$500 <span className="price-per">one-time</span></p>
          <p className="price-desc">A fast, independent read on one agent workflow.</p>
          <ul className="includes">
            <li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={"2"} strokeLinecap={"round"} strokeLinejoin={"round"}><path d="M20 6 9 17l-5-5" /></svg>One agreed agent workflow</li>
            <li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={"2"} strokeLinecap={"round"} strokeLinejoin={"round"}><path d="M20 6 9 17l-5-5" /></svg>Initial architecture review</li>
            <li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={"2"} strokeLinecap={"round"} strokeLinejoin={"round"}><path d="M20 6 9 17l-5-5" /></svg>Basic execution-record assessment</li>
            <li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={"2"} strokeLinecap={"round"} strokeLinejoin={"round"}><path d="M20 6 9 17l-5-5" /></svg>Short findings summary</li>
            <li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={"2"} strokeLinecap={"round"} strokeLinejoin={"round"}><path d="M20 6 9 17l-5-5" /></svg>Recommended next steps</li>
          </ul>
          <Link href="/contact?type=Security Assessment" className="btn btn-secondary btn-block">Request Review</Link>
        </div>

        <div className="price-card">
          <span className="badge badge-illustrative">Most technical</span>
          <h3 className="price-name">Agent Execution Security Assessment</h3>
          <p className="price">$1,500 <span className="price-per">one-time</span></p>
          <p className="price-desc">Deep analysis of your integration and its bypass paths.</p>
          <ul className="includes">
            <li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={"2"} strokeLinecap={"round"} strokeLinejoin={"round"}><path d="M20 6 9 17l-5-5" /></svg>Integration review</li>
            <li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={"2"} strokeLinecap={"round"} strokeLinejoin={"round"}><path d="M20 6 9 17l-5-5" /></svg>Threat-model analysis</li>
            <li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={"2"} strokeLinecap={"round"} strokeLinejoin={"round"}><path d="M20 6 9 17l-5-5" /></svg>Receipt-chain verification review</li>
            <li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={"2"} strokeLinecap={"round"} strokeLinejoin={"round"}><path d="M20 6 9 17l-5-5" /></svg>Bypass-path analysis</li>
            <li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={"2"} strokeLinecap={"round"} strokeLinejoin={"round"}><path d="M20 6 9 17l-5-5" /></svg>Written findings</li>
            <li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={"2"} strokeLinecap={"round"} strokeLinejoin={"round"}><path d="M20 6 9 17l-5-5" /></svg>Remediation roadmap</li>
          </ul>
          <Link href="/contact?type=Security Assessment" className="btn btn-secondary btn-block">Request Assessment</Link>
        </div>

        <div className="price-card">
          <span className="badge badge-illustrative">Fixed-scope start</span>
          <h3 className="price-name">Implementation Pilot</h3>
          <p className="price">$3,500</p>
          <p className="price-desc">Fixed-scope starting package — receipts proven on your workflow.</p>
          <ul className="includes">
            <li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={"2"} strokeLinecap={"round"} strokeLinejoin={"round"}><path d="M20 6 9 17l-5-5" /></svg>One agreed AI agent workflow</li>
            <li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={"2"} strokeLinecap={"round"} strokeLinejoin={"round"}><path d="M20 6 9 17l-5-5" /></svg>One agreed database integration</li>
            <li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={"2"} strokeLinecap={"round"} strokeLinejoin={"round"}><path d="M20 6 9 17l-5-5" /></svg>Isolated test environment</li>
            <li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={"2"} strokeLinecap={"round"} strokeLinejoin={"round"}><path d="M20 6 9 17l-5-5" /></svg>Signed receipt generation demonstration</li>
            <li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={"2"} strokeLinecap={"round"} strokeLinejoin={"round"}><path d="M20 6 9 17l-5-5" /></svg>Verification testing</li>
            <li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={"2"} strokeLinecap={"round"} strokeLinejoin={"round"}><path d="M20 6 9 17l-5-5" /></svg>Technical handover</li>
          </ul>
          <Link href="/contact?type=Implementation Pilot" className="btn btn-secondary btn-block">Start a Pilot</Link>
        </div>

        <div className="price-card">
          <span className="badge badge-illustrative">Fixed-scope start</span>
          <h3 className="price-name">Advanced Integration</h3>
          <p className="price">$6,000</p>
          <p className="price-desc">Fixed-scope starting package — broader coverage, reviewed signing.</p>
          <ul className="includes">
            <li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={"2"} strokeLinecap={"round"} strokeLinejoin={"round"}><path d="M20 6 9 17l-5-5" /></svg>Up to two agreed agent workflows</li>
            <li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={"2"} strokeLinecap={"round"} strokeLinejoin={"round"}><path d="M20 6 9 17l-5-5" /></svg>Database integration and testing</li>
            <li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={"2"} strokeLinecap={"round"} strokeLinejoin={"round"}><path d="M20 6 9 17l-5-5" /></svg>Signing architecture review</li>
            <li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={"2"} strokeLinecap={"round"} strokeLinejoin={"round"}><path d="M20 6 9 17l-5-5" /></svg>Receipt retention configuration</li>
            <li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={"2"} strokeLinecap={"round"} strokeLinejoin={"round"}><path d="M20 6 9 17l-5-5" /></svg>Monitoring integration where supported</li>
            <li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={"2"} strokeLinecap={"round"} strokeLinejoin={"round"}><path d="M20 6 9 17l-5-5" /></svg>Deployment documentation</li>
          </ul>
          <Link href="/contact?type=Advanced Integration" className="btn btn-secondary btn-block">Discuss Integration</Link>
        </div>

        <div className="price-card featured">
          <span className="badge badge-current"><span className="dot"></span>Most complete</span>
          <h3 className="price-name">Production Readiness &amp; Integration</h3>
          <p className="price">$8,000</p>
          <p className="price-desc">Fixed-scope starting package — production architecture, hardened.</p>
          <ul className="includes">
            <li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={"2"} strokeLinecap={"round"} strokeLinejoin={"round"}><path d="M20 6 9 17l-5-5" /></svg>Production architecture assessment</li>
            <li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={"2"} strokeLinecap={"round"} strokeLinejoin={"round"}><path d="M20 6 9 17l-5-5" /></svg>Agreed agent and database integrations</li>
            <li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={"2"} strokeLinecap={"round"} strokeLinejoin={"round"}><path d="M20 6 9 17l-5-5" /></svg>Key-management configuration where supported</li>
            <li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={"2"} strokeLinecap={"round"} strokeLinejoin={"round"}><path d="M20 6 9 17l-5-5" /></svg>Security hardening recommendations</li>
            <li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={"2"} strokeLinecap={"round"} strokeLinejoin={"round"}><path d="M20 6 9 17l-5-5" /></svg>Verification and acceptance testing</li>
            <li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={"2"} strokeLinecap={"round"} strokeLinejoin={"round"}><path d="M20 6 9 17l-5-5" /></svg>Operational documentation</li>
            <li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={"2"} strokeLinecap={"round"} strokeLinejoin={"round"}><path d="M20 6 9 17l-5-5" /></svg>Technical handover</li>
          </ul>
          <Link href="/contact?type=Production Readiness" className="btn btn-primary btn-block">Discuss Production Readiness</Link>
        </div>

        <div className="price-card">
          <span className="badge badge-illustrative">Ongoing</span>
          <h3 className="price-name">Maintenance &amp; Technical Support</h3>
          <p className="price">From $500 <span className="price-per">/month</span></p>
          <p className="price-desc">Sustained technical attention after your engagement ends.</p>
          <ul className="includes">
            <li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={"2"} strokeLinecap={"round"} strokeLinejoin={"round"}><path d="M20 6 9 17l-5-5" /></svg>Defined technical support hours</li>
            <li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={"2"} strokeLinecap={"round"} strokeLinejoin={"round"}><path d="M20 6 9 17l-5-5" /></svg>Limited maintenance</li>
            <li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={"2"} strokeLinecap={"round"} strokeLinejoin={"round"}><path d="M20 6 9 17l-5-5" /></svg>Compatibility updates</li>
            <li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={"2"} strokeLinecap={"round"} strokeLinejoin={"round"}><path d="M20 6 9 17l-5-5" /></svg>Monthly technical review</li>
            <li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={"2"} strokeLinecap={"round"} strokeLinejoin={"round"}><path d="M20 6 9 17l-5-5" /></svg>Agreed response times</li>
          </ul>
          <Link href="/contact?type=Technical Support" className="btn btn-secondary btn-block">Discuss Support</Link>
          <p className="form-note">No 24/7 support guarantee.</p>
        </div>

        <div className="price-card">
          <span className="badge badge-illustrative">Knowledge transfer</span>
          <h3 className="price-name">Technical Workshops</h3>
          <p className="price">$500–$1,500</p>
          <p className="price-desc">Private sessions for teams adopting cryptographic execution records.</p>
          <ul className="includes">
            <li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={"2"} strokeLinecap={"round"} strokeLinejoin={"round"}><path d="M20 6 9 17l-5-5" /></svg>Private remote technical sessions</li>
            <li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={"2"} strokeLinecap={"round"} strokeLinejoin={"round"}><path d="M20 6 9 17l-5-5" /></svg>Cryptographic receipt architecture</li>
            <li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={"2"} strokeLinecap={"round"} strokeLinejoin={"round"}><path d="M20 6 9 17l-5-5" /></svg>AI agent execution security</li>
            <li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={"2"} strokeLinecap={"round"} strokeLinejoin={"round"}><path d="M20 6 9 17l-5-5" /></svg>Verification walkthrough</li>
            <li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={"2"} strokeLinecap={"round"} strokeLinejoin={"round"}><path d="M20 6 9 17l-5-5" /></svg>Developer Q&amp;A</li>
          </ul>
          <Link href="/contact?type=Workshop" className="btn btn-secondary btn-block">Book a Workshop</Link>
        </div>
      </div>
      <p className="form-note reveal" style={{marginTop: "1.5rem"}}>The $8,000 maximum applies to the published project packages above. Custom enterprise contracts are quoted separately. Each package has defined scope boundaries — exclusions are listed on the <Link href="/services">services page</Link>. We do not offer unlimited engineering.</p>
    </div>
  </div>

  <div className="section section-carbon" id="cloud-planned">
    <div className="container">
      <div className="grid-2 reveal" style={{alignItems: "center"}}>
        <div>
          <span className="badge badge-planned"><span className="dot"></span>Planned — not yet available</span>
          <h2 style={{fontSize: "clamp(1.7rem,3.3vw,2.4rem)", margin: "1rem 0 1rem"}}>Complytic Cloud</h2>
          <p className="lead" style={{marginBottom: "1.1rem"}}>Complytic intends to evolve into a hosted platform: managed receipt storage, verification dashboards, organization management and audit history. <strong>It is not currently available for purchase</strong>, and nothing on this page is a live product.</p>
          <p className="lead" style={{marginBottom: "1.8rem"}}>The preview below is a concept of what the dashboard may become. Join the early-access interest list to be notified when development reaches that stage.</p>
          <a className="btn btn-primary" href="#waitlist">Join the Early Access Interest List</a>
        </div>
        <div className="cloud-mock" aria-label={"Conceptual preview of Complytic Cloud dashboard"}>
          <div className="cloud-head">
            <span className="cloud-title">COMPLYTIC CLOUD — PLANNED · CONCEPT PREVIEW</span>
            <span className="badge badge-planned"><span className="dot"></span>Concept</span>
          </div>
          <div className="cloud-body">
            <div className="cloud-nav" aria-hidden={"true"}>
              <span className="on">Receipts</span><span>Verification</span><span>Organizations</span><span>Audit history</span><span>Analytics</span>
            </div>
            <div className="cloud-main" aria-hidden={"true"}>
              <div className="cloud-stats">
                <div className="cloud-stat"><b>1,284</b><span>Receipts</span></div>
                <div className="cloud-stat"><b style={{color: "var(--emerald)"}}>100%</b><span>Chain verified</span></div>
                <div className="cloud-stat"><b>3</b><span>Agents</span></div>
                <div className="cloud-stat"><b>0</b><span>Alerts</span></div>
              </div>
              <div className="table-scroll" style={{border: "none"}}>
                <table className="table" style={{minWidth: "420px"}}>
                  <thead><tr><th>Receipt</th><th>Agent</th><th>Operation</th><th>Status</th></tr></thead>
                  <tbody>
                    <tr><td className="mono">rcpt_0314</td><td className="mono">ops-bot-7f3a</td><td>db.update</td><td><span className="badge badge-verified">Verified</span></td></tr>
                    <tr><td className="mono">rcpt_0313</td><td className="mono">recon-agent-01</td><td>db.insert</td><td><span className="badge badge-verified">Verified</span></td></tr>
                    <tr><td className="mono">rcpt_0312</td><td className="mono">ops-bot-7f3a</td><td>db.update</td><td><span className="badge badge-verified">Verified</span></td></tr>
                  </tbody>
                </table>
              </div>
              <p style={{fontSize: ".72rem", color: "var(--muted)", fontFamily: "var(--font-mono)", letterSpacing: ".06em", marginTop: ".8rem"}}>SIMULATED DATA — CONCEPT ONLY · NO LIVE SERVICE EXISTS</p>
            </div>
          </div>
        </div>
      </div>
      <WaitlistForm />
    </div>
  </div>

  <div className="section">
    <div className="container">
      <div className="section-head center reveal"><span className="eyebrow">Pricing FAQ</span><h2>Questions about scope and packages.</h2></div>
      <div className="faq-grid reveal">
        <details className="faq"><summary>What determines final project scope?<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={"2"} strokeLinecap={"round"}><path d="M12 5v14M5 12h14" /></svg></summary><p className="faq-a">Three things: the number of agent workflows in scope, the database integrations involved, and the state of your current access controls. Fixed-scope packages are starting packages — after an initial review we agree on a precise scope statement before work begins.</p></details>
        <details className="faq"><summary>What is included in a package?<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={"2"} strokeLinecap={"round"}><path d="M12 5v14M5 12h14" /></svg></summary><p className="faq-a">Exactly the deliverables listed on each package card — reviews, analyses, integrations, testing and documentation, as named. Anything beyond the listed deliverables is either excluded or quoted as additional scope.</p></details>
        <details className="faq"><summary>What is excluded?<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={"2"} strokeLinecap={"round"}><path d="M12 5v14M5 12h14" /></svg></summary><p className="faq-a">Packages exclude unlimited engineering, 24/7 support guarantees, compliance certifications, and production deployments beyond the agreed scope. Assessments identify issues; remediation beyond the package&apos;s stated deliverables is separate work. See the <Link href="/services">services page</Link> for per-service exclusions.</p></details>
        <details className="faq"><summary>Are custom integrations available?<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={"2"} strokeLinecap={"round"}><path d="M12 5v14M5 12h14" /></svg></summary><p className="faq-a">Yes — for databases and agent frameworks outside current coverage, we scope custom integration work after an initial review. Custom enterprise contracts are quoted separately from the published fixed-scope packages.</p></details>
        <details className="faq"><summary>Is Complytic Cloud available?<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={"2"} strokeLinecap={"round"}><path d="M12 5v14M5 12h14" /></svg></summary><p className="faq-a">No. Complytic Cloud is a planned future product and cannot currently be purchased. You can join the early-access interest list above to be notified when that changes.</p></details>
        <details className="faq"><summary>How do assessments differ from implementation pilots?<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={"2"} strokeLinecap={"round"}><path d="M12 5v14M5 12h14" /></svg></summary><p className="faq-a">An assessment produces knowledge: architecture review, threat-model analysis and a remediation roadmap. A pilot produces a working implementation: receipts generated and verified end-to-end on one agreed workflow in an isolated environment. Teams typically assess first, then pilot what the assessment recommends.</p></details>
      </div>
    </div>
  </div>
</>
  );
}
