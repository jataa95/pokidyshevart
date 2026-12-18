import type { Metadata } from "next";
import { Suspense } from "react";
import InquiryForm from "@/components/InquiryForm";
import { CONTACT_EMAIL, INSTAGRAM } from "@/lib/works";

export const metadata: Metadata = {
  title: "Contact",
  description: "Write to Ivan Pokidyshev about a work, an exhibition or a commission.",
};

export default function Contact() {
  return (
    <>
      <header className="page-top">
        <p className="mono dim rv">( Contact )</p>
        <h1 className="display rv">
          Write to
          <br />
          <span className="hot">the studio</span>
        </h1>
        <div className="meta">
          <p className="lead rv">About a work, an exhibition, a print, or a visit to the studio in St. Petersburg.</p>
        </div>
      </header>
      <section className="contact">
        <div>
          <a className="channel rv" href={INSTAGRAM} target="_blank" rel="noreferrer">
            <span className="mono dim">Instagram · direct messages</span>
            <span className="big">@pokidyshev_art ↗</span>
          </a>
          {CONTACT_EMAIL && (
            <a className="channel rv" href={`mailto:${CONTACT_EMAIL}`}>
              <span className="mono dim">Email</span>
              <span className="big">{CONTACT_EMAIL}</span>
            </a>
          )}
        </div>
        <div className="rv">
          {CONTACT_EMAIL ? (
            <Suspense>
              <InquiryForm email={CONTACT_EMAIL} />
            </Suspense>
          ) : (
            <p className="dim" style={{ fontSize: 22 }}>The quickest way to reach Ivan is a direct message on Instagram. Mention the title of the work you are asking about.</p>
          )}
        </div>
      </section>
    </>
  );
}
