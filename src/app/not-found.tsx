import Link from "next/link";

export default function NotFound() {
  return (
    <section className="lost">
      <p className="mono dim">( 404 · 4.0 °C )</p>
      <h1 className="display">
        Lost in
        <br />
        <span className="cold-text">the dark</span>
      </h1>
      <p className="dim">There is nothing warm at this address.</p>
      <Link href="/" className="btn">Back to the light →</Link>
    </section>
  );
}
