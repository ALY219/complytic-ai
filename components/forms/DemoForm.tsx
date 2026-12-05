"use client";

import { Field, useLeadForm } from "@/components/forms/fields";

export default function DemoForm() {
  const { submit, submitting, fieldErrors, formError, success } = useLeadForm("/api/demo");

  if (success) {
    return (
      <div className="form-panel">
        <div className="success-panel show">
          <div className="success-icon">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5" /></svg>
          </div>
          <h3>Demo request received</h3>
          <p>
            Thank you — your request has been recorded. We&apos;ll review your use case and reply by
            email to schedule. If coverage for your stack is limited, we&apos;ll say so plainly in
            that first reply.
          </p>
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
            role: val("role"),
            use_case: val("use_case"),
            database: val("database"),
            timeline: val("timeline"),
            challenges: val("challenges"),
            additional: val("additional"),
            website_hp: val("company_url_hp"),
          });
        }}
      >
        <div className="form-grid">
          <Field label="Name" name="name" required errors={fieldErrors}>
            <input type="text" id="f-name" name="name" required autoComplete="name" />
          </Field>
          <Field label="Business email" name="email" required errors={fieldErrors}>
            <input type="email" id="f-email" name="email" required autoComplete="email" />
          </Field>
          <Field label="Company" name="company" required errors={fieldErrors}>
            <input type="text" id="f-company" name="company" required autoComplete="organization" />
          </Field>
          <Field label="Role" name="role" required errors={fieldErrors}>
            <input type="text" id="f-role" name="role" required autoComplete="organization-title" placeholder="e.g. Staff Engineer, CISO" />
          </Field>
          <Field label="AI agent use case" name="use_case" required errors={fieldErrors} full>
            <textarea id="f-use_case" name="use_case" required rows={4} placeholder="What do your agents do? Which workflows write to databases?" />
          </Field>
          <Field label="Database environment" name="database" errors={fieldErrors}>
            <input type="text" id="f-database" name="database" placeholder="e.g. PostgreSQL 15, MySQL 8, …" />
          </Field>
          <Field label="Expected timeline" name="timeline" errors={fieldErrors}>
            <select id="f-timeline" name="timeline" defaultValue="">
              <option value="">Select…</option>
              <option value="Exploring — no fixed date">Exploring — no fixed date</option>
              <option value="This quarter">This quarter</option>
              <option value="Next quarter">Next quarter</option>
              <option value="Specific date agreed later">Specific date agreed later</option>
            </select>
          </Field>
          <Field label="Current security / audit challenges" name="challenges" errors={fieldErrors} full>
            <textarea id="f-challenges" name="challenges" rows={4} placeholder="What can't you currently prove about your agents' behavior?" />
          </Field>
          <Field label="Additional information" name="additional" errors={fieldErrors} full>
            <textarea id="f-additional" name="additional" rows={3} />
          </Field>
        </div>
        <input className="hp" type="text" name="company_url_hp" tabIndex={-1} autoComplete="off" aria-hidden="true" />
        <button className="btn btn-primary btn-block btn-lg" type="submit" disabled={submitting} style={{ marginTop: "1.25rem" }}>
          {submitting ? "Sending…" : "Request Technical Demo"}
        </button>
        {formError && (
          <p className="form-note" role="alert" style={{ color: "var(--danger)" }}>
            {formError}
          </p>
        )}
        <p className="form-note">
          After you submit: we review your use case, confirm coverage honestly, and propose times by
          email. Your request is stored in our PostgreSQL database — no fake calendar booking here;
          scheduling happens over email.
        </p>
      </form>
    </div>
  );
}
