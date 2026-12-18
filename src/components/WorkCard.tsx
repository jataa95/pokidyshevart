import Image from "next/image";
import Link from "next/link";
import type { Work } from "@/lib/works";

export default function WorkCard({ work, tag }: { work: Work; tag?: string }) {
  const href = `/works/${work.slug}`;
  return (
    <article className="card rv">
      <Link href={href} className="pic" aria-label={work.title}>
        <span className="tag">{tag ?? work.year}</span>
        <Image
          src={`/images/${work.cover}`}
          alt={`${work.title}, ${work.medium}`}
          fill
          sizes="(max-width:760px) 100vw, (max-width:1000px) 50vw, 25vw"
          style={work.heroWide ? { objectPosition: "22% 50%" } : undefined}
        />
      </Link>
      <div className="meta">
        <div>
          <h3>
            <Link href={href}>{work.title}</Link>
          </h3>
          {work.ru && <p className="ru">{work.ru}</p>}
          <p className="med">{work.medium}</p>
        </div>
        <Link className="ask" href={`/contact?work=${work.slug}`}>
          Inquire
        </Link>
      </div>
    </article>
  );
}
