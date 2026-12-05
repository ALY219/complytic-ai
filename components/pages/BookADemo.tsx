import Link from "next/link";
import DemoForm from "@/components/forms/DemoForm";

export default function BookADemoPage() {
  return (
<>
<div className="hero" style={{paddingTop: "clamp(6.5rem,12vw,8rem)", paddingBottom: "clamp(2.5rem,5vw,3.5rem)"}}>
    <div className="grid-lines" aria-hidden={"true"}></div>
    <div className="container">
      <span className="badge hero-label">Book a demo</span>
      <h1 className="hero-title" style={{fontSize: "clamp(2rem,4vw,3rem)", maxWidth: "48rem"}}>A technical demo, <span className="grad-text">not a sales call</span>.</h1>
      <p className="hero-sub" style={{marginBottom: "0"}}>Thirty minutes with someone who built the tooling: your agent workflow, your database, and what verifiable receipts would look like on it. We&apos;ll tell you honestly where coverage exists and where it doesn&apos;t.</p>
    </div>
  </div>

  <div className="section" style={{paddingTop: "1rem"}}>
    <div className="container grid-2" style={{alignItems: "start", gap: "clamp(2rem,4vw,3rem)"}}>
      <DemoForm />
      <div className="form-side reveal">
        <div className="form-side-item"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={"1.8"} strokeLinecap={"round"} strokeLinejoin={"round"}><circle cx={"12"} cy={"12"} r={"9"} /><path d="M12 7v5l3 2" /></svg>
          <div><h4>What the demo covers</h4><p>Receipt generation on a workflow like yours, the verification walkthrough, and the bypass discussion most teams need to have.</p></div></div>
        <div className="form-side-item"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={"1.8"} strokeLinecap={"round"} strokeLinejoin={"round"}><path d="M9 12h6M12 9v6" /><rect x={"3"} y={"4"} width="18" height="16" rx={"3"} /></svg>
          <div><h4>Who it&apos;s for</h4><p>Engineering leaders, CISOs and platform engineers evaluating evidence infrastructure for agents that modify business data.</p></div></div>
        <div className="form-side-item"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={"1.8"} strokeLinecap={"round"} strokeLinejoin={"round"}><path d="M17 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" /><circle cx={"9.5"} cy={"7"} r={"3.5"} /><path d="M22 21v-2a4 4 0 0 0-3-3.9M16 3.1a4 4 0 0 1 0 7.8" /></svg>
          <div><h4>Who it&apos;s not for</h4><p>If your team isn&apos;t yet running database-writing agents, start with a <Link href="/contact?type=Workshop">workshop</Link> or the open-source core instead.</p></div></div>
      </div>
    </div>
  </div>
</>
  );
}
