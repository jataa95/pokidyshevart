import Link from "next/link";
import { Arrow } from "./Icons";

export default function Collect() {
  return (
    <section className="collect">
      <div className="wrap">
        <p className="eyebrow sea rv">Collect or commission</p>
        <h2 className="rv">
          Bring the light <span className="g">home.</span>
        </h2>
        <p className="rv">
          Ask about an original painting, a thermography print, or an exhibition. Send a message to the studio and Ivan
          will reply personally.
        </p>
        <div className="cta rv">
          <Link className="btn btn-grad" href="/contact">
            Inquire about a work <Arrow />
          </Link>
          <Link className="btn btn-ghost" href="/works">
            Browse the archive
          </Link>
        </div>
      </div>
    </section>
  );
}
