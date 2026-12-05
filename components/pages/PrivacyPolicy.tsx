export default function PrivacyPolicyPage() {
  return (
<>
<div className="section" style={{paddingTop: "clamp(7rem,12vw,8.5rem)"}}>
    <div className="container prose">
      <span className="badge badge-illustrative">Legal template</span>
      <h1 style={{fontSize: "clamp(1.8rem,3.5vw,2.4rem)", margin: ".8rem 0 1.5rem"}}>Privacy Policy</h1>
      <p className="lead" style={{fontSize: ".9rem"}}>This policy is provided as a starting template for the site operator and must be adapted with qualified legal counsel before production use, particularly regarding GDPR, CCPA or other applicable regimes.</p>
      <h2 id="pp-data">Data we process</h2>
      <p>When you submit a contact inquiry, demo request, newsletter subscription or cloud interest-list entry, we process the information you provide: name, work email, company, job title, website, and the content of your message or use-case description. We process this data solely to respond to your inquiry and, where you have consented, to send you the specific communications you requested.</p>
      <p>The legal basis for processing is your consent, given through the consent checkbox on each form, and our legitimate interest in responding to business inquiries.</p>
      <h2 id="pp-cookies">Cookies and analytics</h2>
      <p>This website is privacy-conscious by design: it sets no advertising cookies and runs no analytics unless analytics integration has been explicitly configured by the operator. When analytics are enabled, they are configured to respect your consent choices. Newsletter and waitlist functionality is used only with the email address you supply.</p>
      <h2 id="pp-retention">Retention</h2>
      <p>Inquiry and demo-request records are retained only as long as needed to handle your request and any follow-up engagement, then deleted or anonymized. Interest-list entries are retained until you unsubscribe or the list is retired.</p>
      <h2 id="pp-rights">Your rights</h2>
      <p>You may request access to, correction of, or deletion of your personal data at any time, and withdraw consent for future contact. Use the contact page to make such requests; we respond within a reasonable period.</p>
      <h2 id="pp-security">Security</h2>
      <p>Form submissions are transmitted over HTTPS and stored in a database with access restricted to the Complytic team handling inquiries. We do not store payment details through this website. No system is perfectly secure; we apply proportionate technical and organizational measures and treat reported vulnerabilities per our disclosure process.</p>
      <h2 id="pp-changes">Changes</h2>
      <p>Material changes to this policy will be reflected on this page. The version in effect when you submit data governs that submission.</p>
    </div>
  </div>
</>
  );
}
