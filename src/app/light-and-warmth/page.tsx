import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Arrow } from "@/components/Icons";
import ZoomGrid from "@/components/ZoomGrid";
import Collect from "@/components/Collect";

export const metadata: Metadata = {
  title: "Light and Warmth",
  description:
    "Light and Warmth (Свет и тепло), a thermography project by Ivan Pokidyshev about heat exchange as a form of human communication. First shown in 2018.",
};

const WARM = ["warm-touch.jpg", "mother.jpg", "kiss.jpg", "bath.jpg", "hands.jpg", "amber-figure.jpg", "violet-figure.jpg", "violet-pair.jpg"];
const COLD = ["cold-light.jpg", "table.jpg", "curtain.jpg", "long-hair.jpg", "crouch.jpg", "three-graces.jpg", "wanderer.jpg"];

export default function LightAndWarmth() {
  return (
    <>
      <section className="page-head project" style={{ paddingBottom: 100 }}>
        <div className="wrap proj-grid">
          <div>
            <p className="eyebrow heat rv">The project · Свет и тепло</p>
            <h1 className="rv">
              Light and <span className="g">Warmth.</span>
            </h1>
            <blockquote className="rv">
              “The warm light that we see on thermograms allows us to see human warmth, vital energy flowing from one
              figure to another.”
            </blockquote>
            <p className="rv">
              The project “Light and Warmth” was first shown at an exhibition in 2018. It looks at heat exchange as a
              form of human communication, with other people and with the world around them. Thermography turned out to
              be the ideal way to make that process visible.
            </p>
            <p className="rv">
              On a thermogram, warmth spills widely outward or, the other way round, fades away under the influence of
              emptiness and cold.
            </p>
          </div>
          <div className="duo rv">
            <div className="fill"><Image src="/images/warm-touch.jpg" alt="Warm Touch: two figures seated face to face, hands meeting, in thermal yellow and orange" fill priority sizes="(max-width:1000px) 50vw, 25vw" /></div>
            <div className="fill"><Image src="/images/violet-pair.jpg" alt="Thermogram in violet of a couple standing close together" fill priority sizes="(max-width:1000px) 50vw, 25vw" /></div>
          </div>
        </div>
      </section>

      <section className="gallery">
        <div className="wrap">
          <figure className="rv" style={{ maxWidth: 860, margin: "0 auto 100px" }}>
            <Image src="/images/lw-handprint-frames.jpg" alt="Eight thermal frames of a handprint slowly fading from orange to violet" width={1440} height={872} sizes="860px" style={{ width: "100%", height: "auto" }} />
            <figcaption style={{ textAlign: "center", fontSize: 13, color: "var(--muted)", marginTop: 12 }}>
              A handprint cooling, frame by frame.
            </figcaption>
          </figure>

          <div className="head">
            <div>
              <p className="eyebrow rv">Warm</p>
              <h2 className="rv">Heat that <span className="g">spills outward.</span></h2>
            </div>
          </div>
          <ZoomGrid slides={WARM.map((src) => ({ src, title: "Light and Warmth", medium: "Thermography" }))} />

          <div className="head" style={{ marginTop: 100 }}>
            <div>
              <p className="eyebrow sea rv">Cold Light · print 2025–2026</p>
              <h2 className="rv">Warmth fading into <i>stillness.</i></h2>
            </div>
            <Link className="btn btn-ghost rv" href="/works/cold-light">
              About Cold Light <Arrow />
            </Link>
          </div>
          <ZoomGrid slides={COLD.map((src) => ({ src, title: "Cold Light", medium: "Thermography" }))} />
        </div>
      </section>
      <Collect />
    </>
  );
}
