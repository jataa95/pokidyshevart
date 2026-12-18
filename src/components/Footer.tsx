import { Brand, NavLinks } from "./Header";
import { Instagram } from "./Icons";
import { INSTAGRAM } from "@/lib/works";

export default function Footer() {
  return (
    <footer>
      <div className="wrap">
        <div className="foot">
          <Brand />
          <div className="foot-links">
            <NavLinks label="Footer" />
          </div>
          <div className="social">
            <a href={INSTAGRAM} target="_blank" rel="noopener noreferrer" aria-label="Instagram">
              <Instagram />
            </a>
          </div>
        </div>
        <p className="legal">
          © Ivan Pokidyshev. All artworks and images are the property of the artist and may not be reproduced without
          permission.
        </p>
      </div>
    </footer>
  );
}
