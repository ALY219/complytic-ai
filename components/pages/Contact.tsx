import ContactForm from "@/components/forms/ContactForm";

export default function ContactPage() {
  return (
<>
<div className="hero" style={{paddingTop: "clamp(6.5rem,12vw,8rem)", paddingBottom: "clamp(2.5rem,5vw,3.5rem)"}}>
    <div className="grid-lines" aria-hidden={"true"}></div>
    <div className="container">
      <span className="badge hero-label">Contact</span>
      <h1 className="hero-title" style={{fontSize: "clamp(2rem,4vw,3rem)", maxWidth: "48rem"}}>Talk to the team behind <span className="grad-text">Complytic</span>.</h1>
      <p className="hero-sub" style={{marginBottom: "0"}}>Assessments, pilots, integrations, support, workshops — or a technical question about the open-source core. Tell us what you&apos;re working on and we&apos;ll respond honestly about fit.</p>
    </div>
  </div>

  <div className="section" style={{paddingTop: "1rem"}}>
    <div className="container grid-2" style={{alignItems: "start", gap: "clamp(2rem,4vw,3rem)"}}>
      <ContactForm />
      <div className="form-side reveal">
        <div className="form-side-item"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={"1.8"} strokeLinecap={"round"} strokeLinejoin={"round"}><circle cx={"11"} cy={"11"} r={"7"} /><path d="m20 20-3.5-3.5M8.5 11h5M11 8.5v5" /></svg>
          <div><h4>Open-source questions</h4><p>For questions about the MIT-licensed core, check the repository documentation first — then send your question with the inquiry type &quot;Open-source / Technical Question&quot;.</p></div></div>
        <div className="form-side-item"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={"1.8"} strokeLinecap={"round"} strokeLinejoin={"round"}><path d="M12 3l8 4v5c0 5-3.5 8-8 9-4.5-1-8-4-8-9V7l8-4Z" /><path d="M12 8v4M12 15.5v.5" /></svg>
          <div><h4>Security disclosures</h4><p>Vulnerabilities follow the private process in the repository&apos;s SECURITY.md — please don&apos;t report them through this form.</p></div></div>
        <div className="form-side-item"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={"1.8"} strokeLinecap={"round"} strokeLinejoin={"round"}><rect x={"3"} y={"5"} width="18" height="14" rx={"3"} /><path d="m3 8 9 6 9-6" /></svg>
          <div><h4>What happens next</h4><p>A short scoping conversation, then a written statement of what we would — and would not — deliver under your chosen package.</p></div></div>
      </div>
    </div>
  </div>
</>
  );
}
