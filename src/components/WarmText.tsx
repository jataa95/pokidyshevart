"use client";

import { useEffect, useRef } from "react";

/** Words warm from dark to light as the paragraph scrolls through the screen. Wrap words in *stars* to make them glow. */
export default function WarmText({ text }: { text: string }) {
  const ref = useRef<HTMLParagraphElement>(null);
  const words = text.split(" ").map((w) => ({ w: w.replace(/\*/g, ""), glow: w.includes("*") }));

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const spans = Array.from(el.querySelectorAll("span"));
    let raf = 0;
    const update = () => {
      raf = 0;
      const r = el.getBoundingClientRect();
      const vh = window.innerHeight;
      const p = Math.min(1, Math.max(0, (vh * 0.85 - r.top) / (r.height + vh * 0.35)));
      const n = Math.round(p * spans.length);
      spans.forEach((s, i) => s.classList.toggle("on", i < n));
    };
    const on = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      spans.forEach((s) => s.classList.add("on"));
      return;
    }
    update();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  return (
    <p ref={ref} className="warm" aria-label={text.replace(/\*/g, "")}>
      {words.map(({ w, glow }, i) => (
        <span key={i} className={glow ? "glow" : undefined} aria-hidden="true">
          {w}{" "}
        </span>
      ))}
    </p>
  );
}
