export type Series = "painting" | "thermo" | "cold";

export const SERIES: Record<Series, { name: string; medium: string; blurb: string }> = {
  painting: {
    name: "Night Paintings",
    medium: "Tempera on canvas",
    blurb: "People who glow like lanterns on dark shores and forest paths.",
  },
  thermo: {
    name: "Light and Warmth",
    medium: "Thermography · since 2018",
    blurb: "Heat exchange as a form of human communication.",
  },
  cold: {
    name: "Cold Light",
    medium: "Thermography · print 2025–2026",
    blurb: "The same bodies seen in blue: warmth fading into stillness.",
  },
};

/** A titled work with its own page. */
export type Work = {
  slug: string;
  title: string;
  ru?: string;
  medium: string;
  year: string;
  series: Series;
  /** Image used on cards (portrait crop works best). */
  cover: string;
  /** Full view of the piece, used at the top of its page. */
  hero: string;
  heroWide?: boolean;
  details: string[];
  note: string;
};

export const WORKS: Work[] = [
  {
    slug: "carefree-strolls-at-the-edge-of-the-night",
    title: "Carefree Strolls at the Edge of the Night",
    ru: "Беззаботные прогулки на краю ночи",
    medium: "Tempera on canvas",
    year: "2026",
    series: "painting",
    cover: "strolls-full.jpg",
    hero: "strolls-full.jpg",
    heroWide: true,
    details: ["strolls-shore.jpg", "strolls-tide.jpg", "strolls-swimmer.jpg", "strolls-academy.jpg"],
    note: "A long night shore seen from above. Walkers glow like lanterns on the warm sand, and their light thins out as the tide line runs into dark water, until a single swimmer is left far out at sea.",
  },
  {
    slug: "dark-night-of-the-soul",
    title: "Dark Night of the Soul",
    ru: "Тёмная ночь души",
    medium: "Tempera on canvas",
    year: "2026",
    series: "painting",
    cover: "darknight-2.jpg",
    hero: "darknight-full.jpg",
    heroWide: true,
    details: ["darknight-1.jpg", "darknight-2.jpg", "darknight-3.jpg"],
    note: "A pine forest lit only by the people inside it. Each figure rests a hand on a trunk, as if steadying itself, and the light it gives off is the only way through the trees.",
  },
  {
    slug: "untitled-2026",
    title: "Untitled",
    ru: "Без названия",
    medium: "Tempera and oil on canvas",
    year: "2026",
    series: "painting",
    cover: "untitled-studio.jpg",
    hero: "untitled.jpg",
    details: ["untitled-detail.jpg", "untitled-studio.jpg"],
    note: "The artist’s latest painting, still untitled: a sleeping head that burns amber against black, painted as if lit from within.",
  },
  {
    slug: "warm-touch",
    title: "Warm Touch",
    medium: "Thermography, print",
    year: "2025–2026",
    series: "thermo",
    cover: "warm-touch.jpg",
    hero: "warm-touch.jpg",
    details: ["hands.jpg", "mother.jpg"],
    note: "Two figures seated face to face, hands meeting between them. On the thermal image the warmth seems to pool where they touch.",
  },
  {
    slug: "cold-light",
    title: "Cold Light",
    medium: "Thermography, print",
    year: "2025–2026",
    series: "cold",
    cover: "cold-light.jpg",
    hero: "cold-light.jpg",
    details: ["table.jpg", "curtain.jpg", "long-hair.jpg"],
    note: "A pregnant woman in profile, rendered in the cold blue palette of the thermal camera, with veins of warmth branching across the skin.",
  },
];

export const workBySlug = (slug: string) => WORKS.find((w) => w.slug === slug);

/** Every image in the archive, in display order. */
export type ArchiveItem = {
  src: string;
  title: string;
  medium: string;
  series: Series;
  slug?: string;
  wide?: boolean;
};

const P = "Tempera on canvas, 2026";
const strolls = WORKS[0].slug;
const night = WORKS[1].slug;
const untitled = WORKS[2].slug;

export const ARCHIVE: ArchiveItem[] = [
  { src: "strolls-full.jpg", title: "Carefree Strolls at the Edge of the Night", medium: P, series: "painting", slug: strolls, wide: true },
  { src: "warm-touch.jpg", title: "Warm Touch", medium: "Thermography, print 2025–2026", series: "thermo", slug: "warm-touch" },
  { src: "cold-light.jpg", title: "Cold Light", medium: "Thermography, print 2025–2026", series: "cold", slug: "cold-light" },
  { src: "strolls-shore.jpg", title: "Carefree Strolls, detail", medium: P, series: "painting", slug: strolls },
  { src: "mother.jpg", title: "Light and Warmth", medium: "Thermography", series: "thermo" },
  { src: "table.jpg", title: "Cold Light", medium: "Thermography", series: "cold" },
  { src: "untitled.jpg", title: "Untitled", medium: "Tempera and oil on canvas, 2026", series: "painting", slug: untitled },
  { src: "darknight-1.jpg", title: "Dark Night of the Soul, detail", medium: P, series: "painting", slug: night },
  { src: "kiss.jpg", title: "Light and Warmth", medium: "Thermography", series: "thermo" },
  { src: "curtain.jpg", title: "Cold Light", medium: "Thermography", series: "cold" },
  { src: "strolls-tide.jpg", title: "Carefree Strolls, detail", medium: P, series: "painting", slug: strolls },
  { src: "darknight-full.jpg", title: "Dark Night of the Soul", medium: P, series: "painting", slug: night, wide: true },
  { src: "bath.jpg", title: "Light and Warmth", medium: "Thermography", series: "thermo" },
  { src: "long-hair.jpg", title: "Cold Light", medium: "Thermography", series: "cold" },
  { src: "strolls-swimmer.jpg", title: "Carefree Strolls, detail", medium: P, series: "painting", slug: strolls },
  { src: "hands.jpg", title: "Light and Warmth", medium: "Thermography", series: "thermo" },
  { src: "crouch.jpg", title: "Cold Light", medium: "Thermography", series: "cold" },
  { src: "untitled-detail.jpg", title: "Untitled, detail", medium: "Tempera and oil on canvas, 2026", series: "painting", slug: untitled },
  { src: "darknight-3.jpg", title: "Dark Night of the Soul, detail", medium: P, series: "painting", slug: night },
  { src: "amber-figure.jpg", title: "Light and Warmth", medium: "Thermography", series: "thermo" },
  { src: "three-graces.jpg", title: "Cold Light", medium: "Thermography", series: "cold" },
  { src: "violet-figure.jpg", title: "Light and Warmth", medium: "Thermography", series: "thermo" },
  { src: "violet-pair.jpg", title: "Light and Warmth", medium: "Thermography", series: "thermo" },
  { src: "wanderer.jpg", title: "Light and Warmth", medium: "Thermography", series: "thermo" },
];

export const INSTAGRAM = "https://www.instagram.com/pokidyshev_art/";
/** Set NEXT_PUBLIC_CONTACT_EMAIL to show an email address and enable the inquiry form. */
export const CONTACT_EMAIL = process.env.NEXT_PUBLIC_CONTACT_EMAIL ?? "";
