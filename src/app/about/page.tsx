import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { INSTAGRAM } from "@/lib/works";

export const metadata: Metadata = {
  title: "The Artist",
  description: "Ivan Pokidyshev, painter based in St. Petersburg, teaching at the St. Petersburg Academy of Arts.",
};

export default function About() {
  return (
    <>
      <header className="page-top">
        <p className="mono dim rv">( The artist )</p>
        <h1 className="display rv">
          Ivan
          <br />
          <span className="hot">Pokidyshev</span>
        </h1>
        <div className="meta">
          <p className="lead rv">Painter. St. Petersburg. He paints people as sources of light, and photographs the warmth between them.</p>
          <p className="ru rv" style={{ fontSize: 28 }}>Иван Покидышев</p>
        </div>
      </header>

      <section className="artist" style={{ paddingTop: 0 }}>
        <div className="portrait rv-img">
          <Image src="/images/artist-academy.jpg" alt="Ivan Pokidyshev in front of his paintings at the St. Petersburg Academy of Arts" fill priority sizes="(max-width:1000px) 100vw, 45vw" />
        </div>
        <div>
          <p className="rv">Ivan Pokidyshev teaches at the St. Petersburg Academy of Arts. In his paintings, small luminous figures cross vast night landscapes — a shore at low tide, a pine forest — and the light they give off is the only light there is.</p>
          <p className="rv">Alongside painting he works with a thermal camera. Since 2018 his project <em>Light and Warmth</em> has treated heat exchange as a form of human communication; its recent prints, <em>Cold Light</em>, turn the same camera towards stillness.</p>
          <div className="facts rv">
            <div><span className="mono dim">Based in</span><span>St. Petersburg</span></div>
            <div><span className="mono dim">Teaching</span><span>St. Petersburg Academy of Arts</span></div>
            <div><span className="mono dim">Media</span><span>Tempera &amp; oil on canvas · thermography</span></div>
            <div><span className="mono dim">Exhibitions</span><span>Teachers’ exhibition, St. Petersburg Academy of Arts (group) · Light and Warmth, first presentation, 2018</span></div>
            <div><span className="mono dim">Instagram</span><a className="link" href={INSTAGRAM} target="_blank" rel="noreferrer">@pokidyshev_art</a></div>
          </div>
        </div>
      </section>

      <section className="frames" style={{ paddingBottom: "16vh" }}>
        <figure className="rv-img" style={{ aspectRatio: "3 / 4", maxWidth: 640 }}>
          <Image src="/images/bathers-academy.jpg" alt="Paintings by Ivan Pokidyshev on show at the Academy of Arts" fill sizes="(max-width:1300px) 100vw, 1300px" />
        </figure>
        <p className="mono dim" style={{ marginTop: 14, display: "flex", justifyContent: "space-between", gap: 20, flexWrap: "wrap" }}>
          <span>On show at the St. Petersburg Academy of Arts</span>
          <Link href="/works" className="link">Enter the collection →</Link>
        </p>
      </section>
    </>
  );
}
