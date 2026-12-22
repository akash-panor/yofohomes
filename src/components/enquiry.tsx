"use client";

import { useEffect, useId, useRef, useState } from "react";
import { SUPPORT_EMAIL, WHATSAPP_ENQUIRY_URL } from "@/lib/site";

export function Enquiry() {
  const [submitted, setSubmitted] = useState(false);
  const [now, setNow] = useState<Date | null>(null);
  const [city, setCity] = useState("Bengaluru");
  const nameInput = useRef<HTMLInputElement>(null);
  // Unique per instance: hidden (Activity) routes keep their own copy of this section.
  const uid = useId();

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- client-only clock avoids hydration mismatch
    setNow(new Date());
    const id = window.setInterval(() => setNow(new Date()), 15e3);
    return () => window.clearInterval(id);
  }, []);

  useEffect(() => {
    let alive = true;
    fetch("/api/geo")
      .then((r) => r.json())
      .then((d: { success?: boolean; city?: string }) => {
        if (alive && d && d.success !== false && d.city) setCity(String(d.city));
      })
      .catch(() => {});
    return () => {
      alive = false;
    };
  }, []);

  const time = now
    ? now
        .toLocaleTimeString("en-IN", {
          hour: "2-digit",
          minute: "2-digit",
          hour12: true,
        })
        .replace(/(am|pm)/i, (m) => m.toUpperCase())
    : "";

  return (
    <section className="v2-sec" id="contact">
      <div className="v2-wrap">
        <div className="cta-band rv">
          <div className="cta-hello">
            <p className="eyebrow">Say Hello</p>
            <h2>
              Hello, it&apos;s <b>{time}</b> in {city}.
              <br />
              We&apos;re <em>available.</em>
            </h2>
            <p className="sub">
              Want to list a property or rent one? Get in touch; we will be happy to walk you
              through your home, rent and deposit options, and how assured rental works for you.
            </p>
            <div className="cta-links">
              <a
                className="cta-link"
                href={WHATSAPP_ENQUIRY_URL}
                target="_blank"
                rel="noopener noreferrer"
              >
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  aria-hidden="true"
                >
                  <path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5.1-1.3A10 10 0 1 0 12 2zm0 18.2a8.2 8.2 0 0 1-4.2-1.1l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2zm4.6-6.1c-.3-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1-.2.3-.6.8-.8 1-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.4-3c-.3-.4.3-.4.6-1.3.1-.2 0-.4 0-.5l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5c-.2 0-.5.1-.7.3-.3.3-1 1-1 2.4s1 2.8 1.2 3c.1.2 2 3.1 4.9 4.3.7.3 1.2.5 1.7.6.7.2 1.3.2 1.8.1.6-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.2-1.2-.1-.1-.2-.2-.5-.3z" />
                </svg>
                Chat on WhatsApp
              </a>
              <button className="cta-link" type="button" onClick={() => nameInput.current?.focus()}>
                Request a callback
              </button>
            </div>
          </div>
          <div className="cta-form">
            {submitted ? (
              <div className="cta-done">
                <div className="ring">
                  <svg
                    width="26"
                    height="26"
                    viewBox="0 0 26 26"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                  >
                    <path d="M5 13.5l5.5 5.5L21 8" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </div>
                <h4>Thank you.</h4>
                <p>We will be in touch shortly.</p>
              </div>
            ) : (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  setSubmitted(true);
                }}
              >
                <label htmlFor={`v2-fname-${uid}`}>Full name</label>
                <input id={`v2-fname-${uid}`} ref={nameInput} required autoComplete="name" />
                <label htmlFor={`v2-fphone-${uid}`}>Phone number</label>
                <input id={`v2-fphone-${uid}`} required type="tel" autoComplete="tel" />
                <label htmlFor={`v2-femail-${uid}`}>Email address</label>
                <input id={`v2-femail-${uid}`} required type="email" autoComplete="email" />
                <label htmlFor={`v2-frole-${uid}`}>I am a…</label>
                <select id={`v2-frole-${uid}`} defaultValue="Property owner">
                  <option>Property owner</option>
                  <option>Tenant / buyer</option>
                  <option>Investor / BHuME Pay</option>
                  <option>Something else</option>
                </select>
                <label htmlFor={`v2-fmsg-${uid}`}>Message (optional)</label>
                <textarea id={`v2-fmsg-${uid}`} />
                <button className="btn gold" type="submit" style={{ width: "100%" }}>
                  Request Callback
                </button>
              </form>
            )}
          </div>
          <div className="cta-strip">
            <a href={WHATSAPP_ENQUIRY_URL} target="_blank" rel="noopener noreferrer">
              Chat with us on WhatsApp
            </a>
            <span>YoFo Homes · Whitefield, Bengaluru</span>
            <a href={`mailto:${SUPPORT_EMAIL}`}>{SUPPORT_EMAIL}</a>
          </div>
        </div>
      </div>
    </section>
  );
}
