"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { INSTAGRAM } from "@/lib/works";
import { NAV } from "./Header";

export default function Footer() {
  const path = usePathname();
  return (
    <footer>
      {path !== "/contact" && (
        <section className="ending" aria-label="Contact">
          <p className="mono dim rv">Collect · commission · exhibit</p>
          <Link href="/contact" className="big rv">
            Write to the <span className="hot">studio</span> →
          </Link>
          <div className="sub rv">
            <p className="mono dim" style={{ maxWidth: 420 }}>
              Ask about an original painting, a thermography print or an exhibition. Ivan replies personally.
            </p>
            <a className="mono link" href={INSTAGRAM} target="_blank" rel="noopener noreferrer">
              @pokidyshev_art ↗
            </a>
          </div>
        </section>
      )}
      <div className="footer mono dim">
        <span>© Ivan Pokidyshev · Иван Покидышев</span>
        <nav aria-label="Footer">
          {NAV.map((n) => (
            <Link key={n.href} href={n.href} className="link">
              {n.label}
            </Link>
          ))}
        </nav>
        <span>All images © the artist</span>
      </div>
    </footer>
  );
}
