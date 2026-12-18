import Image from "next/image";
import Link from "next/link";
import HScroll from "@/components/HScroll";
import Lantern from "@/components/Lantern";
import Therm from "@/components/Therm";
import WarmText from "@/components/WarmText";
import WorkIndex from "@/components/WorkIndex";

const PLATES = [
  { src: "strolls-full.jpg", kind: "wide", title: "Carefree Strolls at the Edge of the Night", ru: "Беззаботные прогулки на краю ночи", slug: "carefree-strolls-at-the-edge-of-the-night", n: "I.01" },
  { src: "strolls-swimmer.jpg", kind: "small", title: "Edge of the Night, detail", slug: "carefree-strolls-at-the-edge-of-the-night", n: "I.02" },
  { src: "darknight-1.jpg", kind: "tall", title: "Dark Night of the Soul", ru: "Тёмная ночь души", slug: "dark-night-of-the-soul", n: "I.03" },
  { src: "darknight-full.jpg", kind: "wide", title: "Dark Night of the Soul, full canvas", slug: "dark-night-of-the-soul", n: "I.04" },
  { src: "untitled.jpg", kind: "tall", title: "Untitled", ru: "Без названия", slug: "untitled-2026", n: "I.05" },
  { src: "untitled-studio.jpg", kind: "small", title: "Untitled, in the studio", slug: "untitled-2026", n: "I.06" },
] as const;

export default function Home() {
  return (
    <>
      <Lantern
        src="/images/strolls-full.jpg"
        alt="Carefree Strolls at the Edge of the Night: walkers glowing like lanterns on a night shore"
        caption={<>Fig. 1 — Carefree Strolls at the Edge of the Night<br />Tempera on canvas, 2026</>}
      >
        <h1 className="display">
          Light <span className="hot">in</span>
          <span className="l2">the dark</span>
        </h1>
      </Lantern>

      <section className="statement">
        <p className="mono dim label">( Statement )</p>
        <WarmText text="Ivan Pokidyshev paints people as *sources* *of* *light* — walkers on a night shore, figures in a pine forest — and with a thermal camera he records the *warmth* that passes from one body to another." />
      </section>

      {/* Room I */}
      <section className="room-i" aria-label="Room I, Night Paintings">
        <HScroll>
          <div className="intro">
            <p className="num">I</p>
            <h2>
              Night <span className="hot">Paintings</span>
            </h2>
            <p className="mono dim">Tempera &amp; oil on canvas · 2026<br />Keep scrolling →</p>
          </div>
          {PLATES.map((p) => (
            <figure key={p.n} className={`plate ${p.kind}`}>
              <Link href={`/works/${p.slug}`} className="img" aria-label={p.title} style={{ display: "block" }}>
                <Image src={`/images/${p.src}`} alt={p.title} fill sizes={p.kind === "wide" ? "60vw" : "35vw"} />
              </Link>
              <figcaption>
                <span>
                  <b>{p.title}</b>
                  {"ru" in p && <span className="ru">{p.ru}</span>}
                </span>
                <span className="mono dim">{p.n}</span>
              </figcaption>
            </figure>
          ))}
        </HScroll>
      </section>

      {/* Room II */}
      <section className="room-ii" aria-label="Room II, Light and Warmth">
        <div className="room-head">
          <p className="num">II</p>
          <h2 className="rv">
            Light &amp; <span className="hot">Warmth</span>
            <span className="ru" style={{ display: "block", fontSize: ".4em", marginTop: 12 }}>Свет и тепло · since 2018</span>
          </h2>
          <p className="mono dim rv">Thermography. Hover, or let an image reach the middle of the screen, and it warms into colour.</p>
        </div>
        <div className="collage">
          <Therm className="c1 rv" src="warm-touch.jpg" alt="Warm Touch: two figures seated face to face, hands meeting" label="Warm Touch" sizes="(max-width:760px) 50vw, 42vw" />
          <Therm className="c2 rv" src="mother.jpg" alt="Thermogram of a mother nursing her baby" label="Light and Warmth" />
          <Therm className="c3 rv" src="hands.jpg" alt="Thermogram of two hands clasped" label="Light and Warmth" sizes="(max-width:760px) 50vw, 25vw" />
          <Therm className="c4 rv" src="kiss.jpg" alt="Thermogram of two people kissing" label="Light and Warmth" sizes="(max-width:760px) 50vw, 25vw" />
          <Therm className="c5 rv" src="bath.jpg" alt="Thermogram of a woman lying in a warm bath" label="Light and Warmth" />
          <Therm className="c6 rv" src="violet-pair.jpg" alt="Thermogram in violet of a couple standing close" label="Light and Warmth" />
          <Therm className="c7 rv" src="lw-handprint-frames.jpg" alt="Sequence of thermograms: a warm handprint left on a surface, fading frame by frame" label="Handprint, fading" sizes="(max-width:760px) 100vw, 50vw" />
        </div>
        <div className="quote-block">
          <blockquote className="rv">
            “The warm light that we see on thermograms allows us to see <span className="hot">human warmth</span>, vital energy flowing from one figure to another.”
          </blockquote>
          <div className="rv">
            <p>First shown in 2018, the project treats heat exchange as a form of human communication — with other people, and with the world around them.</p>
            <p>On a thermogram, warmth spills widely outward or, the other way round, fades away under the influence of emptiness and cold.</p>
            <p style={{ marginTop: 30 }}>
              <Link href="/light-and-warmth" className="mono link">Enter the project <span className="arr">→</span></Link>
            </p>
          </div>
        </div>
      </section>

      {/* Room III */}
      <section className="room-iii" aria-label="Room III, Cold Light">
        <div className="room-head">
          <p className="num">III</p>
          <h2 className="rv">
            Cold <span className="cold-text">Light</span>
          </h2>
          <p className="mono dim rv">Thermography, print · 2025–2026. The same camera, turned towards stillness.</p>
        </div>
        <div className="coldrow">
          <Therm className="rv" src="cold-light.jpg" alt="Cold Light: a pregnant woman in profile, in blue" label="Cold Light" sizes="(max-width:1000px) 50vw, 25vw" />
          <Therm className="rv" src="table.jpg" alt="A seated figure leaning on a table, in cold blue" label="Cold Light" sizes="(max-width:1000px) 50vw, 25vw" />
          <Therm className="rv" src="long-hair.jpg" alt="A woman holding her long hair, in pale blue" label="Cold Light" sizes="(max-width:1000px) 50vw, 25vw" />
          <Therm className="rv" src="three-graces.jpg" alt="Three figures in a dark forest, glowing pale" label="Cold Light" sizes="(max-width:1000px) 50vw, 25vw" />
        </div>
      </section>

      {/* Index */}
      <section className="index" aria-label="Index of works">
        <div className="label mono dim">
          <span>( Index of works )</span>
          <Link href="/works" className="link">Full archive <span className="arr">→</span></Link>
        </div>
        <WorkIndex />
      </section>

      {/* Artist */}
      <section className="artist" aria-label="The artist">
        <div className="portrait rv-img">
          <Image src="/images/artist-academy.jpg" alt="Ivan Pokidyshev in front of his paintings at the St. Petersburg Academy of Arts" fill sizes="(max-width:1000px) 100vw, 45vw" />
        </div>
        <div>
          <p className="mono dim rv">( The artist )</p>
          <h2 className="rv">
            Ivan <span className="hot">Pokidyshev</span>
          </h2>
          <p className="rv">A painter based in St. Petersburg, where he teaches at the St. Petersburg Academy of Arts. His paintings place small luminous figures in vast night landscapes; his thermograms record the heat of the body and the way it passes between people.</p>
          <p className="rv" style={{ marginTop: 30 }}>
            <Link href="/about" className="mono link">Read more <span className="arr">→</span></Link>
          </p>
        </div>
      </section>
    </>
  );
}
