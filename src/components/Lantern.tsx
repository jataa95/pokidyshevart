"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

type Props = { src: string; alt: string; caption: React.ReactNode; children: React.ReactNode };

/** Full-screen painting kept in darkness; the pointer works as a lantern that lights it up. */
export default function Lantern({ src, alt, caption, children }: Props) {
  const ref = useRef<HTMLElement>(null);
  const [auto, setAuto] = useState(true);
  const [touched, setTouched] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const fine = window.matchMedia("(pointer: fine)").matches;
    if (!fine) return; // touch screens: the light drifts on its own
    let raf = 0;
    let x = 0.6, y = 0.55, tx = x, ty = y;
    const loop = () => {
      x += (tx - x) * 0.12;
      y += (ty - y) * 0.12;
      el.style.setProperty("--mx", `${x * 100}%`);
      el.style.setProperty("--my", `${y * 100}%`);
      raf = Math.abs(tx - x) + Math.abs(ty - y) > 0.0005 ? requestAnimationFrame(loop) : 0;
    };
    const move = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      tx = (e.clientX - r.left) / r.width;
      ty = (e.clientY - r.top) / r.height;
      setAuto(false);
      setTouched(true);
      if (!raf) raf = requestAnimationFrame(loop);
    };
    el.addEventListener("pointermove", move);
    return () => {
      el.removeEventListener("pointermove", move);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <section ref={ref} className={`lantern${auto ? " auto" : ""}${touched ? " touched" : ""}`} aria-label="Introduction">
      <div className="layer dark">
        <Image src={src} alt="" fill priority sizes="100vw" />
      </div>
      <div className="layer lit">
        <Image src={src} alt={alt} fill priority sizes="100vw" />
      </div>
      <div className="veil" />
      <p className="hint mono dim">Move to light the dark</p>
      <p className="ru-name">Иван Покидышев</p>
      <div className="copy">
        {children}
        <p className="cap mono dim">{caption}</p>
      </div>
    </section>
  );
}
