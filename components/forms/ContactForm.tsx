"use client";

import { Field, useLeadForm } from "@/components/forms/fields";

const INQUIRY_TYPES = [
  "Security Assessment",
  "Implementation Pilot",
  "Advanced Integration",
  "Production Readiness",
  "Technical Support",
  "Workshop",
  "Open-source / Technical Question",
  "General Inquiry",
];

export default function ContactForm() {
  const { submit, submitting, fieldErrors, formError, success } = useLeadForm("/api/contact");

  if (success) {
    return (
      <div className="form-panel">
        <div className="success-panel show">
          <div className="success-icon">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5" /></svg>
          </div>
          <h3>Inquiry received</h3>
          <p>Thank you — your inquiry has been recorded. We&apos;ll respond at the email address you provided.</p>
          {success.refCode && <span className="ref-code">Reference: {success.refCode}</span>}
        </div>
      </div>
    );
  }

  return (
    <div className="form-panel">
      <form
        noValidate
        onSubmit={(e) => {
          e.preventDefault();
          const f = e.currentTarget;
          const val = (name: string) => {
            const el = f.elements.namedItem(name) as HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement | null;
            return el ? el.value : "";
          };
          void submit({
            name: val("name"),
            email: val("email"),
            company: val("company"),
            job_title: val("job_title"),
            website: val("website"),
            inquiry_type: val("inquiry_type"),
            message: val("message"),
            consent: (f.elements.namedItem("consent") as HTMLInputElement)?.checked ?? false,
            website_hp: val("website_hp"),
          });
        }}
      >
        <div className="form-grid">
          <Field label="Name" name="name" required errors={fieldErrors}>
            <input type="text" id="f-name" name="name" required autoComplete="name" />
          </Field>
          <Field label="Work email" name="email" required errors={fieldErrors}>
            <input type="email" id="f-email" name="email" required autoComplete="email" />
          </Field>
          <Field label="Company" name="company" errors={fieldErrors}>
            <input type="text" id="f-company" name="company" autoComplete="organization" />
          </Field>
          <Field label="Job title" name="job_title" errors={fieldErrors}>
            <input type="text" id="f-job_title" name="job_title" autoComplete="organization-title" />
          </Field>
          <Field label="Company website" name="website" errors={fieldErrors}>
            <input type="url" id="f-website" name="website" placeholder="https://" autoComplete="url" />
          </Field>
          <Field label="Inquiry type" name="inquiry_type" required errors={fieldErrors}>
            <select id="f-inquiry_type" name="inquiry_type" required defaultValue="">
              <option value="" disabled>
                Select…
              </option>
              {INQUIRY_TYPES.map((t) => (
                <option key={t} value={t}>
                  {t}
                </option>
              ))}
            </select>
          </Field>
          <Field label="Message" name="message" required errors={fieldErrors} full>
            <textarea
              id="f-message"
              name="message"
              required
              rows={5}
              placeholder="What are your agents doing, and what would you like to verify?"
            />
          </Field>
          <div className={`field full${fieldErrors.consent ? " invalid" : ""}`}>
            <label className={`consent${fieldErrors.consent ? " invalid" : ""}`} htmlFor="f-consent">
              <input type="checkbox" id="f-consent" name="consent" required />
              <span>
                I consent to Complytic storing this inquiry and responding to it by email.{" "}
                <span className="req">*</span>
              </span>
            </label>
            <span className="err-msg">{fieldErrors.consent ?? "\u00A0"}</span>
          </div>
        </div>
        <input className="hp" type="text" name="website_hp" tabIndex={-1} autoComplete="off" aria-hidden="true" />
        <button className="btn btn-primary btn-block btn-lg" type="submit" disabled={submitting} style={{ marginTop: "1.25rem" }}>
          {submitting ? "Sending…" : "Send Inquiry"}
        </button>
        {formError && (
          <p className="form-note" role="alert" style={{ color: "var(--danger)" }}>
            {formError}
          </p>
        )}
        <p className="form-note">
          We reply to serious inquiries within a few business days. Submissions are stored in our
          PostgreSQL database and used only to respond to your request.
        </p>
      </form>
    </div>
  );
}
