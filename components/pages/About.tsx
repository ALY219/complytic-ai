
import Image from "next/image";
import Link from "next/link";

export default function AboutPage() {
  return (
    <>
      <div className="hero" style={{ paddingTop: "clamp(7rem,13vw,9rem)" }}>
        <div className="grid-lines" aria-hidden="true"></div>
        <div className="container">
          <span className="badge hero-label">About</span>
          <h1
            className="hero-title"
            style={{
              fontSize: "clamp(2.1rem,4.4vw,3.3rem)",
              maxWidth: "54rem",
            }}
          >
            Building a more verifiable foundation for{" "}
            <span className="grad-text">autonomous AI</span>.
          </h1>
          <p className="hero-sub">
            Complytic exists because a growing share of the world&apos;s
            important data is now written by software nobody is watching — and
            because trust in that software should come from evidence, not
            assertions.
          </p>
        </div>
      </div>

      <div className="section" style={{ paddingTop: "0" }}>
        <div className="container">
          <div
            className="grid-2 reveal"
            style={{
              gap: "clamp(2.5rem,5vw,4rem)",
              alignItems: "start",
            }}
          >
            <div className="prose" style={{ maxWidth: "none" }}>
              <h2 style={{ marginTop: "0" }}>Why Complytic exists</h2>
              <p>
                Autonomous agents have crossed a line that enterprise software
                spent decades establishing: they now modify production business
                data on their own judgment. The controls built for human
                operators — approvals, reviews, audit trails — were never
                designed for software that acts in milliseconds and reasons
                for itself.
              </p>
              <p>
                When we looked at how teams actually handle this today, the
                same answer kept appearing: logs. Yet agent logs are typically
                produced by the agent framework itself, stored in systems the
                agent can influence, and readable by anyone privileged enough
                to change them. As evidence, they are the weakest possible
                witness — and they are what most teams rely on.
              </p>
              <p>
                Complytic is our answer: an open-source tool that creates{" "}
                <strong>
                  cryptographically signed, hash-linked execution receipts
                </strong>{" "}
                for supported agent database operations, with verification
                logic anyone can run. Not a policy engine, not a monitoring
                platform — evidence infrastructure for the age of autonomous
                software.
              </p>

              <h2>The problem of trusting agent-generated logs</h2>
              <p>
                The party that generates a record is rarely the best party to
                vouch for it. An application&apos;s logs describe what the
                application believes happened; a compromised or misbehaving
                component can write logs as confidently as it writes data.
                Privileged operators can edit them silently. Independent
                integrity verification — the property that separates evidence
                from narrative — is usually absent entirely.
              </p>
              <p>
                With human actions, investigation can fall back on interviews,
                approvals and witnesses. With agents, the receipt chain may be
                the only witness. It should at least be one that cannot quietly
                change its story.
              </p>

              <h2>Why open source, why cryptography</h2>
              <p>
                Trust infrastructure cannot be proprietary. If the logic that
                verifies your evidence is a black box, you have simply moved
                the trust problem from your logs to your vendor. We chose MIT
                licensing and published verification because the strongest
                kind of trust is the kind you can reproduce yourself: read the
                code, run the verifier, reimplement it if you wish.
              </p>
              <p>
                Cryptography does the same job for records that it does for
                messages: it replaces &quot;believe me&quot; with
                &quot;check it&quot;. Signatures bind receipts to keys; hash
                chains bind receipts to each other. Neither requires trusting
                the system that produced them.
              </p>

              <h2>Our technical philosophy</h2>
              <p>
                Three principles shape everything we build.{" "}
                <strong>Evidence over prevention:</strong> Complytic records
                and verifies what happened through supported paths; preventing
                actions is the job of access controls and, eventually, policy
                engines — a scope we refuse to blur.{" "}
                <strong>Honesty over marketing:</strong> we publish our threat
                model, our pre-alpha status and our limitations on the same
                pages where we sell, because trust that is marketed rather than
                verified is exactly the problem we exist to solve.{" "}
                <strong>Simplicity over coverage theater:</strong> a receipt
                chain that covers fewer operations but honestly states its
                boundary is worth more than one that implies more than it
                proves.
              </p>

              <h2>Our commitment to transparency</h2>
              <p>
                We commit to publishing what we know and what we don&apos;t:
                current capabilities separated from roadmap items, limitations
                stated in plain language, and claims sized to the code that
                ships. When this page can say more about the people and history
                behind Complytic, it will — from the project&apos;s own
                published configuration, not from invented biographies.
              </p>
            </div>

            <div>
              <div
                className="card reveal"
                style={{
                  position: "sticky",
                  top: "96px",
                  textAlign: "center",
                }}
              >
                <Image
                  src="/images/logo-lockup.png"
                  alt="Complytic logo"
                  width={900}
                  height={444}
                  sizes="240px"
                  style={{
                    width: "240px",
                    height: "auto",
                    margin: "0 auto 1.5rem",
                  }}
                />

                <p
                  style={{
                    color: "var(--text2)",
                    fontSize: ".92rem",
                    marginBottom: "1.2rem",
                  }}
                >
                  Cryptographic Proof for AI Agent Execution.
                </p>

                <div
                  style={{
                    display: "grid",
                    gap: ".65rem",
                    textAlign: "left",
                  }}
                >
                  <div
                    className="form-side-item"
                    style={{ borderBottom: "none", paddingBottom: "0" }}
                  >
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M12 3l8 4v5c0 5-3.5 8-8 9-4.5-1-8-4-8-9V7l8-4Z" />
                    </svg>
                    <div>
                      <h4>Open-source core</h4>
                      <p>MIT-licensed, publicly reviewable, free forever.</p>
                    </div>
                  </div>

                  <div
                    className="form-side-item"
                    style={{ borderBottom: "none", paddingBottom: "0" }}
                  >
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M15 7h3a3 3 0 0 1 3 3v4a3 3 0 0 1-3 3h-3M9 17H6a3 3 0 0 1-3-3v-4a3 3 0 0 1 3-3h3M8 12h8" />
                    </svg>
                    <div>
                      <h4>Transparent verification</h4>
                      <p>Public threat model, published limitations.</p>
                    </div>
                  </div>

                  <div
                    className="form-side-item"
                    style={{ borderBottom: "none", paddingBottom: "0" }}
                  >
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <circle cx="11" cy="11" r="7" />
                      <path d="m20 20-3.5-3.5" />
                    </svg>
                    <div>
                      <h4>Commercial expertise</h4>
                      <p>
                        Assessments, pilots and production readiness around the
                        core.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div
            className="cta-final section-tight reveal"
            style={{ textAlign: "center" }}
          >
            <h2
              style={{
                fontSize: "clamp(1.6rem,3.2vw,2.2rem)",
                marginBottom: "1rem",
              }}
            >
              Trust should be verifiable.
            </h2>

            <div
              className="hero-actions"
              style={{ justifyContent: "center" }}
            >
              <Link
                href="/contact?type=General Inquiry"
                className="btn btn-primary"
              >
                Get in Touch
              </Link>

              <a
                className="btn btn-secondary"
                href="https://github.com/ALY219/complytic-receipts"
                target="_blank"
                rel="noopener noreferrer"
              >
                Explore GitHub
              </a>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
