"use client";

import { useEffect } from "react";

/* Delegated copy-to-clipboard handler for all [data-copy] code buttons. */

export default function CopyHandler() {
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const btn = (e.target as HTMLElement).closest("[data-copy]") as HTMLElement | null;
      if (!btn) return;
      const pre = btn.closest(".codeblock")?.querySelector("pre");
      if (!pre) return;
      navigator.clipboard
        .writeText(pre.innerText)
        .then(() => {
          const old = btn.innerHTML;
          btn.textContent = "Copied ✓";
          setTimeout(() => {
            btn.innerHTML = old;
          }, 1600);
        })
        .catch(() => {});
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  return null;
}
