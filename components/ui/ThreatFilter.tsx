"use client";

import { useState } from "react";

/* Interactive threat-model table: category filter + expandable threat cards.
   Content mirrors the public threat model; informational only. */

interface Threat {
  cat: string;
  name: string;
  rows: { dt: string; dd: React.ReactNode }[];
}

const THREATS: Threat[] = [
  {
    cat: "bypass",
    name: "Direct database bypass",
    rows: [
      {
        dt: "Risk",
        dd: "An agent with independent database credentials may execute operations outside the Complytic wrapper. Those operations leave no receipts.",
      },
      {
        dt: "Current protection",
        dd: "Complytic's receipt chain does not automatically prevent such bypasses — coverage stops at unsupported paths.",
      },
      {
        dt: "Recommended mitigation",
        dd: "Restrict direct database access and route supported operations through controlled integration paths. Treat unrecorded operations as a configuration failure signal.",
      },
    ],
  },
  {
    cat: "keys",
    name: "Signing key compromise",
    rows: [
      {
        dt: "Risk",
        dd: "An attacker with access to signing credentials may generate fraudulent signatures — receipts that look valid.",
      },
      {
        dt: "Current status",
        dd: "Production-grade KMS/HSM isolation is not yet established. Keys are protected only by your environment's controls.",
      },
      { dt: "Future improvement", dd: "Isolated key management and hardened signing infrastructure are planned roadmap items." },
      {
        dt: "Recommended mitigation",
        dd: "Hold signing keys in your strongest available secret store, restrict access, and plan rotation and revocation procedures now.",
      },
    ],
  },
  {
    cat: "availability",
    name: "Signing-service availability",
    rows: [
      {
        dt: "Risk",
        dd: "If the signing process is unavailable, supported operations cannot produce receipts — evidence gaps appear in the chain.",
      },
      {
        dt: "Current protection",
        dd: "Fail-closed versus fail-open behavior is configurable at the integration level; default behavior must be reviewed for your deployment.",
      },
      {
        dt: "Recommended mitigation",
        dd: "Decide explicitly how your workflows behave when signing is down, monitor signing health, and alert on receipt gaps.",
      },
    ],
  },
  {
    cat: "tampering",
    name: "Receipt tampering after the fact",
    rows: [
      {
        dt: "Risk",
        dd: "An attacker attempts to modify or delete stored receipts to hide what an agent did.",
      },
      {
        dt: "Current protection",
        dd: "Hash chaining and signatures make modification detectable: verification fails from the first altered record onward. Deletion creates detectable gaps if successors exist.",
      },
      {
        dt: "Recommended mitigation",
        dd: "Store receipts in append-oriented storage with restricted write access, and verify chains on a schedule — detection requires someone to run it.",
      },
    ],
  },
  {
    cat: "tampering",
    name: "Truncation — hiding the tail of the chain",
    rows: [
      {
        dt: "Risk",
        dd: "Recent receipts are discarded wholesale, so the surviving chain looks intact but omits operations.",
      },
      {
        dt: "Current protection",
        dd: "Complytic does not yet provide external chain anchoring — truncation of the latest records is harder to detect than mid-chain edits.",
      },
      {
        dt: "Recommended mitigation",
        dd: "Periodically export and countersign chain heads to external storage; planned work includes stronger anchoring options.",
      },
    ],
  },
];

const CATEGORIES = [
  { id: "all", label: "All threats" },
  { id: "bypass", label: "Bypass" },
  { id: "keys", label: "Keys" },
  { id: "tampering", label: "Tampering" },
  { id: "availability", label: "Availability" },
];

export default function ThreatFilter() {
  const [filter, setFilter] = useState("all");

  return (
    <>
      <div className="chip-row" role="group" aria-label="Filter threats by category">
        {CATEGORIES.map((c) => (
          <button
            key={c.id}
            className={`chip${filter === c.id ? " active" : ""}`}
            onClick={() => setFilter(c.id)}
          >
            {c.label}
          </button>
        ))}
      </div>
      <div>
        {THREATS.filter((t) => filter === "all" || t.cat === filter).map((t) => (
          <details key={t.name} className="threat-card">
            <summary>
              {t.name}
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true"><path d="M12 5v14M5 12h14" /></svg>
            </summary>
            <div className="threat-body">
              <dl>
                {t.rows.map((row) => (
                  <div key={row.dt}>
                    <dt>{row.dt}</dt>
                    <dd>{row.dd}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </details>
        ))}
      </div>
    </>
  );
}
