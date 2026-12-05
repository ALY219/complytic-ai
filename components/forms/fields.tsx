"use client";

import { useRef, useState } from "react";

/* Shared client-side form plumbing: honeypot + render-time timestamp are
   attached automatically; the server re-validates everything independently. */

export interface SubmitResult {
  status: number;
  data: { ok?: boolean; refCode?: string; error?: string; fieldErrors?: Record<string, string>; duplicate?: boolean };
}

export function useLeadForm(endpoint: string) {
  const renderedAt = useRef(Date.now());
  const [submitting, setSubmitting] = useState(false);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [formError, setFormError] = useState<string | null>(null);
  const [success, setSuccess] = useState<{ refCode: string | null; duplicate?: boolean } | null>(null);

  async function submit(payload: Record<string, unknown>): Promise<SubmitResult> {
    setSubmitting(true);
    setFieldErrors({});
    setFormError(null);
    try {
      const res = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...payload, renderedAt: renderedAt.current }),
      });
      const data = (await res.json().catch(() => ({}))) as SubmitResult["data"];
      if (res.status === 422 && data.fieldErrors) {
        setFieldErrors(data.fieldErrors);
        setFormError(data.error ?? "Please review the highlighted fields.");
      } else if (res.ok && data.ok) {
        setSuccess({ refCode: data.refCode ?? null, duplicate: data.duplicate });
      } else {
        setFormError(data.error ?? "Something went wrong — please try again later.");
      }
      return { status: res.status, data };
    } catch {
      setFormError("Network error — please check your connection and try again.");
      return { status: 0, data: {} };
    } finally {
      setSubmitting(false);
    }
  }

  return { submit, submitting, fieldErrors, formError, success };
}

export function Field({
  label,
  name,
  required,
  errors,
  children,
  full,
}: {
  label: React.ReactNode;
  name: string;
  required?: boolean;
  errors: Record<string, string>;
  children: React.ReactNode;
  full?: boolean;
}) {
  const invalid = Boolean(errors[name]);
  return (
    <div className={`field${full ? " full" : ""}${invalid ? " invalid" : ""}`}>
      <label htmlFor={`f-${name}`}>
        {label} {required && <span className="req">*</span>}
      </label>
      {children}
      <span className="err-msg">{invalid ? errors[name] : "\u00A0"}</span>
    </div>
  );
}
