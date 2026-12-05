export default function DocRepositoryPage() {
  return (
<>
<h1>Repository</h1>
            <span className="badge badge-current"><span className="dot"></span>Current</span>
            <p>The official Complytic repository is <strong>github.com/ALY219/complytic-receipts</strong> — free, MIT-licensed and developed in the open. The repository is the single source of truth for source code, runnable examples, the authoritative threat model and this project&apos;s <span className="inline-code">SECURITY.md</span> disclosure process. Its README is the entry point for developers who want to inspect, understand or use the project.</p>
            <p><a href="https://github.com/ALY219/complytic-receipts" target="_blank" rel="noopener noreferrer">Open the repository ↗</a> · <a href="https://github.com/ALY219/complytic-receipts#readme" target="_blank" rel="noopener noreferrer">Read the README ↗</a></p>
            <h2 id="what-you-will-find">What you will find</h2>
            <ul>
              <li>The Python reference implementation — receipt generation, signing, chaining.</li>
              <li>Verification tooling — the reference logic for checking chains.</li>
              <li>Examples and tests that demonstrate supported integration patterns.</li>
              <li>Security documentation, including disclosure instructions and known limitations.</li>
            </ul>
            <p>Functionality available in the repository is defined by its actual source code — verify capabilities there rather than relying on any website claim.</p>
            <h2 id="contributing">Contributing</h2>
            <p>Issues and pull requests are welcome through the repository&apos;s contribution process. Security-sensitive findings should follow the private disclosure channel in <span className="inline-code">SECURITY.md</span> — not public issues.</p>
            <p><a className="btn btn-secondary btn-sm" href="https://github.com/ALY219/complytic-receipts" target="_blank" rel="noopener noreferrer" style={{marginTop: ".5rem"}}>Open the repository ↗</a></p>
</>
  );
}
