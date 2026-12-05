export default function SecurityDisclosurePage() {
  return (
<>
<div className="section" style={{paddingTop: "clamp(7rem,12vw,8.5rem)"}}>
    <div className="container prose">
      <h1 style={{fontSize: "clamp(1.8rem,3.5vw,2.4rem)", marginBottom: "1.5rem"}}>Security Disclosure</h1>
      <p>Complytic is security tooling; its bugs matter more than most. We practice coordinated disclosure and invite good-faith research on the project.</p>
      <h2 id="sd-how">How to report</h2>
      <p>Report vulnerabilities privately through the contact defined in the repository&apos;s <span className="inline-code">SECURITY.md</span>. Include: a description of the issue, affected components and versions, reproduction steps or a proof of concept, and your assessment of impact. Do not open public GitHub issues for security reports, and do not discuss them publicly until a fix is available.</p>
      <h2 id="sd-scope">Scope</h2>
      <p>In scope: the open-source reference implementation, its signing and verification logic, and the examples it ships. Out of scope: social engineering, denial-of-service volume attacks, physical attacks, and testing against systems you do not own or operate. This website&apos;s forms are protected by standard measures; reports about them go through the same private channel.</p>
      <h2 id="sd-process">Our process</h2>
      <p>We acknowledge reports promptly, triage and reproduce, develop and test a fix, and release it. We credit reporters publicly once the issue is resolved, unless you prefer anonymity. We do not pursue legal action against good-faith research conducted within this policy&apos;s scope.</p>
      <h2 id="sd-standards">What we ask of researchers</h2>
      <p>Use only systems you own or operate; avoid privacy violations and service degradation; stop and report as soon as you can demonstrate the vulnerability. We in turn commit to responding seriously, fixing genuinely, and publishing our threat model honestly when findings change it.</p>
    </div>
  </div>
</>
  );
}
