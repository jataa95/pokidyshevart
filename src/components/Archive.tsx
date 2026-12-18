"use client";

import Image from "next/image";
import { useMemo, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { ARCHIVE, SERIES, type Series } from "@/lib/works";
import Lightbox from "./Lightbox";

type Filter = "all" | Series;
const FILTERS: { f: Filter; label: string }[] = [
  { f: "all", label: "All" },
  { f: "painting", label: "Paintings" },
  { f: "thermo", label: SERIES.thermo.name },
  { f: "cold", label: SERIES.cold.name },
];

export default function Archive() {
  const params = useSearchParams();
  const router = useRouter();
  const initial = (params.get("series") as Filter) || "all";
  const [filter, setFilter] = useState<Filter>(FILTERS.some((x) => x.f === initial) ? initial : "all");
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
          </button>
        ))}
      </div>
      <div className="masonry" style={{ marginTop: 40 }}>
        {items.map((a, i) => (
          <figure key={a.src} className={a.wide ? "wide" : undefined}>
            <button
              type="button"
              aria-label={`View ${a.title} larger`}
              onClick={() => setIndex(i)}
              style={{ all: "unset", position: "absolute", inset: 0, cursor: "zoom-in", zIndex: 1 }}
            />
            <Image src={`/images/${a.src}`} alt={`${a.title}, ${a.medium}`} fill sizes="(max-width:760px) 50vw, 25vw" />
            <figcaption>
              <b>{a.title}</b>
              {a.medium}
            </figcaption>
          </figure>
        ))}
      </div>
      <Lightbox slides={items} index={index} onChange={setIndex} />
    </>
  );
}
