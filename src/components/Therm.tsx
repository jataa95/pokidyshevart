import Image from "next/image";

/** A thermogram that sits cold and grey, then heats into colour on hover or when centred on screen. */
export default function Therm({
  src, alt, label, className = "", sizes = "(max-width:760px) 50vw, 33vw", priority,
}: { src: string; alt: string; label: string; className?: string; sizes?: string; priority?: boolean }) {
  return (
    <figure className={`therm ${className}`}>
      <Image src={`/images/${src}`} alt={alt} fill sizes={sizes} priority={priority} />
      <figcaption className="mono">
        <span>{label}</span>
        <span className="temp">◉ heat</span>
      </figcaption>
    </figure>
  );
}
