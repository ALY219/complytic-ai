"use client";

import { useMemo, useState } from "react";

/* Interactive hash-chain demonstration.
   Computes real SHA-256 hashes in the browser (synchronous implementation
   below) so visitors can watch a tamper attempt invalidate every subsequent
   receipt. Conceptual demo only — not a live verification service. */

function sha256(input: string): string {
  const K = [
    0x428a2f98, 0x71374491, 0xb5c0fbcf, 0xe9b5dba5, 0x3956c25b, 0x59f111f1, 0x923f82a4, 0xab1c5ed5,
    0xd807aa98, 0x12835b01, 0x243185be, 0x550c7dc3, 0x72be5d74, 0x80deb1fe, 0x9bdc06a7, 0xc19bf174,
    0xe49b69c1, 0xefbe4786, 0x0fc19dc6, 0x240ca1cc, 0x2de92c6f, 0x4a7484aa, 0x5cb0a9dc, 0x76f988da,
    0x983e5152, 0xa831c66d, 0xb00327c8, 0xbf597fc7, 0xc6e00bf3, 0xd5a79147, 0x06ca6351, 0x14292967,
    0x27b70a85, 0x2e1b2138, 0x4d2c6dfc, 0x53380d13, 0x650a7354, 0x766a0abb, 0x81c2c92e, 0x92722c85,
    0xa2bfe8a1, 0xa81a664b, 0xc24b8b70, 0xc76c51a3, 0xd192e819, 0xd6990624, 0xf40e3585, 0x106aa070,
    0x19a4c116, 0x1e376c08, 0x2748774c, 0x34b0bcb5, 0x391c0cb3, 0x4ed8aa4a, 0x5b9cca4f, 0x682e6ff3,
    0x748f82ee, 0x78a5636f, 0x84c87814, 0x8cc70208, 0x90befffa, 0xa4506ceb, 0xbef9a3f7, 0xc67178f2,
  ];
  const H = [0x6a09e667, 0xbb67ae85, 0x3c6ef372, 0xa54ff53a, 0x510e527f, 0x9b05688c, 0x1f83d9ab, 0x5be0cd19];
  const bytes = new TextEncoder().encode(input);
  const l = bytes.length;
  const padded = new Uint8Array(((l + 8) >> 6 << 6) + 64);
  padded.set(bytes);
  padded[l] = 0x80;
  const dv = new DataView(padded.buffer);
  dv.setUint32(padded.length - 8, Math.floor(l / 536870912) >>> 0);
  dv.setUint32(padded.length - 4, (l << 3) >>> 0);
  const w = new Array<number>(64);
  const rotr = (x: number, n: number) => (x >>> n) | (x << (32 - n));
  for (let off = 0; off < padded.length; off += 64) {
    for (let i = 0; i < 16; i++) w[i] = dv.getUint32(off + i * 4);
    for (let i = 16; i < 64; i++) {
      const s0 = rotr(w[i - 15], 7) ^ rotr(w[i - 15], 18) ^ (w[i - 15] >>> 3);
      const s1 = rotr(w[i - 2], 17) ^ rotr(w[i - 2], 19) ^ (w[i - 2] >>> 10);
      w[i] = (w[i - 16] + s0 + w[i - 7] + s1) | 0;
    }
    let a = H[0], b = H[1], c = H[2], d = H[3], e = H[4], f = H[5], g = H[6], h = H[7];
    for (let i = 0; i < 64; i++) {
      const S1 = rotr(e, 6) ^ rotr(e, 11) ^ rotr(e, 25);
      const ch = (e & f) ^ (~e & g);
      const t1 = (h + S1 + ch + K[i] + w[i]) | 0;
      const S0 = rotr(a, 2) ^ rotr(a, 13) ^ rotr(a, 22);
      const maj = (a & b) ^ (a & c) ^ (b & c);
      const t2 = (S0 + maj) | 0;
      h = g; g = f; f = e; e = (d + t1) | 0; d = c; c = b; b = a; a = (t1 + t2) | 0;
    }
    H[0] = (H[0] + a) | 0; H[1] = (H[1] + b) | 0; H[2] = (H[2] + c) | 0; H[3] = (H[3] + d) | 0;
    H[4] = (H[4] + e) | 0; H[5] = (H[5] + f) | 0; H[6] = (H[6] + g) | 0; H[7] = (H[7] + h) | 0;
  }
  return H.map((x) => ("00000000" + ((x >>> 0).toString(16))).slice(-8)).join("");
}

interface Receipt {
  id: string;
  data: string;
  tampered: boolean;
  hash: string;
  prev: string;
  status: "ok" | "bad";
}

const SEED = [
  { id: "rcpt_0301", data: "agent://ops-bot-7f3a | db.update | accounts.balance | delta=-412.50" },
  { id: "rcpt_0302", data: "agent://ops-bot-7f3a | db.insert | ledger.entries | ref=INV-2211" },
  { id: "rcpt_0303", data: "agent://recon-agent-01 | db.update | claims.status | to=approved" },
  { id: "rcpt_0304", data: "agent://recon-agent-01 | db.update | claims.payout | amt=1,240.00" },
];

function buildChain(tamperIdx: number): Receipt[] {
  const recs: Receipt[] = [];
  let prev = "GENESIS";
  for (let i = 0; i < SEED.length; i++) {
    let data = SEED[i].data;
    let tampered = false;
    if (i === tamperIdx) {
      data = data.replace("ref=INV-2211", "ref=INV-9999");
      tampered = true;
    }
    const h = sha256(prev + "|" + data);
    recs.push({ id: SEED[i].id, data, tampered, hash: h, prev, status: "ok" });
    prev = h;
  }
  return recs;
}

function verify(chain: Receipt[]): { chain: Receipt[]; firstBad: number } {
  const pristine = buildChain(-1);
  const out = chain.map((r, i) => {
    if (r.tampered) return { ...r, status: "bad" as const };
    const expected = pristine[i].hash;
    const linkOk = i === 0 ? r.prev === "GENESIS" : r.prev === chain[i - 1].hash;
    return { ...r, status: r.hash === expected && linkOk ? ("ok" as const) : ("bad" as const) };
  });
  return { chain: out, firstBad: out.findIndex((r) => r.status !== "ok") };
}

export default function ChainDemo() {
  const [state, setState] = useState<{ chain: Receipt[]; firstBad: number; touched: boolean }>(
    () => ({ chain: buildChain(-1), firstBad: -1, touched: false }),
  );

  const tamper = () => {
    const { chain, firstBad } = verify(buildChain(1));
    setState({ chain, firstBad, touched: true });
  };
  const reset = () => setState({ chain: buildChain(-1), firstBad: -1, touched: false });

  const verdict = useMemo(() => {
    if (!state.touched) return null;
    if (state.firstBad === -1) {
      return (
        <>
          <strong style={{ color: "var(--emerald)" }}>Chain verified.</strong> All 4 receipts valid —
          every hash recomputes correctly and every link matches.
        </>
      );
    }
    return (
      <>
        <strong style={{ color: "var(--danger)" }}>Verification failed at receipt {state.firstBad + 1}.</strong>{" "}
        Content no longer matches its recorded hash
        {state.firstBad > 0 ? ` and the link from receipt ${state.firstBad} is broken` : ""}. Every
        subsequent receipt is now unprovable — this is exactly what an auditor would see.
      </>
    );
  }, [state]);

  return (
    <>
      <div className="hash-demo" style={{ maxWidth: "620px", marginInline: "auto" }}>
        {state.chain.map((r) => (
          <div key={r.id} className={`hd-receipt${r.status !== "ok" ? " tampered" : ""}`}>
            <span className="hd-name">{r.id}</span>
            <span className="hd-data">{r.data}</span>
            <span className={`hd-status ${r.status === "ok" ? "hd-ok" : "hd-bad"}`}>
              {r.status === "ok" ? "VALID" : r.tampered ? "TAMPERED" : "INVALID"}
            </span>
            <span className="hd-hash">
              <span style={{ color: "var(--muted)" }}>hash</span> {r.hash.slice(0, 16)}…{" "}
              <span style={{ color: "var(--muted)" }}>prev</span>{" "}
              {r.prev === "GENESIS" ? "000…000" : r.prev.slice(0, 16) + "…"}
            </span>
          </div>
        ))}
      </div>
      <div
        className="center-cta"
        style={{ display: "flex", gap: ".9rem", justifyContent: "center", flexWrap: "wrap" }}
      >
        <button className="btn btn-secondary" onClick={tamper}>
          Tamper with receipt 02
        </button>
        <button className="btn btn-ghost" onClick={reset}>
          Reset demo
        </button>
      </div>
      <p
        className="lead"
        style={{ textAlign: "center", maxWidth: "40rem", margin: "1.5rem auto 0", fontSize: ".92rem" }}
        role="status"
        aria-live="polite"
      >
        {verdict ?? ""}
      </p>
    </>
  );
}
