import type { Metadata } from "next";
import { Suspense } from "react";
import { External, Instagram } from "@/components/Icons";
import InquiryForm from "@/components/InquiryForm";
import { CONTACT_EMAIL, INSTAGRAM } from "@/lib/works";

export const metadata: Metadata = {
  title: "Contact",
  description: "Ask about an original painting, a thermography print or an exhibition with Ivan Pokidyshev.",
};

export default function Contact() {
  return (
    <section className="page-head" style={{ minHeight: "80vh" }}>
      <div className="wrap contact-grid">
        <div>
          <p className="eyebrow line rv">Contact</p>
          <h1 className="rv">
            Write to the <span className="g">studio.</span>
          </h1>
          <p className="lede rv">
            Ask about an original painting, a thermography print, a commission or an exhibition. Ivan replies
            personally.
          </p>
          <div className="panel rv" style={{ marginTop: 40 }}>
            <h3>Instagram</h3>
            <p>The quickest way to reach the studio is a direct message.</p>
            <div className="cta" style={{ margin: "20px 0 0" }}>
              <a className="btn btn-ghost" href={INSTAGRAM} target="_blank" rel="noopener noreferrer">
                <Instagram /> @pokidyshev_art <External />
              </a>
            </div>
          </div>
        </div>
        <div className="panel rv">
          <h3>Inquiry</h3>
          {CONTACT_EMAIL ? (
            <Suspense>
              <InquiryForm email={CONTACT_EMAIL} />
            </Suspense>
          ) : (
            <p>
              An email inquiry form will appear here once the studio’s email address is set. Until then, please send a
              message on Instagram.
            </p>
          )}
        </div>
      </div>
    </section>
  );
}
