import Link from "next/link";

export default function ServicesPage() {
  return (
<>
<div className="hero" style={{paddingTop: "clamp(7rem,13vw,9rem)"}}>
    <div className="grid-lines" aria-hidden={"true"}></div>
    <div className="container">
      <span className="badge hero-label">Services</span>
      <h1 className="hero-title" style={{fontSize: "clamp(2.1rem,4.4vw,3.2rem)", maxWidth: "52rem"}}>Services built around the <span className="grad-text">open-source core</span>.</h1>
      <p className="hero-sub">The code is free. What we sell is expertise: reviews, assessments, implementation, production readiness and support — each with explicit scope, explicit deliverables and explicit exclusions. No assessments imply certification; no pilot is a complete production deployment.</p>
    </div>
  </div>

  <div className="section" style={{paddingTop: "0"}}>
    <div className="container">
      <div className="cards reveal">
        <div className="card">
          <span className="badge badge-illustrative">From $500</span>
          <h3>Initial Security Review</h3>
          <p><strong>Ideal for:</strong> teams taking their first honest look at agent execution risk.</p>
          <p><strong>Problem addressed:</strong> you deploy agents that write to important data and have no independent view of what that means for your architecture.</p>
          <p><strong>Deliverables:</strong> initial architecture review of one agreed agent workflow, basic execution-record assessment, short findings summary, recommended next steps.</p>
          <p><strong>Timeline:</strong> agreed at engagement start.</p>
          <p><strong>Excludes:</strong> remediation work, multi-workflow analysis, certification.</p>
          <Link href="/contact?type=Security Assessment" className="btn btn-secondary btn-sm" style={{marginTop: ".5rem"}}>Request Review</Link>
        </div>
        <div className="card">
          <span className="badge badge-illustrative">From $1,500</span>
          <h3>Agent Execution Security Assessment</h3>
          <p><strong>Ideal for:</strong> security architects evaluating agent stacks before production.</p>
          <p><strong>Problem addressed:</strong> you need a structured analysis of integration quality, receipt-chain verification and bypass paths.</p>
          <p><strong>Deliverables:</strong> integration review, threat-model analysis, receipt-chain verification review, bypass-path analysis, written findings, remediation roadmap.</p>
          <p><strong>Timeline:</strong> agreed at engagement start.</p>
          <p><strong>Excludes:</strong> implementation of remediations, certification, audit sign-off.</p>
          <Link href="/contact?type=Security Assessment" className="btn btn-secondary btn-sm" style={{marginTop: ".5rem"}}>Request Assessment</Link>
        </div>
        <div className="card">
          <span className="badge badge-illustrative">$3,500 fixed-scope</span>
          <h3>Implementation Pilot</h3>
          <p><strong>Ideal for:</strong> engineering teams validating Complytic on a real workflow.</p>
          <p><strong>Problem addressed:</strong> documentation is not proof — you want signed receipts demonstrated end-to-end on your own workflow and schema.</p>
          <p><strong>Deliverables:</strong> one agreed agent workflow and database integration in an isolated test environment, signed receipt generation demonstration, verification testing, technical handover.</p>
          <p><strong>Timeline:</strong> agreed at engagement start.</p>
          <p><strong>Excludes:</strong> production deployment, additional workflows, ongoing support.</p>
          <Link href="/contact?type=Implementation Pilot" className="btn btn-secondary btn-sm" style={{marginTop: ".5rem"}}>Start a Pilot</Link>
        </div>
        <div className="card">
          <span className="badge badge-illustrative">$6,000 fixed-scope</span>
          <h3>Advanced Integration</h3>
          <p><strong>Ideal for:</strong> teams expanding coverage beyond a single pilot workflow.</p>
          <p><strong>Problem addressed:</strong> multiple workflows need receipt coverage, with signing architecture and retention configured deliberately.</p>
          <p><strong>Deliverables:</strong> up to two agreed agent workflows, database integration and testing, signing architecture review, receipt retention configuration, monitoring integration where supported, deployment documentation.</p>
          <p><strong>Timeline:</strong> agreed at engagement start.</p>
          <p><strong>Excludes:</strong> production hardening beyond agreed integrations, unlimited engineering.</p>
          <Link href="/contact?type=Advanced Integration" className="btn btn-secondary btn-sm" style={{marginTop: ".5rem"}}>Discuss Integration</Link>
        </div>
        <div className="card">
          <span className="badge badge-illustrative">$8,000 fixed-scope</span>
          <h3>Production Readiness &amp; Integration</h3>
          <p><strong>Ideal for:</strong> teams moving a validated pilot into production operation.</p>
          <p><strong>Problem addressed:</strong> the gap between a working demo and an operationally sound, hardened deployment.</p>
          <p><strong>Deliverables:</strong> production architecture assessment, agreed agent and database integrations, key-management configuration where supported, security hardening recommendations, verification and acceptance testing, operational documentation, technical handover.</p>
          <p><strong>Timeline:</strong> agreed at engagement start.</p>
          <p><strong>Excludes:</strong> certification, guarantees against bypass, 24/7 operations.</p>
          <Link href="/contact?type=Production Readiness" className="btn btn-secondary btn-sm" style={{marginTop: ".5rem"}}>Discuss Production Readiness</Link>
        </div>
        <div className="card">
          <span className="badge badge-illustrative">From $500/month</span>
          <h3>Maintenance &amp; Support</h3>
          <p><strong>Ideal for:</strong> teams running Complytic who want continuity.</p>
          <p><strong>Problem addressed:</strong> compatibility updates, small maintenance needs and periodic technical review without hiring for it.</p>
          <p><strong>Deliverables:</strong> defined technical support hours, limited maintenance, compatibility updates, monthly technical review, agreed response times.</p>
          <p><strong>Timeline:</strong> monthly engagement.</p>
          <p><strong>Excludes:</strong> 24/7 support guarantee, unlimited engineering, new feature development.</p>
          <Link href="/contact?type=Technical Support" className="btn btn-secondary btn-sm" style={{marginTop: ".5rem"}}>Discuss Support</Link>
        </div>
        <div className="card">
          <span className="badge badge-illustrative">$500–$1,500</span>
          <h3>Technical Workshops</h3>
          <p><strong>Ideal for:</strong> teams adopting cryptographic execution records who want depth fast.</p>
          <p><strong>Problem addressed:</strong> your engineers need to understand receipt architecture, agent execution security and verification — from the people who built it.</p>
          <p><strong>Deliverables:</strong> private remote technical sessions covering cryptographic receipt architecture, AI agent execution security, verification walkthrough and developer Q&amp;A.</p>
          <p><strong>Timeline:</strong> scheduled to suit your team.</p>
          <p><strong>Excludes:</strong> implementation work, code review of your systems.</p>
          <Link href="/contact?type=Workshop" className="btn btn-secondary btn-sm" style={{marginTop: ".5rem"}}>Book a Workshop</Link>
        </div>
      </div>
    </div>
  </div>

  <div className="section section-carbon">
    <div className="container">
      <div className="section-head reveal"><span className="eyebrow">Compare</span><h2>Services at a glance.</h2></div>
      <div className="table-scroll reveal">
        <table className="table">
          <thead><tr><th>Service</th><th>Best for</th><th>Scope</th><th>Starting price</th><th>Outcome</th></tr></thead>
          <tbody>
            <tr><td>Initial Security Review</td><td>First look</td><td>1 agent workflow</td><td className="mono">$500</td><td>Findings summary + next steps</td></tr>
            <tr><td>Agent Execution Security Assessment</td><td>Security architects</td><td>Integration + threat model</td><td className="mono">$1,500</td><td>Written findings + remediation roadmap</td></tr>
            <tr><td>Implementation Pilot</td><td>Engineering validation</td><td>1 workflow + 1 database</td><td className="mono">$3,500</td><td>Working receipts, end-to-end</td></tr>
            <tr><td>Advanced Integration</td><td>Expanding coverage</td><td>Up to 2 workflows</td><td className="mono">$6,000</td><td>Tested integration + deployment docs</td></tr>
            <tr><td>Production Readiness &amp; Integration</td><td>Going to production</td><td>Agreed production scope</td><td className="mono">$8,000</td><td>Hardened, accepted, documented</td></tr>
            <tr><td>Maintenance &amp; Support</td><td>Operational continuity</td><td>Monthly retainer</td><td className="mono">From $500/mo</td><td>Updates, reviews, agreed response times</td></tr>
            <tr><td>Technical Workshops</td><td>Team enablement</td><td>Private remote sessions</td><td className="mono">$500–$1,500</td><td>Deep team understanding</td></tr>
          </tbody>
        </table>
      </div>
      <div className="center-cta reveal"><Link href="/book-a-demo" className="btn btn-primary btn-lg">Book a Technical Demo</Link></div>
    </div>
  </div>
</>
  );
}
