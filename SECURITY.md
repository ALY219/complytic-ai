# Security Policy

## Supported versions

The site is deployed as a single application; always run the latest release.

## Reporting a vulnerability

Report security issues privately — do not open public GitHub issues for
security reports.

- **Website (this repository):** contact the maintainers through a private
  channel listed in the repository's contact information or via GitHub
  Security Advisories ("Report a vulnerability" on the Security tab).
- **The Complytic receipts implementation:** follow `SECURITY.md` in
  <https://github.com/ALY219/complytic-receipts>.

Please include: affected component, reproduction steps or proof of concept, and
your impact assessment.

## Our commitments

- Prompt acknowledgment of reports.
- No legal action against good-faith research within this policy's scope.
- Public credit after resolution, unless you prefer anonymity.
- Honest updates of the public threat model when findings change it.

## Scope notes

**In scope:** this website and its API endpoints (`/api/contact`,
`/api/demo`, `/api/inquiries`), the build configuration, and the open-source
reference implementation.

**Out of scope:** social engineering, volumetric denial-of-service, physical
attacks, testing against systems you do not own or operate, and spam
submission volume testing beyond the published rate limits.

## Data handling

Form submissions store: name, email, optional company/title/website, message
content, consent flag, a SHA-256 hash of the client IP (never the raw address)
and a reference code. Raw IP addresses are not stored. See the site's Privacy
Policy page for the full statement.

## Built-in protections

- Server-side Zod validation on every endpoint (client checks are convenience only)
- Honeypot + minimum-fill-time anti-spam checks
- Per-IP rate limiting with configurable windows
- Parameterized queries via Prisma (no string-built SQL)
- React output escaping (no `dangerouslySetInnerHTML` for user input)
- CSP, `X-Frame-Options: DENY`, `nosniff`, `Referrer-Policy`,
  `Permissions-Policy` security headers (`next.config.ts`)
- No secrets in the repository — all credentials via environment variables
