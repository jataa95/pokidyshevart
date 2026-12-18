import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Arrow } from "@/components/Icons";
import WorkCard from "@/components/WorkCard";
import ZoomGrid from "@/components/ZoomGrid";
import { SERIES, WORKS, workBySlug } from "@/lib/works";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return WORKS.map((w) => ({ slug: w.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const w = workBySlug((await params).slug);
  if (!w) return {};
  return {
    title: w.title,
    description: `${w.title}, ${w.medium}, ${w.year}. ${w.note}`,
    openGraph: { images: [`/images/${w.hero}`] },
  };
}

export default async function WorkPage({ params }: Props) {
  const work = workBySlug((await params).slug);
  if (!work) notFound();
  const others = WORKS.filter((w) => w.slug !== work.slug).slice(0, 4);
  const series = SERIES[work.series];

  return (
    <>
      <section className="work-hero">
        <div className="wrap">
          <p className="crumbs">
            <Link href="/works">Works</Link> / {series.name}
          </p>
          <div className={`work-grid${work.heroWide ? " wide" : ""}`}>
            <div
              className="work-img"
              style={work.heroWide ? { aspectRatio: "2.2 / 1" } : undefined}
            >
              <Image
                src={`/images/${work.hero}`}
                alt={`${work.title}, ${work.medium}, ${work.year}`}
                fill
                priority
                sizes={work.heroWide ? "100vw" : "(max-width:1000px) 100vw, 60vw"}
                style={{ objectFit: "cover" }}
              />
            </div>
            <div className="work-info">
              <div>
                <p className="eyebrow heat">{series.name}</p>
                <h1>{work.title}</h1>
                {work.ru && <p className="ru">{work.ru}</p>}
              </div>
              <div>
                <dl>
                  <dt>Medium</dt>
                  <dd>{work.medium}</dd>
                  <dt>Year</dt>
                  <dd>{work.year}</dd>
                  <dt>Series</dt>
                  <dd>{series.name}</dd>
                </dl>
                <p>{work.note}</p>
                <div className="cta">
                  <Link className="btn btn-grad" href={`/contact?work=${work.slug}`}>
                    Inquire about this work <Arrow />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {work.details.length > 0 && (
        <section className="gallery" style={{ paddingTop: 80 }}>
          <div className="wrap">
            <p className="eyebrow rv" style={{ marginBottom: 24 }}>Details</p>
            <ZoomGrid
              slides={work.details.map((src) => ({ src, title: work.title, medium: `${work.medium}, ${work.year}` }))}
            />
          </div>
        </section>
      )}

      <section className="light">
        <div className="wrap">
          <div className="head">
            <h2 className="rv">More <i>works.</i></h2>
            <Link className="btn btn-dark rv" href="/works">
              View all works <Arrow />
            </Link>
          </div>
          <div className="cards more">
            {others.map((w) => (
              <WorkCard key={w.slug} work={w} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
