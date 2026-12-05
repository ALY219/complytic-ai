export default function AcceptableUsePage() {
  return (
<>
<div className="section" style={{paddingTop: "clamp(7rem,12vw,8.5rem)"}}>
    <div className="container prose">
      <span className="badge badge-illustrative">Legal template</span>
      <h1 style={{fontSize: "clamp(1.8rem,3.5vw,2.4rem)", margin: ".8rem 0 1.5rem"}}>Acceptable Use Policy</h1>
      <p className="lead" style={{fontSize: ".9rem"}}>This template describes acceptable use of this website and its forms. It must be reviewed with qualified legal counsel before production use.</p>
      <h2 id="au-forms">Forms and communications</h2>
      <p>Forms on this site are for legitimate business and technical inquiries only. Do not submit spam; do not send automated bulk submissions; do not use another person&apos;s identity or email; do not submit content that is unlawful, harassing or malicious. Submissions containing malware or injection payloads will be discarded and may be reported.</p>
      <h2 id="au-software">The software</h2>
      <p>The MIT-licensed core may be used under its license terms, including commercially. You may not use Complytic, or any services derived from it, to violate law or others&apos; rights; to attempt unauthorized access to systems you do not own; or to generate evidence records intended to mislead investigations. Misrepresentation of signed records&apos; provenance is misuse of the project&apos;s purpose.</p>
      <h2 id="au-testing">Security testing</h2>
      <p>Security research on the open-source code is welcome under the disclosure policy. Testing this website&apos;s infrastructure beyond that policy — load attacks, credential stuffing, scanning of systems you do not operate — is not permitted.</p>
      <h2 id="au-enforcement">Enforcement</h2>
      <p>Violations may result in refusal of service, removal of content and, where legally warranted, notification of authorities. We interpret this policy reasonably and in the spirit in which it is published: enabling trustworthy, verifiable use of AI agents.</p>
    </div>
  </div>
</>
  );
}
