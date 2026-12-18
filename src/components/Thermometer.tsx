"use client";

import { useEffect, useRef } from "react";

/** Fixed scroll readout: the page "warms" from cold to body temperature as you scroll. */
export default function Thermometer() {
  const dot = useRef<HTMLSpanElement>(null);
  const read = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const p = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
      if (dot.current) dot.current.style.bottom = `${p * 100}%`;
      if (read.current) read.current.textContent = `${(4 + p * 32.6).toFixed(1)} °C`;
    };
    const on = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", on, { passive: true });
    window.addEventListener("resize", on);
    return () => {
      window.removeEventListener("scroll", on);
      window.removeEventListener("resize", on);
      cancelAnimationFrame(raf);
    };
  }, []);
  return (
    <div className="thermo" aria-hidden="true">
      <span className="read" ref={read}>4.0 °C</span>
      <span className="bar">
        <span className="dot" ref={dot} />
      </span>
    </div>
  );
}
