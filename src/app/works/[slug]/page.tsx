import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import DetailGrid from "@/components/DetailGrid";
import { SERIES, WORKS, workBySlug } from "@/lib/works";

type Params = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return WORKS.map((w) => ({ slug: w.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const w = workBySlug((await params).slug);
  if (!w) return {};
  return { title: w.title, description: w.note, openGraph: { images: [`/images/${w.hero}`] } };
}

export default async function WorkPage({ params }: Params) {
  const w = workBySlug((await params).slug);
  if (!w) notFound();
  const i = WORKS.indexOf(w);
  const next = WORKS[(i + 1) % WORKS.length];
  const slides = [w.hero, ...w.details].map((src) => ({ src, title: w.title, medium: w.medium }));

  return (
    <article>
      <section className="work-stage" aria-label={w.title}>
        <div className="halo" style={{ backgroundImage: `url(/images/${w.hero})` }} aria-hidden="true" />
        <div className={`frame rv-img ${w.heroWide ? "wide" : "tall"}`}>
          <Image src={`/images/${w.hero}`} alt={w.title} fill priority sizes={w.heroWide ? "92vw" : "60vw"} />
        </div>
      </section>

      <section className="work-text">
        <div>
          <p className="mono dim rv">
            No. {String(i + 1).padStart(2, "0")} / {String(WORKS.length).padStart(2, "0")} · {SERIES[w.series].name}
          </p>
          <h1 className="rv">{w.title}</h1>
          {w.ru && <p className="ru rv">{w.ru}</p>}
        </div>
        <div>
          <div className="spec rv">
            <div><span className="mono dim">Medium</span><span>{w.medium}</span></div>
            <div><span className="mono dim">Year</span><span>{w.year}</span></div>
            <div><span className="mono dim">Series</span><span>{SERIES[w.series].name}</span></div>
          </div>
          <p className="note rv">{w.note}</p>
          <p className="rv" style={{ marginTop: 40 }}>
            <Link href={`/contact?work=${w.slug}`} className="btn hotbtn">Inquire about this work →</Link>
          </p>
        </div>
      </section>

      {w.details.length > 0 && <DetailGrid slides={slides} />}

      <Link href={`/works/${next.slug}`} className="next">
        <span className="bg" aria-hidden="true">
          <Image src={`/images/${next.hero}`} alt="" fill sizes="100vw" />
        </span>
        <span className="mono dim" style={{ display: "block", marginBottom: 20 }}>Next room →</span>
        <span className="big" style={{ display: "block" }}>{next.title}</span>
      </Link>
    </article>
  );
}
