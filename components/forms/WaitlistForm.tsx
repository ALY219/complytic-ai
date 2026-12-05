"use client";

import { Field, useLeadForm } from "@/components/forms/fields";

export default function WaitlistForm() {
  const { submit, submitting, fieldErrors, formError, success } = useLeadForm("/api/inquiries");

  if (success) {
    return (
      <div className="form-panel">
        <div className="success-panel show">
          <div className="success-icon">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5" /></svg>
          </div>
          <h3>You&apos;re on the interest list</h3>
          <p>
            Thank you — we&apos;ll reach out when Complytic Cloud early access opens. Meanwhile, the
            open-source core is available today.
          </p>
          {success.refCode && <span className="ref-code">Reference: {success.refCode}</span>}
        </div>
      </div>
    );
  }

  return (
    <div className="form-panel">
      <h3 style={{ marginBottom: ".5rem" }}>Join the Early Access Interest List</h3>
      <p style={{ color: "var(--text2)", fontSize: ".92rem", marginBottom: "1.25rem" }}>
        We&apos;ll notify you when Complytic Cloud development reaches early access. No spam, no
        marketing sequences — one channel, product milestones only.
      </p>
      <form
        noValidate
        onSubmit={(e) => {
          e.preventDefault();
          const f = e.currentTarget;
          const val = (name: string) => {
            const el = f.elements.namedItem(name) as HTMLInputElement | null;
            return el ? el.value : "";
          };
          void submit({
            kind: "waitlist",
            email: val("email"),
            company: val("company"),
            consent: (f.elements.namedItem("consent") as HTMLInputElement)?.checked ?? false,
            website_hp: val("company_url_hp"),
          });
        }}
      >
        <div className="form-grid">
          <Field label="Work email" name="email" required errors={fieldErrors}>
            <input type="email" id="f-email" name="email" required autoComplete="email" />
          </Field>
          <Field label="Company" name="company" errors={fieldErrors}>
            <input type="text" id="f-company" name="company" autoComplete="organization" />
          </Field>
          <div className={`field full${fieldErrors.consent ? " invalid" : ""}`}>
            <label className={`consent${fieldErrors.consent ? " invalid" : ""}`} htmlFor="f-consent">
              <input type="checkbox" id="f-consent" name="consent" required />
              <span>
                I agree to be contacted about Complytic Cloud early access{" "}
                <span className="req">*</span>
              </span>
            </label>
            <span className="err-msg">{fieldErrors.consent ?? "\u00A0"}</span>
          </div>
        </div>
        <input className="hp" type="text" name="company_url_hp" tabIndex={-1} autoComplete="off" aria-hidden="true" />
        <button className="btn btn-primary btn-block" type="submit" disabled={submitting} style={{ marginTop: "1.1rem" }}>
          {submitting ? "Sending…" : "Join the Interest List"}
        </button>
        {formError && (
          <p className="form-note" role="alert" style={{ color: "var(--danger)" }}>
            {formError}
          </p>
        )}
        <p className="form-note">
          Submissions are stored in our PostgreSQL database. Complytic Cloud is planned and not
          currently available for purchase.
        </p>
      </form>
    </div>
  );
}
