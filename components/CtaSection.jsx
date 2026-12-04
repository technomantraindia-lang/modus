"use client";

import Image from "next/image";
import { Lora } from "next/font/google";
import { useEffect, useState } from "react";

const editorialSerif = Lora({
  subsets: ["latin"],
  weight: ["400", "500"],
  style: ["normal", "italic"],
  variable: "--font-cta-serif",
  display: "swap",
});

function RightArrowIcon({ className = "h-4 w-4" }) {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M3.5 8h9" />
      <path d="M9 4.5 12.5 8 9 11.5" />
    </svg>
  );
}

export default function CtaSection() {
  const [modalMode, setModalMode] = useState(null); // "quote" | "experts" | null
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [requirement, setRequirement] = useState("");
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (!modalMode) return;
    const onKeyDown = (e) => {
      if (e.key === "Escape") setModalMode(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [modalMode]);

  const openModal = (mode) => {
    setSubmitted(false);
    setModalMode(mode);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubmitted(true);
  };

  return (
    <>
      <section
        id="quote"
        aria-labelledby="cta-heading"
        className={`${editorialSerif.variable} scroll-mt-6 pb-4 pt-2 sm:pb-6`}
      >
        <div className="relative mx-auto flex min-h-[340px] w-full items-center overflow-hidden rounded-[20px] border border-[color:var(--hm-accent-border,rgba(0,150,214,0.30))] bg-[var(--hm-dark-1,#050C14)] shadow-[0_26px_70px_rgba(6,21,36,0.2)] sm:min-h-[380px] lg:min-h-[410px]">
          {/* Background Pressure Gauge & Dusk Refinery Image */}
          <Image
            src="/images/cta.png"
            alt="Industrial stainless pressure gauge and control valve assembly at dusk"
            fill
            sizes="100vw"
            className="object-cover object-left lg:object-[18%_50%]"
          />

          {/* Mobile legibility scrim + Desktop right-half smooth dark fade */}
          <div
            className="pointer-events-none absolute inset-0 lg:hidden"
            style={{
              background:
                "linear-gradient(180deg, rgba(5,12,20,0.72) 0%, rgba(5,12,20,0.88) 52%, rgba(5,10,16,0.96) 100%)",
            }}
          />
          <div
            className="pointer-events-none absolute inset-0 hidden lg:block"
            style={{
              background:
                "linear-gradient(90deg, rgba(5,12,20,0.08) 0%, rgba(5,12,20,0.48) 38%, rgba(5,12,20,0.92) 56%, #050C14 76%, #040910 100%)",
            }}
          />

          {/* Right-Aligned Editorial Copy & Dual CTAs */}
          <div className="relative z-10 w-full px-6 py-11 sm:px-10 lg:ml-auto lg:w-[54%] lg:py-14 lg:pl-6 lg:pr-[5.5%]">
            <div className="flex items-center gap-3.5">
              <span
                className="h-[1px] w-9 bg-[var(--hm-accent,#00A3E0)]"
                aria-hidden="true"
              />
              <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[color:var(--hm-accent,#38BDF8)] sm:text-[11.5px]">
                Request For Quote
              </span>
            </div>

            <h2
              id="cta-heading"
              className="mt-4 text-[32px] font-normal leading-[1.1] tracking-[-0.02em] text-[#F4F8FB] sm:text-[40px] lg:text-[44px] xl:text-[48px]"
              style={{
                fontFamily: "var(--font-cta-serif), Georgia, serif",
              }}
            >
              Need Spare Parts, MRO
              <br />
              Support or a{" "}
              <span className="italic text-[color:var(--hm-accent,#00A3E0)]">Custom Solution?</span>
            </h2>

            <p className="mt-4 max-w-[490px] text-[15px] leading-[1.6] text-[#CEC3B8] sm:text-[15.5px]">
              Share your requirement and our engineering team will get back with
              the right solution and quotation.
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3.5">
              <button
                type="button"
                onClick={() => openModal("quote")}
                className="inline-flex h-[46px] cursor-pointer items-center gap-2.5 rounded-[10px] bg-[#F6F1EA] px-6 text-[14px] font-semibold tracking-[-0.01em] text-[#140E0A] shadow-[0_12px_26px_rgba(0,0,0,0.42)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-white sm:h-[48px]"
              >
                <span>Request a Quote</span>
                <RightArrowIcon className="h-4 w-4 text-[#140E0A]" />
              </button>

              <button
                type="button"
                onClick={() => openModal("experts")}
                className="inline-flex h-[46px] cursor-pointer items-center rounded-[10px] border border-[color:var(--hm-accent-border,rgba(0,150,214,0.65))] bg-[#0A2239]/65 px-6 text-[14px] font-medium text-[#E8F6FC] backdrop-blur-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-[#38BDF8] hover:bg-[#0E3459]/80 hover:text-white sm:h-[48px]"
              >
                Contact Our Experts
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Quote & Expert Inquiry Modal */}
      {modalMode && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-labelledby="cta-modal-title"
          onClick={() => setModalMode(null)}
        >
          <div
            className="w-full max-w-lg rounded-2xl border border-[color:var(--hm-accent-border,rgba(0,150,214,0.35))] bg-[#F8FAFC] p-6 text-[#0A1E33] shadow-2xl sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[color:var(--hm-accent-dark,#0077B6)]">
                  {modalMode === "quote"
                    ? "Request For Quote"
                    : "Engineering Desk"}
                </p>
                <h3
                  id="cta-modal-title"
                  className="mt-1 text-2xl font-normal text-[#0A1E33] sm:text-3xl"
                  style={{
                    fontFamily: "var(--font-cta-serif), Georgia, serif",
                  }}
                >
                  {modalMode === "quote"
                    ? "Share Your Requirement"
                    : "Contact Our Experts"}
                </h3>
              </div>

              <button
                type="button"
                onClick={() => setModalMode(null)}
                aria-label="Close modal"
                className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg border border-[#0A1E33]/15 text-sm text-[#0B3B68] hover:border-[#0A1E33]/40 hover:text-[#0A1E33]"
              >
                ×
              </button>
            </div>

            {modalMode === "experts" && (
              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                <div className="rounded-xl border border-[#E5DCCF] bg-white p-3.5">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[color:var(--hm-accent-dark,#0077B6)]">
                    Vadodara HQ (India)
                  </p>
                  <p className="mt-1 text-sm font-medium text-[#0A1E33]">
                    +91 982 538 2130
                  </p>
                </div>
                <div className="rounded-xl border border-[#E5DCCF] bg-white p-3.5">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[color:var(--hm-accent-dark,#0077B6)]">
                    Orlando Office (USA)
                  </p>
                  <p className="mt-1 text-sm font-medium text-[#0A1E33]">
                    +1 407-777-9618
                  </p>
                </div>
              </div>
            )}

            {submitted ? (
              <div className="mt-5 rounded-xl border border-[color:var(--hm-accent-border,rgba(0,150,214,0.35))] bg-white p-5">
                <p className="text-sm font-semibold text-[#0A1E33]">
                  Request prepared{name ? ` for ${name}` : ""}.
                </p>
                <p className="mt-1.5 text-xs leading-relaxed text-[#524940]">
                  Our engineering desk (`info@modusmachineering.net`) will
                  review your requirement and respond with lead time and pricing.
                </p>
                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="mt-4 inline-flex h-9 cursor-pointer items-center rounded-lg bg-[var(--hm-dark-1,#072B4B)] px-4 text-xs font-medium text-[#F4F8FB] hover:bg-[#0E4D82]"
                >
                  Send Another Inquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="mt-5 space-y-3.5">
                <div>
                  <label className="block text-[11px] font-semibold uppercase tracking-[0.1em] text-[#6E6257]">
                    Your Name
                  </label>
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Full name & company"
                    className="mt-1 w-full rounded-lg border border-[#CBD5E1] bg-white px-3.5 py-2.5 text-sm text-[#0A1E33] focus:border-[#0077B6] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-semibold uppercase tracking-[0.1em] text-[#6E6257]">
                    Work Email *
                  </label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="name@company.com"
                    className="mt-1 w-full rounded-lg border border-[#CBD5E1] bg-white px-3.5 py-2.5 text-sm text-[#0A1E33] focus:border-[#0077B6] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-semibold uppercase tracking-[0.1em] text-[#6E6257]">
                    Part Number / MRO Requirement
                  </label>
                  <textarea
                    rows={3}
                    value={requirement}
                    onChange={(e) => setRequirement(e.target.value)}
                    placeholder="Share part numbers, OEM brand, or turbine service scope..."
                    className="mt-1 w-full rounded-lg border border-[#CBD5E1] bg-white px-3.5 py-2.5 text-sm text-[#0A1E33] focus:border-[#0077B6] focus:outline-none"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full cursor-pointer rounded-[10px] bg-[var(--hm-dark-1,#072B4B)] py-3 text-xs font-semibold text-[#F4F8FB] transition-colors hover:bg-[#0E4D82]"
                >
                  {modalMode === "quote"
                    ? "Submit Quote Request →"
                    : "Send Message to Experts →"}
                </button>
              </form>
            )}
          </div>
        </div>
      )}
    </>
  );
}
