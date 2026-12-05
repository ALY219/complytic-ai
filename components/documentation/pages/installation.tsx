export default function DocInstallationPage() {
  return (
<>
<h1>Installation</h1>
            <span className="badge badge-draft">Draft — verify against repository</span>
            <p>Complytic ships as a Python package from the open-source repository. The exact package name, version and installation command are defined in the repository README and must be verified there — the pattern below shows the expected shape of the process.</p>
            <div className="codeblock"><div className="code-head"><span className="code-title">shell — draft, verify in README</span><button className="copy-btn" data-copy><svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={"2"} strokeLinecap={"round"}><rect x={"9"} y={"9"} width="11" height="11" rx={"2"} /><path d="M5 15V5a2 2 0 0 1 2-2h10" /></svg>Copy</button></div>
<pre><code>{`<span class="c"># Draft instructions — confirm the package name and pinned
# version in the repository README before use.</span>
git clone https://github.com/ALY219/complytic-receipts/<repository-name>.git
cd <repository-name>

<span class="c"># Create an isolated environment (your standard practice applies)</span>
python -m venv .venv && source .venv/bin/activate

<span class="c"># Install per the README — e.g.:</span>
pip install -e .`}</code></pre></div>
            <h2 id="verify-the-install">Verify the installation</h2>
            <p>After installing, run the project&apos;s own test suite or example scripts from the repository to confirm the toolchain works in your environment. Do not proceed to signing with production keys until this passes.</p>
            <div className="callout warn">Never install security-critical tooling without pinning and reviewing versions. Audit the source — that is the point of open source.</div>
</>
  );
}
