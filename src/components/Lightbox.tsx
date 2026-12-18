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
    <div
      className="lb open"
      role="dialog"
      aria-modal="true"
      aria-label="Artwork viewer"
      onClick={(e) => e.target === e.currentTarget && onChange(null)}
    >
      <button ref={closeRef} className="x" aria-label="Close" onClick={() => onChange(null)}>
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}><path d="M6 6l12 12M18 6L6 18" /></svg>
      </button>
      {slides.length > 1 && (
        <button className="pv" aria-label="Previous" onClick={() => go(-1)}>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}><path d="M15 6l-6 6 6 6" /></svg>
        </button>
      )}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={`/images/${s.src}`} alt={`${s.title}, ${s.medium}`} />
      {slides.length > 1 && (
        <button className="nx" aria-label="Next" onClick={() => go(1)}>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}><path d="M9 6l6 6-6 6" /></svg>
        </button>
      )}
      <div className="cap">
        <b>{s.title}</b>
        <span>{s.medium}</span>
      </div>
    </div>
  );
}
