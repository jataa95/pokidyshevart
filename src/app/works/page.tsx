import type { Metadata } from "next";
import { Suspense } from "react";
import Archive from "@/components/Archive";
import WorkIndex from "@/components/WorkIndex";
import { ARCHIVE } from "@/lib/works";

export const metadata: Metadata = {
  title: "Works",
  description: "Paintings and thermograms by Ivan Pokidyshev: Night Paintings, Light and Warmth, and Cold Light.",
};

export default function WorksPage() {
  return (
    <>
      <header className="page-top">
        <p className="mono dim rv">( The collection )</p>
        <h1 className="display rv">
          Works <span className="hot">&amp;</span>
          <br />
          <em>studies</em>
        </h1>
        <div className="meta">
          <p className="lead rv">Five titled works with their own rooms, followed by the whole archive: paintings, thermograms and the prints of Cold Light.</p>
          <p className="mono dim rv">{ARCHIVE.length} images · 2018 — 2026</p>
        </div>
      </header>
      <section className="index" aria-label="Titled works" style={{ paddingTop: 0 }}>
        <div className="label mono dim"><span>( Titled works )</span></div>
        <WorkIndex />
      </section>
      <Suspense>
        <Archive />
      </Suspense>
    </>
  );
}
