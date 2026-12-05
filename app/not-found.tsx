import Link from "next/link";

export default function NotFound() {
  return (
    <div className="notfound container">
      <h1>404</h1>
      <p className="lead" style={{ marginBottom: "2rem" }}>
        This page isn&apos;t in the chain. (Hash verification: failed.)
      </p>
      <div className="hero-actions" style={{ justifyContent: "center" }}>
        <Link className="btn btn-primary" href="/">
          Back to Home
        </Link>
        <Link className="btn btn-secondary" href="/documentation/introduction">
          Documentation
        </Link>
      </div>
    </div>
  );
}
