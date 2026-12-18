import type { Metadata } from "next";
import { Suspense } from "react";
import Archive from "@/components/Archive";
import WorkCard from "@/components/WorkCard";
import Collect from "@/components/Collect";
import { WORKS } from "@/lib/works";

export const metadata: Metadata = {
  title: "Works",
  description: "Paintings in tempera and oil, and thermography from Light and Warmth and Cold Light, by Ivan Pokidyshev.",
};

export default function WorksPage() {
  return (
    <>
      <section className="page-head">
        <div className="wrap">
          <p className="eyebrow line rv">Works</p>
          <h1 className="rv">
            Paintings and <span className="g">thermography.</span>
          </h1>
          <p className="lede rv">
            Recent paintings in tempera and oil, and prints from the thermography projects. Select a work to see it
            larger, or ask the studio about it.
          </p>
        </div>
      </section>

      <section className="light">
        <div className="wrap">
          <div className="head">
            <div>
              <p className="eyebrow heat rv">Featured</p>
              <h2 className="rv">Selected <i>works.</i></h2>
            </div>
          </div>
          <div className="cards more">
            {WORKS.slice(0, 4).map((w) => (
              <WorkCard key={w.slug} work={w} />
            ))}
          </div>
        </div>
      </section>

      <section className="gallery">
        <div className="wrap">
          <p className="eyebrow rv">Archive</p>
          <h2 className="rv" style={{ margin: "16px 0 28px" }}>
            All <span className="g">works.</span>
          </h2>
          <Suspense>
            <Archive />
          </Suspense>
        </div>
      </section>
      <Collect />
    </>
  );
}
