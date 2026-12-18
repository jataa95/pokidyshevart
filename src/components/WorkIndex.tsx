"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { WORKS, SERIES } from "@/lib/works";

/** Typographic list of works; a preview image follows the pointer. */
export default function WorkIndex() {
  const peek = useRef<HTMLDivElement>(null);
  const [cur, setCur] = useState<number | null>(null);

  useEffect(() => {
    const move = (e: PointerEvent) => {
      if (peek.current) peek.current.style.translate = `${e.clientX}px ${e.clientY}px`;
    };
    window.addEventListener("pointermove", move, { passive: true });
    return () => window.removeEventListener("pointermove", move);
  }, []);

  return (
    <>
      <ol onPointerLeave={() => setCur(null)}>
        {WORKS.map((w, i) => (
          <li key={w.slug} className="rv">
            <Link href={`/works/${w.slug}`} onPointerEnter={() => setCur(i)} onFocus={() => setCur(null)}>
              <span className="mono dim">{String(i + 1).padStart(2, "0")}</span>
              <span className="t">
                {w.title}
                {w.ru && <em className="ru">{w.ru}</em>}
              </span>
              <span className="mono dim m">
                {SERIES[w.series].name} · {w.medium}
              </span>
              <span className="mono dim">{w.year}</span>
            </Link>
          </li>
        ))}
      </ol>
      <div className={`peek${cur !== null ? " on" : ""}`} ref={peek} aria-hidden="true">
        {WORKS.map((w, i) => (
          <Image
            key={w.slug}
            src={`/images/${w.cover}`}
            alt=""
            fill
            sizes="300px"
            style={{ opacity: cur === i ? 1 : 0, transition: "opacity .3s", objectPosition: w.heroWide ? "25% 50%" : undefined }}
          />
        ))}
      </div>
    </>
  );
}
