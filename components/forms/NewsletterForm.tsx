"use client";

import { useLeadForm } from "@/components/forms/fields";

export default function NewsletterForm() {
  const { submit, submitting, formError, success } = useLeadForm("/api/inquiries");

  return (
    <form
      className="newsletter"
      aria-label="Newsletter signup"
      noValidate
      onSubmit={(e) => {
        e.preventDefault();
        const form = e.currentTarget;
        const email = (form.elements.namedItem("email") as HTMLInputElement)?.value ?? "";
        void submit({ kind: "newsletter", email, website_hp: (form.elements.namedItem("website_hp") as HTMLInputElement)?.value ?? "" }).then((r) => {
          if (r.status === 200) form.reset();
        });
      }}
    >
      <input type="email" name="email" placeholder="Work email — updates" aria-label="Email for newsletter" required />
      <input className="hp" type="text" name="website_hp" tabIndex={-1} autoComplete="off" aria-hidden="true" />
      <button className="btn btn-primary btn-sm" type="submit" disabled={submitting}>
        {submitting ? "…" : "Subscribe"}
      </button>
      {(success || formError) && (
        <p className="nl-msg" aria-live="polite">
          {success
            ? success.duplicate
              ? "✓ You're already subscribed."
              : "✓ Subscribed — product milestones only, no marketing sequences."
            : formError}
        </p>
      )}
    </form>
  );
}
