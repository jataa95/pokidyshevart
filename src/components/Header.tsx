"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { INSTAGRAM } from "@/lib/works";

export const NAV = [
  { href: "/works", label: "Works" },
  { href: "/light-and-warmth", label: "Light & Warmth" },
  { href: "/about", label: "Artist" },
  { href: "/contact", label: "Contact" },
];

export default function Header() {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  useEffect(() => setOpen(false), [path]);
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
  }, [open]);

  return (
    <>
      <header className="hdr">
        <Link href="/" className="name" aria-label="Ivan Pokidyshev, home">
          Ivan Pokidyshev
          <span>Painter · St. Petersburg</span>
        </Link>
        <nav aria-label="Main">
          {NAV.map((n) => (
            <Link key={n.href} href={n.href} aria-current={path.startsWith(n.href) ? "page" : undefined}>
              {n.label}
            </Link>
          ))}
        </nav>
        <button className="burger" aria-expanded={open} aria-controls="menu" onClick={() => setOpen((o) => !o)}>
          {open ? "Close" : "Menu"}
        </button>
      </header>
      <div id="menu" className={`menu${open ? " open" : ""}`} aria-hidden={!open} inert={!open}>
        <Link href="/">Index</Link>
        {NAV.map((n) => (
          <Link key={n.href} href={n.href}>
            {n.label}
          </Link>
        ))}
        <a className="mono dim" href={INSTAGRAM} target="_blank" rel="noopener noreferrer">
          Instagram ↗
        </a>
      </div>
    </>
  );
}
