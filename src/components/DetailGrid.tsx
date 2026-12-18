"use client";

import Image from "next/image";
import { useState } from "react";
import Lightbox, { type Slide } from "./Lightbox";

export default function DetailGrid({ slides }: { slides: Slide[] }) {
  const [index, setIndex] = useState<number | null>(null);
  return (
    <>
      <div className="details">
        {slides.map((s, i) => (
          <button key={s.src} className="rv-img" aria-label={`View ${s.title} larger`} onClick={() => setIndex(i)}>
            <Image src={`/images/${s.src}`} alt={`${s.title}, ${s.medium}`} fill sizes="(max-width:1000px) 50vw, 25vw" />
          </button>
        ))}
      </div>
      <Lightbox slides={slides} index={index} onChange={setIndex} />
    </>
  );
}
