"use client";

import Image from "next/image";
import { useMemo, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { ARCHIVE, SERIES, type Series } from "@/lib/works";
import Lightbox from "./Lightbox";

type Filter = "all" | Series;
const FILTERS: { f: Filter; label: string }[] = [
  { f: "all", label: "Everything" },
  { f: "painting", label: SERIES.painting.name },
  { f: "thermo", label: SERIES.thermo.name },
  { f: "cold", label: SERIES.cold.name },
];
const SIZE: Record<string, [number, number]> = { "strolls-full.jpg": [1212, 538], "darknight-full.jpg": [1286, 556] };

export default function Archive() {
  const params = useSearchParams();
  const router = useRouter();
  const q = params.get("series") as Filter;
  const [filter, setFilter] = useState<Filter>(FILTERS.some((x) => x.f === q) ? q : "all");
  const [index, setIndex] = useState<number | null>(null);
  const items = useMemo(() => ARCHIVE.filter((a) => filter === "all" || a.series === filter), [filter]);

  const choose = (f: Filter) => {
    setFilter(f);
    router.replace(f === "all" ? "/works" : `/works?series=${f}`, { scroll: false });
  };

  return (
    <>
      <div className="filters" role="group" aria-label="Filter works">
        {FILTERS.map(({ f, label }) => (
          <button key={f} aria-pressed={filter === f} onClick={() => choose(f)}>
            {label}
            <sup>{f === "all" ? ARCHIVE.length : ARCHIVE.filter((a) => a.series === f).length}</sup>
          </button>
        ))}
      </div>
      <div className="wall">
        {items.map((a, i) => {
          const [w, h] = SIZE[a.src] ?? [1440, 1920];
          return (
            <figure key={a.src}>
              <button aria-label={`View ${a.title} larger`} onClick={() => setIndex(i)} />
              <div className={`pic${a.series === "painting" ? "" : " therm"}`}>
                <Image src={`/images/${a.src}`} alt={`${a.title}, ${a.medium}`} width={w} height={h} sizes="(max-width:760px) 50vw, 25vw" />
              </div>
              <figcaption className="mono dim">
                <span>{a.title}</span>
                <span>{String(i + 1).padStart(2, "0")}</span>
              </figcaption>
            </figure>
          );
        })}
      </div>
      <Lightbox slides={items} index={index} onChange={setIndex} />
    </>
  );
}
