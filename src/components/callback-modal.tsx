"use client";

import { useEffect, useId, useRef, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { WHATSAPP_ENQUIRY_URL } from "@/lib/site";
import { scrollToId } from "@/lib/hooks";
import { Logo } from "@/components/logo";
import { discoveryReturnFor, keepDiscoveryReturn } from "@/lib/discovery-return";

function openDialog(dialog: HTMLDialogElement | null) {
  if (dialog && !dialog.open) dialog.showModal();
}

export function CallbackModal({
  backHref,
  backLabel = "Back to properties",
}: {
  backHref?: string;
  backLabel?: string;
} = {}) {
  const router = useRouter();
  const pathname = usePathname();
  // Unique per instance: hidden (Activity) routes keep their own copy of this modal.
  const uid = useId();
  useEffect(() => keepDiscoveryReturn(pathname), [pathname]);
  const [menuOpen, setMenuOpen] = useState(false);
  const [formOpen, setFormOpen] = useState(false);
  const [done, setDone] = useState(false);
  const launcher = useRef<HTMLButtonElement>(null);
  const closeAll = () => {
    setMenuOpen(false);
    setFormOpen(false);
    setDone(false);
    requestAnimationFrame(() => launcher.current?.focus({ preventScroll: true }));
  };
  return (
    <>
      {formOpen && (
        <dialog ref={openDialog} className="cb-overlay" aria-label="Request a callback" onCancel={closeAll} onClick={closeAll}>
          <div className="cb-modal" onClick={(e) => e.stopPropagation()}>
            <button className="cb-x" onClick={closeAll} aria-label="Close">
              <svg
                width="12"
                height="12"
                viewBox="0 0 12 12"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
              >
                <path d="M2 2l8 8M10 2l-8 8" strokeLinecap="round" />
              </svg>
            </button>
            {done ? (
              <div className="cb-done">
                <div className="ring">
                  <svg
                    width="24"
                    height="24"
                    viewBox="0 0 26 26"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                  >
                    <path d="M5 13.5l5.5 5.5L21 8" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </div>
                <h4>Thank you.</h4>
                <p>We will call you back shortly.</p>
              </div>
            ) : (
              <form
                className="cb-form"
                onSubmit={(e) => {
                  e.preventDefault();
                  setDone(true);
                }}
              >
                <p className="eyebrow">Request a Callback</p>
                <h4>Tell us how to reach you.</h4>
                <label htmlFor={`v2-cb-name-${uid}`}>Your name</label>
                <input id={`v2-cb-name-${uid}`} required autoComplete="name" />
                <label htmlFor={`v2-cb-phone-${uid}`}>Phone number</label>
                <input id={`v2-cb-phone-${uid}`} required type="tel" autoComplete="tel" />
                <label htmlFor={`v2-cb-email-${uid}`}>Email address</label>
                <input id={`v2-cb-email-${uid}`} required type="email" autoComplete="email" />
                <label htmlFor={`v2-cb-req-${uid}`}>Your requirement</label>
                <select id={`v2-cb-req-${uid}`} defaultValue="List my property">
                  <option>List my property</option>
                  <option>Rent a property</option>
                  <option>Invest through BHuME Pay</option>
                  <option>Something else</option>
                </select>
                <button className="btn gold" type="submit" style={{ width: "100%" }}>
                  Request Callback
                </button>
              </form>
            )}
          </div>
        </dialog>
      )}
      <div className="cfloat">
        {menuOpen && (
          <div className="cf-card">
            <span className="cf-av" aria-hidden="true" style={{ background: "#1C2437", color: "#F1EEE5" }}>
              <Logo size={26} />
            </span>
            <h4>We&apos;re available.</h4>
            <p>Want to list a property or rent one?</p>
            <a
              className="btn gold"
              href={WHATSAPP_ENQUIRY_URL}
              target="_blank"
              rel="noopener noreferrer"
            >
              Reach us on WhatsApp
            </a>
            <button
              className="btn ghost"
              type="button"
              onClick={() => {
                setMenuOpen(false);
                setFormOpen(true);
              }}
            >
              Request a callback
            </button>
            <button
              className="cf-contact"
              type="button"
              onClick={() => {
                closeAll();
                scrollToId("contact");
              }}
            >
              Full contact details ↗
            </button>
          </div>
        )}
        {backHref && !menuOpen && !formOpen && (
          <Link
            className="cf-fab cf-fab-back"
            href={backHref}
            aria-label={backLabel}
            title={backLabel}
            onClick={(e) => {
              if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
              // Opened from a discovery result: step back so the preserved filters, pages and scroll return.
              if (discoveryReturnFor(pathname)) {
                e.preventDefault();
                router.back();
              }
            }}
          >
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.9"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M19 12H5M11 6l-6 6 6 6" />
            </svg>
          </Link>
        )}
        <button
          ref={launcher}
          className={`cf-fab ${menuOpen ? "open" : ""}`}
          onClick={() => {
            setFormOpen(false);
            setDone(false);
            setMenuOpen(!menuOpen);
          }}
          aria-label={menuOpen ? "Close contact options" : "Contact YoFo Homes"}
        >
          {menuOpen ? (
            <svg
              width="20"
              height="20"
              viewBox="0 0 14 14"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
            >
              <path d="M2.5 2.5l9 9M11.5 2.5l-9 9" strokeLinecap="round" />
            </svg>
          ) : (
            <svg
              width="22"
              height="22"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.6"
            >
              <path
                d="M4 6.5A2.5 2.5 0 0 1 6.5 4h11A2.5 2.5 0 0 1 20 6.5v8a2.5 2.5 0 0 1-2.5 2.5H9l-4.1 3.1c-.5.4-1.2 0-1.2-.6V6.5z"
                strokeLinejoin="round"
              />
              <path d="M8.5 9.5h7M8.5 12.5h4.5" strokeLinecap="round" />
            </svg>
          )}
        </button>
      </div>
    </>
  );
}
