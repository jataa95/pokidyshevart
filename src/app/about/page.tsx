import type { Metadata } from "next";
import Image from "next/image";
import { External } from "@/components/Icons";
import Collect from "@/components/Collect";
import { INSTAGRAM } from "@/lib/works";

export const metadata: Metadata = {
  title: "About",
  description: "Ivan Pokidyshev is a painter based in St. Petersburg who teaches at the St. Petersburg Academy of Arts.",
};

const EXHIBITIONS = [
  { label: "Group show", title: "Teachers’ exhibition", where: "St. Petersburg Academy of Arts" },
  { label: "2018 · Project", title: "Light and Warmth, first presentation", where: "Thermography" },
];

export default function About() {
  return (
    <>
      <section className="about" style={{ paddingTop: 170 }}>
        <div className="wrap about-grid">
          <div className="fill rv">
            <Image src="/images/artist-academy.jpg" alt="Ivan Pokidyshev standing in front of two of his paintings at the St. Petersburg Academy of Arts" fill priority sizes="(max-width:1000px) 100vw, 40vw" />
          </div>
          <div>
            <p className="eyebrow heat rv">About the artist</p>
            <h1 className="rv" style={{ fontSize: "clamp(48px,6vw,84px)", margin: "18px 0 24px" }}>
              Ivan <span className="g">Pokidyshev</span>
            </h1>
            <p className="rv">
              Ivan Pokidyshev is a painter based in St. Petersburg, where he teaches at the St. Petersburg Academy of
              Arts. His recent paintings, made in tempera and oil, place small luminous figures in vast night
              landscapes: a tide line crowded with walkers, a pine forest lit only by the people inside it.
            </p>
            <p className="rv">
              Alongside painting he works with a thermal camera. His project <i>Light and Warmth</i>, first shown in
              2018, records the heat of the human body and the way it passes between people. The later prints of{" "}
              <i>Cold Light</i> turn the same camera towards stillness and cold.
            </p>
            <div className="cta rv">
              <a className="btn btn-ghost" href={INSTAGRAM} target="_blank" rel="noopener noreferrer">
                Follow @pokidyshev_art <External />
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="light" id="exhibitions">
        <div className="wrap">
          <div className="head">
            <div>
              <p className="eyebrow heat rv">Exhibitions</p>
              <h2 className="rv">On the <i>walls.</i></h2>
            </div>
          </div>
          <div className="ex-grid">
            <figure className="fill rv">
              <Image src="/images/bathers-academy.jpg" alt="A painting of three glowing bathers on a red wall at the St. Petersburg Academy of Arts" fill sizes="(max-width:1000px) 100vw, 50vw" style={{ objectPosition: "50% 70%" }} />
            </figure>
            <div className="right">
              <figure className="fill rv">
                <Image src="/images/strolls-academy.jpg" alt="Carefree Strolls at the Edge of the Night hanging at the Academy of Arts" fill sizes="(max-width:1000px) 100vw, 50vw" style={{ objectPosition: "50% 62%" }} />
              </figure>
              <figure className="fill rv">
                <Image src="/images/untitled-studio.jpg" alt="The untitled 2026 painting on an easel in the studio" fill sizes="(max-width:1000px) 100vw, 50vw" style={{ objectPosition: "50% 45%" }} />
              </figure>
            </div>
          </div>
          <ul className="ex-list">
            {EXHIBITIONS.map((e) => (
              <li key={e.title} className="rv">
                <span className="yr">{e.label}</span>
                <span className="t">{e.title}</span>
                <span className="w">{e.where}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <Collect />
    </>
  );
}
