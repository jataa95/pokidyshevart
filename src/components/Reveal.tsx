"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

/**
 * - `.rv` / `.rv-img` fade or wipe in once, when they enter the viewport.
 * - `.therm` images "heat up" into colour while they sit in the middle band of the screen.
 */
export default function Reveal() {
  const path = usePathname();
  useEffect(() => {
    const once = new IntersectionObserver(
      (es) =>
        es.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("in");
            once.unobserve(e.target);
          }
        }),
      { rootMargin: "0px 0px -6% 0px" },
    );
    const heat = new IntersectionObserver(
      (es) => es.forEach((e) => e.target.classList.toggle("heated", e.isIntersecting)),
      { rootMargin: "-30% 0px -30% 0px" },
    );
    const scan = () => {
      document.querySelectorAll(".rv:not(.in), .rv-img:not(.in)").forEach((el) => once.observe(el));
      document.querySelectorAll(".therm").forEach((el) => heat.observe(el));
    };
    scan();
    const atEnd = () => {
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 40)
        document.querySelectorAll(".rv:not(.in), .rv-img:not(.in)").forEach((el) => el.classList.add("in"));
    };
    window.addEventListener("scroll", atEnd, { passive: true });
    // content swapped by client components (filters) needs observing too
    const mo = new MutationObserver(scan);
    mo.observe(document.body, { childList: true, subtree: true });
    return () => {
      once.disconnect();
      heat.disconnect();
      mo.disconnect();
      window.removeEventListener("scroll", atEnd);
    };
  }, [path]);
  return null;
}
