"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

/** Fades in every `.rv` element as it scrolls into view. */
export default function Reveal() {
  const path = usePathname();
  useEffect(() => {
    const els = () => document.querySelectorAll<HTMLElement>(".rv:not(.in)");
    const io = new IntersectionObserver(
      (es) =>
        es.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("in");
            io.unobserve(e.target);
          }
        }),
      { threshold: 0, rootMargin: "0px 0px -8% 0px" },
    );
    els().forEach((el) => io.observe(el));
    const atEnd = () => {
      if (window.innerHeight + window.scrollY >= document.body.scrollHeight - 40) els().forEach((el) => el.classList.add("in"));
    };
    window.addEventListener("scroll", atEnd, { passive: true });
    return () => {
      io.disconnect();
      window.removeEventListener("scroll", atEnd);
    };
  }, [path]);
  return null;
}
