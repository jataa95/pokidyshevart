import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Therm from "@/components/Therm";
import WarmText from "@/components/WarmText";

export const metadata: Metadata = {
  title: "Light and Warmth",
  description: "Light and Warmth (Свет и тепло): Ivan Pokidyshev's thermography project, first shown in 2018, about heat exchange as human communication.",
};

export default function LightAndWarmth() {
  return (
    <>
      <header className="page-top">
        <p className="mono dim rv">( Project · since 2018 )</p>
        <h1 className="display rv">
          Light &amp;
          <br />
          <span className="hot">Warmth</span>
        </h1>
        <div className="meta">
          <p className="lead rv">A thermal camera sees what the eye cannot: the heat of a body, and the way it passes from one person to another.</p>
          <p className="ru rv" style={{ fontSize: 28 }}>Свет и тепло</p>
        </div>
      </header>

      <section className="statement" style={{ paddingTop: "6vh" }}>
        <WarmText text="The warm light that we see on thermograms allows us to see *human* *warmth*, vital energy flowing from one figure to another. Heat exchange becomes a form of *communication* — with other people, and with the world around." />
      </section>

      <section className="room-ii" aria-label="Thermograms">
        <div className="collage">
          <Therm className="c1 rv" src="warm-touch.jpg" alt="Warm Touch: two figures seated face to face, hands meeting" label="Warm Touch" sizes="(max-width:760px) 50vw, 42vw" />
          <Therm className="c2 rv" src="mother.jpg" alt="Thermogram of a mother nursing her baby" label="Mother" />
          <Therm className="c3 rv" src="curtain.jpg" alt="Thermogram of a figure behind a curtain" label="Curtain" sizes="(max-width:760px) 50vw, 25vw" />
          <Therm className="c4 rv" src="crouch.jpg" alt="Thermogram of a crouching figure" label="Crouch" sizes="(max-width:760px) 50vw, 25vw" />
          <Therm className="c5 rv" src="wanderer.jpg" alt="Thermogram of a walking figure" label="Wanderer" />
          <Therm className="c6 rv" src="amber-figure.jpg" alt="Thermogram of a figure in amber light" label="Amber figure" />
          <Therm className="c7 rv" src="violet-figure.jpg" alt="Thermogram of a figure in violet" label="Violet figure" sizes="(max-width:760px) 100vw, 50vw" />
        </div>
      </section>

      <section className="prose" style={{ paddingTop: "18vh" }}>
        <h2 className="rv">
          Warmth that spills,
          <br />
          <em className="cold-text">warmth that fades</em>
        </h2>
        <div className="rv">
          <p>On a thermogram, warmth can spill widely outward or, on the contrary, fade away under the influence of emptiness and cold.</p>
          <p>A handprint left on a surface shows it plainly: frame by frame, the trace of a person cools until only the surface remains.</p>
        </div>
      </section>

      <section className="frames" style={{ paddingBottom: "16vh" }}>
        <figure className="rv-img">
          <Image src="/images/lw-handprint-frames.jpg" alt="Sequence of thermograms: a warm handprint fading frame by frame" fill sizes="(max-width:1300px) 100vw, 1300px" />
        </figure>
        <p className="mono dim" style={{ marginTop: 14 }}>Handprint, cooling — Light and Warmth</p>
      </section>

      <section className="room-iii" aria-label="Cold Light">
        <div className="room-head">
          <p className="num">III</p>
          <h2 className="rv">Cold <span className="cold-text">Light</span></h2>
          <p className="mono dim rv">Thermography, print · 2025–2026</p>
        </div>
        <div className="coldrow">
          <Therm className="rv" src="cold-light.jpg" alt="Cold Light: a pregnant woman in profile, in blue" label="Cold Light" sizes="(max-width:1000px) 50vw, 25vw" />
          <Therm className="rv" src="table.jpg" alt="A seated figure leaning on a table, in cold blue" label="Cold Light" sizes="(max-width:1000px) 50vw, 25vw" />
          <Therm className="rv" src="long-hair.jpg" alt="A woman holding her long hair, in pale blue" label="Cold Light" sizes="(max-width:1000px) 50vw, 25vw" />
          <Therm className="rv" src="three-graces.jpg" alt="Three figures in a dark forest, glowing pale" label="Cold Light" sizes="(max-width:1000px) 50vw, 25vw" />
        </div>
        <p style={{ padding: "12vh var(--pad) 0" }}>
          <Link href="/works?series=thermo" className="mono link">See every thermogram <span className="arr">→</span></Link>
        </p>
      </section>
    </>
  );
}
