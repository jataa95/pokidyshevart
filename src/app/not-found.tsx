import Link from "next/link";

export default function NotFound() {
  return (
    <section className="page-head" style={{ minHeight: "70vh" }}>
      <div className="wrap">
        <p className="eyebrow line">404</p>
        <h1>
          Lost in the <span className="g">dark.</span>
        </h1>
        <p className="lede">This page does not exist.</p>
        <div className="cta">
          <Link className="btn btn-grad" href="/">Back to the start</Link>
        </div>
      </div>
    </section>
  );
}
