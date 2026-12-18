"use client";

import { useCallback, useEffect, useRef } from "react";

export type Slide = { src: string; title: string; medium: string };
type Props = { slides: Slide[]; index: number | null; onChange: (i: number | null) => void };

export default function Lightbox({ slides, index, onChange }: Props) {
  const closeRef = useRef<HTMLButtonElement>(null);
  const open = index !== null && slides.length > 0;
  const go = useCallback(
    (d: number) => index !== null && onChange((index + d + slides.length) % slides.length),
    [index, slides.length, onChange],
  );

  useEffect(() => {
    if (!open) return;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    const key = (e: KeyboardEvent) => {
      if (e.key === "Escape") onChange(null);
      if (e.key === "ArrowRight") go(1);
      if (e.key === "ArrowLeft") go(-1);
    };
    window.addEventListener("keydown", key);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", key);
    };
  }, [open, go, onChange]);

  if (!open) return null;
  const s = slides[index];
  return (
    <div className="lb" role="dialog" aria-modal="true" aria-label="Artwork viewer" onClick={(e) => e.target === e.currentTarget && onChange(null)}>
      <button ref={closeRef} className="ctl x" onClick={() => onChange(null)}>Close ×</button>
      {slides.length > 1 && <button className="ctl pv" onClick={() => go(-1)} aria-label="Previous">← Prev</button>}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img key={s.src} src={`/images/${s.src}`} alt={`${s.title}, ${s.medium}`} style={{ animation: "fade .5s" }} />
      {slides.length > 1 && <button className="ctl nx" onClick={() => go(1)} aria-label="Next">Next →</button>}
      <div className="cap">
        <b>{s.title}</b>
        <span className="mono dim">{s.medium} · {index + 1}/{slides.length}</span>
      </div>
    </div>
  );
}
