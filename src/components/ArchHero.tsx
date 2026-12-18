"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";

const SLIDES = [
  { src: "strolls-shore.jpg", title: "Carefree Strolls at the Edge of the Night", medium: "Tempera on canvas, 2026", slug: "carefree-strolls-at-the-edge-of-the-night" },
  { src: "darknight-1.jpg", title: "Dark Night of the Soul", medium: "Tempera on canvas, 2026", slug: "dark-night-of-the-soul" },
  { src: "untitled.jpg", title: "Untitled", medium: "Tempera and oil on canvas, 2026", slug: "untitled-2026" },
  { src: "warm-touch.jpg", title: "Warm Touch", medium: "Thermography, print, 2025–2026", slug: "warm-touch" },
];
const HOLD = 5500;

/**
 * Opening scene: paintings shown through a tall gallery arch, framed by the
 * artist's name. Scrolling opens the arch until the painting fills the screen.
 */
export default function ArchHero() {
  const ref = useRef<HTMLElement>(null);
  const [cur, setCur] = useState(0);

  // scroll: 0 = arch, 1 = full bleed
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let raf = 0;
    const update = () => {
      raf = 0;
      const max = el.offsetHeight - window.innerHeight;
      const p = Math.min(1, Math.max(0, -el.getBoundingClientRect().top / (max * 0.75)));
      const e = p < 0.5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2;
      el.style.setProperty("--e", e.toFixed(4));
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

  // slideshow
  useEffect(() => {
    const t = setTimeout(() => setCur((c) => (c + 1) % SLIDES.length), HOLD);
    return () => clearTimeout(t);
  }, [cur]);

  const s = SLIDES[cur];

  return (
    <section ref={ref} className="ahero" aria-label="Introduction">
      <div className="stick">
        <div className="glow" aria-hidden="true" />
        <div className="arch-line" aria-hidden="true" />

        <div className="arch">
          {SLIDES.map((sl, i) => (
            <div key={sl.src} className={`slide${i === cur ? " on" : ""}`} aria-hidden={i !== cur}>
              <Image src={`/images/${sl.src}`} alt={sl.title} fill priority={i === 0} sizes="100vw" />
            </div>
          ))}
          <div className="shade" aria-hidden="true" />
        </div>

        <h1 className="names">
          <span className="n1">Ivan</span>
          <span className="n2">Pokidyshev</span>
        </h1>
        <p className="ru-sub">Иван Покидышев</p>

        <p className="side mono">Night paintings &amp; thermography</p>

        <div className="foot">
          <Link href={`/works/${s.slug}`} className="cap mono" key={s.slug}>
            <span className="dim">Fig. {String(cur + 1).padStart(2, "0")} —</span> {s.title}
            <br />
            <span className="dim">{s.medium}</span>
          </Link>
          <p className="scroll mono dim" aria-hidden="true">
            Scroll <i />
          </p>
          <div className="dots" role="group" aria-label="Choose a painting">
            {SLIDES.map((sl, i) => (
              <button key={sl.src} className={i === cur ? "on" : ""} aria-label={sl.title} aria-pressed={i === cur} onClick={() => setCur(i)}>
                <span className="mono">{String(i + 1).padStart(2, "0")}</span>
                <b key={i === cur ? `on-${cur}` : "off"} style={{ animationDuration: `${HOLD}ms` }} />
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
