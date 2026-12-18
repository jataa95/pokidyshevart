"use client";

import { useSearchParams } from "next/navigation";
import { useState } from "react";
import { WORKS } from "@/lib/works";
import { Arrow } from "./Icons";

/** Opens the visitor's mail app with the inquiry filled in. */
export default function InquiryForm({ email }: { email: string }) {
  const params = useSearchParams();
  const [work, setWork] = useState(params.get("work") ?? "");

  return (
    <form
      className="form"
      onSubmit={(e) => {
        e.preventDefault();
        const f = new FormData(e.currentTarget);
        const title = WORKS.find((w) => w.slug === work)?.title;
        const subject = title ? `Inquiry: ${title}` : "Inquiry from the website";
        const body = `${f.get("message")}\n\n${f.get("name")}`;
        window.location.href = `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
      }}
    >
      <label>
        Your name
        <input name="name" required autoComplete="name" />
      </label>
      <label>
        About
        <select value={work} onChange={(e) => setWork(e.target.value)}>
          <option value="">A general question</option>
          {WORKS.map((w) => (
            <option key={w.slug} value={w.slug}>
              {w.title}
            </option>
          ))}
        </select>
      </label>
      <label>
        Message
        <textarea name="message" required />
      </label>
      <button className="btn btn-grad" type="submit" style={{ justifySelf: "start" }}>
        Send inquiry <Arrow />
      </button>
    </form>
  );
}
