"use client";

import Image from "next/image";
import { useState } from "react";
import Lightbox, { type Slide } from "./Lightbox";

/** A row of images that open in the lightbox. */
export default function ZoomGrid({ slides, className = "details" }: { slides: Slide[]; className?: string }) {
  const [index, setIndex] = useState<number | null>(null);
  return (
    <>
      <div className={className}>
        {slides.map((s, i) => (
          <button
            key={s.src}
            type="button"
            className="fill"
            aria-label={`View ${s.title} larger`}
            onClick={() => setIndex(i)}
            style={{ border: 0, padding: 0, background: "none" }}
          >
            <Image src={`/images/${s.src}`} alt={`${s.title}, ${s.medium}`} fill sizes="(max-width:1000px) 50vw, 25vw" />
          </button>
        ))}
      </div>
      <Lightbox slides={slides} index={index} onChange={setIndex} />
    </>
  );
}
