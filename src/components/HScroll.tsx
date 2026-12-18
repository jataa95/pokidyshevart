"use client";

import { useEffect, useRef } from "react";

/** Vertical scrolling moves the track sideways while the section stays pinned. */
export default function HScroll({ children }: { children: React.ReactNode }) {
  const outer = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const o = outer.current, t = track.current;
    if (!o || !t) return;
    let raf = 0;
    const size = () => {
      const dist = t.scrollWidth - window.innerWidth;
      o.style.height = `${window.innerHeight + Math.max(0, dist)}px`;
      update();
    };
    const update = () => {
      raf = 0;
      const dist = Math.max(0, t.scrollWidth - window.innerWidth);
      const p = dist ? Math.min(1, Math.max(0, -o.getBoundingClientRect().top / dist)) : 0;
      t.style.transform = `translate3d(${-p * dist}px,0,0)`;
      o.style.setProperty("--p", String(p));
    };
    const on = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    size();
    const ro = new ResizeObserver(size);
    ro.observe(t);
    window.addEventListener("scroll", on, { passive: true });
    window.addEventListener("resize", size);
    return () => {
      ro.disconnect();
      window.removeEventListener("scroll", on);
      window.removeEventListener("resize", size);
    };
  }, []);

  return (
    <div className="hscroll" ref={outer}>
      <div className="pin">
        <div className="track" ref={track}>
          {children}
        </div>
        <div className="progress" aria-hidden="true">
          <i />
        </div>
      </div>
    </div>
  );
}
