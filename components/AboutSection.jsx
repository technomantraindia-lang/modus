"use client";

import Image from "next/image";
import Link from "next/link";
import { Lora } from "next/font/google";
import { useEffect, useState } from "react";

const editorialSerif = Lora({
  subsets: ["latin"],
  weight: ["400", "500"],
  style: ["normal", "italic"],
  variable: "--font-about-serif",
  display: "swap",
});

const TRUST_CARDS = [
  {
    id: "iso",
    title: "ISO 9001:2015",
    subtitle: "Certified Company",
  },
  {
    id: "presence",
    title: "India & USA",
    subtitle: "Operational Presence",
  },
  {
    id: "experience",
    title: "20+ Years",
    subtitle: "Engineering Excellence",
  },
];

const PROFILE_HIGHLIGHTS = [
  {
    code: "01",
    heading: "Core Divisions",
    detail:
      "Gas & steam turbine commissioning, erection, overhauling, boiler contracting, and 3/4/5-axis CNC precision machining with CMM inspection.",
  },
  {
    code: "02",
    heading: "Global Heritage & Leadership",
    detail:
      "Founded in 2008 in Vadodara, India and expanded to Orlando, Florida (2015) serving Oil & Gas, Aerospace, Marine, Defence, and Power.",
  },
  {
    code: "03",
    heading: "Offices & Contacts",
    detail:
      "Vadodara HQ (+91 982 538 2130) · Orlando USA (+1 407-777-9618) · info@modusmachineering.net",
  },
];

function BentArrowIcon({ className = "h-3.5 w-3.5" }) {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M3.5 11.5V7a2 2 0 0 1 2-2h7" />
      <path d="M9.5 2.25 12.5 5 9.5 7.75" />
    </svg>
  );
}

function CardIcon({ id }) {
  const iconClass = "h-8 w-8 sm:h-9 sm:w-9 text-[color:var(--hm-accent-dark,#0077B6)]";
  if (id === "iso") {
    return (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.45"
        strokeLinecap="round"
        strokeLinejoin="round"
        className={iconClass}
        aria-hidden="true"
      >
        <circle cx="12" cy="9.5" r="5.5" />
        <path d="M9 14.2 7.8 21l4.2-2.2L16.2 21 15 14.2" />
        <path d="m12 7.2.7 1.4 1.5.2-1.1 1 .3 1.5L12 10.6l-1.4.7.3-1.5-1.1-1 1.5-.2.7-1.4Z" />
      </svg>
    );
  }
  if (id === "presence") {
    return (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.45"
        strokeLinecap="round"
        strokeLinejoin="round"
        className={iconClass}
        aria-hidden="true"
      >
        <path d="M12 20.5s6-5.2 6-10.5a6 6 0 1 0-12 0c0 5.3 6 10.5 6 10.5Z" />
        <circle cx="12" cy="10" r="2.2" />
      </svg>
    );
  }
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.45"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={iconClass}
      aria-hidden="true"
    >
      <circle cx="12" cy="7.5" r="2.6" />
      <path d="M7.5 18.5v-1a4.5 4.5 0 0 1 9 0v1" />
      <circle cx="6.2" cy="10" r="2" />
      <path d="M3 18.5v-.8a3.2 3.2 0 0 1 3.8-3.1" />
      <circle cx="17.8" cy="10" r="2" />
      <path d="M21 18.5v-.8a3.2 3.2 0 0 0-3.8-3.1" />
    </svg>
  );
}

function PlantSilhouetteWatermark() {
  return (
    <svg
      viewBox="0 0 680 170"
      fill="none"
      className="pointer-events-none absolute bottom-0 right-0 h-[155px] w-auto opacity-45 sm:h-[195px]"
      aria-hidden="true"
    >
      {/* Subtle refinery / turbine plant skyline */}
      <g fill="#DED3C5">
        <rect x="330" y="92" width="16" height="60" />
        <rect x="352" y="74" width="22" height="78" />
        <rect x="384" y="42" width="12" height="110" />
        <rect x="400" y="54" width="10" height="98" />
        <rect x="424" y="78" width="28" height="74" />
        <rect x="462" y="96" width="38" height="56" />
        <rect x="514" y="24" width="24" height="128" />
        <rect x="546" y="48" width="14" height="104" />
        <rect x="568" y="80" width="34" height="72" />
        <rect x="610" y="92" width="24" height="60" />
        <path d="M335 92h140v4H335zM420 68h42v3H420zM508 38h36v3H508z" />
      </g>
      {/* Flowing cream silk contour curves */}
      <path
        d="M0 156C165 112 310 144 455 128C555 116 620 132 680 120V170H0V156Z"
        fill="#E9DFD2"
        fillOpacity="0.65"
      />
      <path
        d="M110 170C270 130 430 152 680 134V170H110Z"
        fill="#EFE6DA"
        fillOpacity="0.8"
      />
    </svg>
  );
}

export default function AboutSection() {
  const [modalMode, setModalMode] = useState(null);

  useEffect(() => {
    if (!modalMode) return;
    const onKeyDown = (e) => {
      if (e.key === "Escape") setModalMode(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [modalMode]);

  return (
    <>
      <section
        id="company"
        aria-labelledby="about-heading"
        className={`${editorialSerif.variable} relative mx-auto mt-6 w-full overflow-hidden px-[4.8%] pb-14 pt-6 text-[#0A1E33] sm:mt-8 sm:pb-16 sm:pt-8 lg:mt-8 lg:pb-20 lg:pt-8`}
      >
        <PlantSilhouetteWatermark />

        <div className="relative z-10 grid grid-cols-1 items-stretch gap-9 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Pill, Serif Heading, Workshop Turbine Image + Frosted Card */}
          <div className="flex flex-col lg:col-span-6">
            <div className="flex items-center gap-4">
              <span className="inline-flex items-center rounded-full border border-[#F59E0B]/50 bg-[#FBBF24] px-4 py-1 text-[12px] font-semibold text-[#061527] shadow-[0_4px_12px_rgba(251,191,36,0.22)]">
                About Us
              </span>
              <span
                className="h-[1.5px] w-10 bg-[#F59E0B]"
                aria-hidden="true"
              />
            </div>

            <h2
              id="about-heading"
              className="mt-4 text-[34px] font-normal leading-[1.08] tracking-[-0.02em] text-[#0A1E33] sm:text-[42px] lg:text-[46px] xl:text-[50px]"
              style={{
                fontFamily: "var(--font-about-serif), Georgia, serif",
              }}
            >
              A Trusted Partner in
              <br />
              Turbine Engineering
              <br />
              for{" "}
              <span className="italic text-[color:var(--hm-accent-dark,#0077B6)]">Over 20 Years.</span>
            </h2>

            {/* Compact 16:9 Horizontal Turbine Frame with Bottom-Left Frosted Card */}
            <div className="relative mt-6 h-[260px] w-full overflow-hidden rounded-[16px] bg-[#0B0908] shadow-[0_22px_50px_rgba(24,16,10,0.16)] sm:h-[320px] lg:h-[355px] xl:h-[380px]">
              <Image
                src="/images/home-turbine-dark.jpg"
                alt="Industrial axial gas and steam turbine rotor assembly"
                fill
                loading="eager"
                sizes="(max-width: 1023px) 100vw, 48vw"
                className="scale-[1.06] object-cover object-[74%_50%]"
              />
              <div
                className="pointer-events-none absolute inset-0"
                style={{
                  background:
                    "radial-gradient(ellipse 65% 58% at 18% 84%, rgba(8, 9, 9, 0.78) 0%, transparent 72%)",
                }}
              />

              {/* Bottom-Left Frosted Support Badge */}
              <div
                className="absolute bottom-3.5 left-3.5 flex items-center gap-3 rounded-[12px] border border-white/20 px-4 py-3 text-white sm:bottom-5 sm:left-5 sm:gap-3.5 sm:px-5 sm:py-3.5"
                style={{
                  background:
                    "linear-gradient(145deg, rgba(255, 255, 255, 0.1) 0%, rgba(28, 22, 18, 0.66) 55%, rgba(12, 10, 8, 0.84) 100%)",
                  backdropFilter: "blur(16px)",
                  WebkitBackdropFilter: "blur(16px)",
                  boxShadow:
                    "inset 0 1px 0 rgba(255, 255, 255, 0.22), 0 14px 32px rgba(0, 0, 0, 0.36)",
                }}
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="h-7 w-7 shrink-0 text-[#EFE7DE] sm:h-8 sm:w-8"
                  aria-hidden="true"
                >
                  <circle cx="12" cy="12" r="3" />
                  <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09a1.65 1.65 0 0 0-1-1.51 1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09a1.65 1.65 0 0 0 1.51-1 1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33h.08A1.65 1.65 0 0 0 9.91 3V2.9a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82v.08a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1Z" />
                </svg>
                <div className="text-[12.5px] font-medium leading-[1.35] text-[#F1F7FC] sm:text-[13.5px]">
                  <p>Turbine MRO</p>
                  <p>&amp; Lifecycle Support</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Narrative + Buttons aligned mid-headline, 3 Trust Cards flush with image bottom */}
          <div className="flex flex-col items-start justify-between lg:col-span-6 lg:pt-[82px] xl:pt-[90px]">
            <div>
              <p className="max-w-[600px] text-[16px] leading-[1.66] text-[#3B322A] sm:text-[17.5px] lg:text-[18px]">
                We are an industrial engineering company specializing in gas and
                steam turbine MRO, commissioning, overhaul and high-precision
                spare parts solutions. With a strong presence in India and the
                USA, we deliver reliable, efficient and long-term engineering
                support to global industries.
              </p>

              {/* Primary Dark Gradient CTA + Video Button */}
              <div className="mt-7 flex flex-wrap items-center gap-6 sm:mt-8">
              <button
                type="button"
                onClick={() => setModalMode("profile")}
                className="inline-flex h-[50px] cursor-pointer items-center gap-3 rounded-[10px] px-7 text-[14.5px] font-medium text-[#F4F8FB] transition-all duration-200 hover:-translate-y-0.5 hover:brightness-110 sm:h-[54px] sm:text-[15px]"
                style={{
                  background:
                    "linear-gradient(180deg, var(--hm-dark-2, #0E4D82) 0%, var(--hm-dark-1, #072B4B) 100%)",
                  boxShadow:
                    "inset 0 1px 0 rgba(168, 226, 255, 0.2), 0 12px 24px rgba(7, 43, 75, 0.22)",
                }}
              >
                <span>Our Company Profile</span>
                <BentArrowIcon className="h-4 w-4 text-[#F4F8FB]" />
              </button>

              <button
                type="button"
                onClick={() => setModalMode("video")}
                className="group inline-flex cursor-pointer items-center gap-3.5 text-[14.5px] font-medium text-[#0A1E33] transition-colors hover:text-[#B45309] sm:text-[15px]"
              >
                <span className="flex h-10 w-10 items-center justify-center rounded-full border border-[#F59E0B]/50 bg-[#FBBF24] text-[#061527] shadow-[0_6px_16px_rgba(251,191,36,0.3)] transition-transform duration-200 group-hover:scale-105 group-hover:brightness-105 sm:h-11 sm:w-11">
                  <svg
                    viewBox="0 0 12 12"
                    fill="currentColor"
                    className="ml-0.5 h-3 w-3"
                    aria-hidden="true"
                  >
                    <path d="M3 2.2v7.6L9.8 6 3 2.2z" />
                  </svg>
                </span>
                <span>Watch Company Video</span>
              </button>
            </div>
            </div>

            {/* 3 Light Architectural Trust Cards */}
            <div className="mt-9 grid w-full grid-cols-1 gap-4 sm:grid-cols-3 sm:gap-5 lg:mt-8">
              {TRUST_CARDS.map((card) => (
                <div
                  key={card.id}
                  className="rounded-[14px] border border-[#E6DDD0] bg-[#FDFBF8]/92 px-6 py-6 shadow-[0_10px_28px_rgba(45,30,18,0.04)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#C89D7C]/65 sm:px-6 sm:py-7"
                >
                  <CardIcon id={card.id} />
                  <p className="mt-4 text-[17.5px] font-semibold tracking-[-0.015em] text-[#0A1E33] sm:text-[19px]">
                    {card.title}
                  </p>
                  <p className="mt-1.5 text-[13.5px] text-[#6E6257] sm:text-[14px]">
                    {card.subtitle}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Profile & Overview Modal */}
      {modalMode && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-labelledby="about-modal-title"
          onClick={() => setModalMode(null)}
        >
          <div
            className="w-full max-w-xl rounded-2xl border border-[color:var(--hm-accent-border,rgba(0,150,214,0.35))] bg-[#F8FAFC] p-6 text-[#0A1E33] shadow-2xl sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[color:var(--hm-accent-dark,#0077B6)]">
                  Modus Machineering
                </p>
                <h3
                  id="about-modal-title"
                  className="mt-1 text-2xl font-normal text-[#0A1E33] sm:text-3xl"
                  style={{
                    fontFamily: "var(--font-about-serif), Georgia, serif",
                  }}
                >
                  {modalMode === "profile"
                    ? "Company Profile & Global Footprint"
                    : "Engineering Capabilities Overview"}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setModalMode(null)}
                className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg border border-[#0A1E33]/15 text-sm text-[#0B3B68] hover:border-[#0A1E33]/40 hover:text-[#0A1E33]"
                aria-label="Close dialog"
              >
                ×
              </button>
            </div>

            <div className="mt-5 space-y-3.5">
              {PROFILE_HIGHLIGHTS.map((item) => (
                <div
                  key={item.code}
                  className="rounded-xl border border-[#E5DCCF] bg-white p-4"
                >
                  <div className="flex items-center gap-2.5">
                    <span className="text-[11px] font-semibold tracking-[0.14em] text-[color:var(--hm-accent-dark,#0077B6)]">
                      {item.code}
                    </span>
                    <p className="text-sm font-semibold text-[#0A1E33]">
                      {item.heading}
                    </p>
                  </div>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#524940]">
                    {item.detail}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-6 flex items-center justify-between gap-4 border-t border-[#E5DCCF] pt-5">
              <span className="text-xs text-[#6E6257]">
                ISO 9001:2015 Safety Standards
              </span>
              <Link
                href="/products"
                className="inline-flex h-10 items-center gap-2 rounded-[10px] bg-[var(--hm-dark-1,#072B4B)] px-4 text-xs font-medium text-[#F4F8FB] hover:bg-[#0E4D82]"
              >
                Explore Spare Parts Catalog ↗
              </Link>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
