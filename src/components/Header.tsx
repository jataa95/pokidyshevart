"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

const NAV = [
  { href: "/works", label: "Works" },
  { href: "/light-and-warmth", label: "Light and Warmth" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export function Brand() {
  return (
    <Link href="/" className="brand" aria-label="Ivan Pokidyshev, home">
      <span className="mark" aria-hidden="true" />
      <span>
        <b>Ivan Pokidyshev</b>
        <small>Painter · St. Petersburg</small>
      </span>
    </Link>
  );
}

export function NavLinks({ label }: { label: string }) {
  const path = usePathname();
  return (
    <nav className="links" aria-label={label}>
      {NAV.map((n) => (
        <Link key={n.href} href={n.href} aria-current={path.startsWith(n.href) ? "page" : undefined}>
          {n.label}
        </Link>
      ))}
    </nav>
  );
}

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const path = usePathname();

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 30);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  useEffect(() => setOpen(false), [path]);

  return (
    <header className={`${scrolled ? "scrolled" : ""} ${open ? "menu" : ""}`}>
      <div className="wrap nav">
        <Brand />
        <NavLinks label="Main" />
        <Link className="btn btn-grad" href="/contact">
          Inquire about a work
        </Link>
        <button
          className="burger"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen((o) => !o)}
        >
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6} aria-hidden="true">
            {open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
          </svg>
        </button>
      </div>
    </header>
  );
}
