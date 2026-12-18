import Image from "next/image";
import Link from "next/link";
import { Arrow, External } from "@/components/Icons";
import WorkCard from "@/components/WorkCard";
import Collect from "@/components/Collect";
import { INSTAGRAM, SERIES, WORKS } from "@/lib/works";

const MARQUEE = [
  "Carefree Strolls at the Edge of the Night",
  "Tempera on Canvas",
  "Dark Night of the Soul",
  "Light and Warmth",
  "Thermography",
  "St. Petersburg Academy of Arts",
];

const SERIES_CARDS = [
  { key: "painting", img: "strolls-tide.jpg", href: "/works?series=painting", cta: "Explore" },
  { key: "thermo", img: "warm-touch.jpg", href: "/light-and-warmth", cta: "Read the project" },
  { key: "cold", img: "table.jpg", href: "/works?series=cold", cta: "Explore" },
] as const;

export default function Home() {
  const [strolls, night, untitled] = WORKS;
  return (
    <>
      <section className="hero">
        <div className="wrap hero-grid">
          <div>
            <p className="eyebrow line rv">Contemporary painter · St. Petersburg</p>
            <h1 className="rv">
              The light <span className="g">people carry</span> into the dark.
            </h1>
            <span className="underline rv" aria-hidden="true" />
            <p className="lede rv">
              Paintings and thermography by <b>Ivan Pokidyshev</b>. Glowing human figures on night shores and in deep
              forests, painted in tempera, and a long-running project that makes human warmth visible.
            </p>
            <div className="cta rv">
              <Link className="btn btn-grad" href="/works">
                Explore the works <Arrow />
              </Link>
              <Link className="btn btn-ghost" href="/contact">
                Inquire about a work
              </Link>
            </div>
            <dl className="facts rv">
              <div><dt>Tempera</dt><dd>and oil on canvas</dd></div>
              <div><dt>Thermography</dt><dd>Light and Warmth, since 2018</dd></div>
              <div><dt>Academy</dt><dd>St. Petersburg Academy of Arts</dd></div>
            </dl>
          </div>
          <div className="stack rv">
            <figure className="s1">
              <Image src="/images/darknight-1.jpg" alt="Detail of Dark Night of the Soul: a glowing figure walking through a dark pine forest" fill priority sizes="(max-width:1000px) 50vw, 25vw" />
            </figure>
            <figure className="s2">
              <Image src="/images/strolls-shore.jpg" alt="Detail of Carefree Strolls at the Edge of the Night: glowing figures on a night beach" fill priority sizes="(max-width:1000px) 50vw, 25vw" />
            </figure>
            <figure className="s3">
              <Image src="/images/untitled.jpg" alt="Untitled, 2026: a sleeping head that glows amber against black" fill priority sizes="(max-width:1000px) 60vw, 30vw" />
            </figure>
            <figcaption>Untitled · tempera and oil on canvas · 2026</figcaption>
          </div>
        </div>
      </section>

      <div className="marquee" aria-hidden="true">
        <div className="track">
          {[...MARQUEE, ...MARQUEE].map((m, i) => (
            <span key={i}>{m}</span>
          ))}
        </div>
      </div>

      <section className="light">
        <div className="wrap">
          <div className="head">
            <div>
              <p className="eyebrow heat rv">New paintings · 2026</p>
              <h2 className="rv">Figures made of <i>light.</i></h2>
            </div>
            <Link className="btn btn-dark rv" href="/works">
              View all works <Arrow />
            </Link>
          </div>
          <div className="cards">
            <WorkCard work={strolls} />
            <WorkCard work={night} />
            <WorkCard work={untitled} tag="In the studio" />
            <WorkCard work={WORKS[4]} tag="Print" />
          </div>
        </div>
      </section>

      <section className="series">
        <div className="wrap">
          <div className="head">
            <div>
              <p className="eyebrow sea rv">Series</p>
              <h2 className="rv">
                Three bodies of work, <span className="g">one warmth.</span>
              </h2>
            </div>
          </div>
          <div className="series-grid">
            {SERIES_CARDS.map((c) => (
              <Link key={c.key} className="scard rv" href={c.href}>
                <Image src={`/images/${c.img}`} alt="" fill sizes="(max-width:760px) 100vw, 33vw" />
                <div className="over">
                  <p className="count">{SERIES[c.key].medium}</p>
                  <h3>{SERIES[c.key].name}</h3>
                  <p>{SERIES[c.key].blurb}</p>
                  <span className="go">{c.cta} <Arrow /></span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="project">
        <div className="wrap proj-grid">
          <div>
            <p className="eyebrow heat rv">The project · Свет и тепло</p>
            <h2 className="rv">Light and <span className="g">Warmth.</span></h2>
            <blockquote className="rv">
              “The warm light that we see on thermograms allows us to see human warmth, vital energy flowing from one
              figure to another.”
            </blockquote>
            <p className="rv">
              First shown in 2018, the project looks at heat exchange as a form of human communication, with other
              people and with the world around them.
            </p>
            <div className="cta rv">
              <Link className="btn btn-ghost" href="/light-and-warmth">
                Read the project <Arrow />
              </Link>
            </div>
          </div>
          <div className="duo rv">
            <div className="fill"><Image src="/images/mother.jpg" alt="Thermogram of a mother nursing her baby, glowing yellow and white" fill sizes="(max-width:1000px) 50vw, 25vw" /></div>
            <div className="fill"><Image src="/images/cold-light.jpg" alt="Cold Light: thermogram in blue of a pregnant woman in profile" fill sizes="(max-width:1000px) 50vw, 25vw" /></div>
          </div>
        </div>
      </section>

      <section className="about">
        <div className="wrap about-grid">
          <div className="fill rv">
            <Image src="/images/artist-academy.jpg" alt="Ivan Pokidyshev standing in front of two of his paintings at the St. Petersburg Academy of Arts" fill sizes="(max-width:1000px) 100vw, 40vw" />
          </div>
          <div>
            <p className="eyebrow heat rv">Meet the artist</p>
            <blockquote className="rv">“Thermography, as a means, was ideally suited for visualizing this process.”</blockquote>
            <p className="rv">
              Ivan Pokidyshev is a painter based in St. Petersburg, where he teaches at the St. Petersburg Academy of
              Arts. His recent paintings place small luminous figures in vast night landscapes.
            </p>
            <div className="cta rv" style={{ marginBottom: 0 }}>
              <Link className="btn btn-ghost" href="/about">
                Read his story <Arrow />
              </Link>
              <a className="btn btn-ghost" href={INSTAGRAM} target="_blank" rel="noopener noreferrer">
                @pokidyshev_art <External />
              </a>
            </div>
          </div>
        </div>
      </section>

      <Collect />
    </>
  );
}
