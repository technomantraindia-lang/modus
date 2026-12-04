import Image from "next/image";
import Link from "next/link";
import { Lora } from "next/font/google";
import { RevealOnScroll } from "@/components/RevealOnScroll";

const editorialSerif = Lora({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-industries-serif",
  display: "swap",
});

const INDUSTRIES = [
  {
    id: "oil-gas",
    code: "01",
    badge: "Upstream & Refining",
    label: "Oil & Gas",
    description:
      "Reliable engineering and spare parts for upstream, midstream and downstream operations.",
    image: "/images/industries/sector-01-oil-gas.jpg",
    imageClass: "object-[50%_38%] scale-[1.04] group-hover:scale-[1.11]",
    divisionHref: "/products#valves-actuators",
    ctaLabel: "Valves & Controls",
  },
  {
    id: "power-gen",
    code: "02",
    badge: "Turbine & Thermal",
    label: "Power Generation",
    description:
      "Turbine MRO, control systems and critical components for continuous power output.",
    image: "/images/industries/sector-02-power-gen.jpg",
    imageClass: "object-[54%_34%] scale-[1.1] group-hover:scale-[1.17]",
    divisionHref: "/products#turbine-power-gen",
    ctaLabel: "Turbine Spares",
  },
  {
    id: "aerospace",
    code: "03",
    badge: "Engine Hot Parts",
    label: "Aerospace",
    description:
      "Precision parts and repair solutions for commercial and industrial aviation.",
    image: "/images/industries/sector-03-aerospace.jpg",
    imageClass: "object-[46%_44%] scale-[1.03] group-hover:scale-[1.1]",
    divisionHref: "/products#turbine-power-gen",
    ctaLabel: "Aviation Hardware",
  },
  {
    id: "marine",
    code: "04",
    badge: "Fleet Propulsion",
    label: "Marine",
    description:
      "Engineered spares and support for marine propulsion and auxiliary systems.",
    image: "/images/industries/sector-04-marine.jpg",
    imageClass: "object-[49%_36%] scale-[1.16] group-hover:scale-[1.23]",
    divisionHref: "/products#marine-heavy",
    ctaLabel: "Marine & Offshore",
  },
  {
    id: "defence",
    code: "05",
    badge: "Strategic Naval",
    label: "Defence",
    description:
      "High-reliability components and MRO support for defence and strategic systems.",
    image: "/images/industries/sector-05-defence.jpg",
    imageClass: "object-[52%_44%] scale-[1.06] group-hover:scale-[1.13]",
    divisionHref: "/products#mechanical-transmission",
    ctaLabel: "Precision Drives",
  },
];

function IndustryIcon({ id }) {
  const iconClass = "h-[20px] w-[20px] text-[#B8E6FA]";
  switch (id) {
    case "oil-gas":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className={iconClass} aria-hidden="true">
          <path d="M4 20h16" />
          <path d="M8.5 20 11 9h2l2.5 11" />
          <path d="M5 10.5 19 6.5" />
          <path d="M18.5 6.8v3.7" />
          <path d="M17.5 10.5h2v2.2h-2z" />
        </svg>
      );
    case "power-gen":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.55" strokeLinecap="round" strokeLinejoin="round" className={iconClass} aria-hidden="true">
          <path d="M13 2.5 5.5 13h5.7L10 21.5 18.5 11h-5.7L13 2.5Z" />
        </svg>
      );
    case "aerospace":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className={iconClass} aria-hidden="true">
          <path d="M12 2.5c.8 0 1.4.8 1.4 2v4.6l7.1 4.4v1.9l-7.1-2.2v4.4l2.4 1.8V21l-3.8-1.1L8.2 21v-1.6l2.4-1.8v-4.4l-7.1 2.2v-1.9l7.1-4.4V4.5c0-1.2.6-2 1.4-2Z" />
        </svg>
      );
    case "marine":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className={iconClass} aria-hidden="true">
          <path d="M4 15.5 12 18l8-2.5-1.6-4.5H5.6L4 15.5Z" />
          <path d="M8 11V7.5h8V11" />
          <path d="M11 7.5V5h2v2.5" />
          <path d="M3 19.5c2 1.2 4 1.2 6 0 2 1.2 4 1.2 6 0 2 1.2 4 1.2 6 0" />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className={iconClass} aria-hidden="true">
          <path d="M12 3 4.5 6.2v5.4c0 4.6 3.2 8.2 7.5 9.4 4.3-1.2 7.5-4.8 7.5-9.4V6.2L12 3Z" />
          <path d="m12 8.2.9 1.8 2 .3-1.4 1.4.3 2-1.8-.9-1.8.9.3-2-1.4-1.4 2-.3.9-1.8Z" />
        </svg>
      );
  }
}

function RightArrowIcon({ className = "h-3.5 w-3.5" }) {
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
      <path d="M3.5 8h9" />
      <path d="M9 4.5 12.5 8 9 11.5" />
    </svg>
  );
}

export default function IndustriesSection() {
  return (
    <section
      id="industries"
      aria-labelledby="industries-heading"
      className={`${editorialSerif.variable} mx-auto w-full px-[4.8%] pb-14 pt-12 text-[#0A1E33] sm:pb-16 sm:pt-14 lg:pb-20 lg:pt-16`}
    >
      {/* Top Pill + Rule */}
      <div className="flex items-center gap-4">
        <span className="inline-flex items-center rounded-full border border-[#F59E0B]/50 bg-[#FBBF24] px-4 py-1 text-[12px] font-semibold text-[#061527] shadow-[0_4px_12px_rgba(251,191,36,0.22)]">
          Industries We Serve
        </span>
        <span
          className="h-[1.5px] w-10 bg-[#F59E0B]"
          aria-hidden="true"
        />
      </div>

      {/* Editorial Heading + Vertical Copper Divider + Summary */}
      <div className="mt-4 flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between lg:gap-10">
        <h2
          id="industries-heading"
          className="text-[34px] font-normal leading-[1.08] tracking-[-0.02em] text-[#0A1E33] sm:text-[42px] lg:text-[46px] xl:text-[50px]"
          style={{
            fontFamily: "var(--font-industries-serif), Georgia, serif",
          }}
        >
          Serving Critical Industries
          <br />
          <span className="italic text-[color:var(--hm-accent-dark,#0077B6)]">Around the World.</span>
        </h2>

        <span
          className="hidden h-14 w-[1.5px] shrink-0 bg-[#F59E0B]/70 lg:block"
          aria-hidden="true"
        />

        <p className="max-w-[400px] text-[15px] leading-[1.6] text-[#3B322A] sm:text-[15.5px]">
          Our engineering solutions, MRO services and industrial spare parts
          support mission-critical operations across key global industries.
        </p>
      </div>

      {/* 5 Dark Obsidian Full-Bleed Chiaroscuro Cards */}
      <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3 lg:mt-10 lg:grid-cols-5">
        {INDUSTRIES.map((industry, idx) => (
          <RevealOnScroll
            key={industry.id}
            delayMs={idx * 90}
            variant="up"
            className="flex"
          >
            <Link
              href={industry.divisionHref}
              className="group relative flex h-[360px] w-full flex-col justify-between overflow-hidden rounded-[18px] border border-[#FBBF24]/30 bg-[var(--hm-dark-1,#050C14)] p-5 shadow-[0_20px_48px_rgba(6,21,36,0.18)] transition-all duration-300 hover:-translate-y-1.5 hover:border-[#FBBF24] hover:shadow-[0_28px_60px_rgba(6,21,36,0.34),0_0_26px_rgba(251,191,36,0.24)] sm:h-[370px] lg:h-[360px] xl:h-[386px]"
            >
            {/* Full-bleed edge-to-edge photography */}
            <Image
              src={industry.image}
              alt={`${industry.label} industrial sector`}
              fill
              sizes="(max-width: 639px) 100vw, (max-width: 767px) 50vw, (max-width: 1023px) 33vw, 20vw"
              className={`object-cover contrast-[1.06] saturate-[0.94] transition-transform duration-700 ease-out ${industry.imageClass}`}
            />

            {/* Deep Chiaroscuro Obsidian Gradient Scrim */}
            <div
              className="pointer-events-none absolute inset-0"
              style={{
                background:
                  "linear-gradient(180deg, rgba(9,7,5,0.44) 0%, rgba(10,7,5,0.08) 28%, rgba(10,7,5,0.38) 50%, rgba(10,7,5,0.92) 74%, #090605 100%)",
              }}
            />

            {/* Subtle Hover Copper Inner Bloom */}
            <div
              className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
              style={{
                background:
                  "radial-gradient(ellipse 85% 55% at 50% 100%, rgba(251, 191, 36, 0.2) 0%, transparent 72%)",
              }}
            />

            {/* Top Floating Pill + Index Tag */}
            <div className="relative z-10 flex items-center justify-between gap-2">
              <span className="inline-flex items-center rounded-full border border-[#FBBF24]/40 bg-[#061527]/80 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.11em] text-[#FCD34D] backdrop-blur-md">
                {industry.badge}
              </span>
              <span className="font-mono text-[11px] font-medium tracking-[0.14em] text-white/65">
                {industry.code}
              </span>
            </div>

            {/* Bottom Content Stack */}
            <div className="relative z-10 flex flex-col">
              {/* Icon Medallion */}
              <div
                className="mb-3 flex h-10 w-10 items-center justify-center rounded-[10px] border border-[#FBBF24]/50 bg-[#061527]/85 text-[#FBBF24] backdrop-blur-md transition-all duration-300 group-hover:scale-105 group-hover:border-[#FBBF24] group-hover:bg-[#FBBF24] group-hover:text-[#061527]"
                style={{
                  boxShadow:
                    "inset 0 1px 0 rgba(254, 240, 138, 0.25), 0 8px 18px rgba(0, 0, 0, 0.48)",
                }}
              >
                <IndustryIcon id={industry.id} />
              </div>

              <h3
                className="text-[19px] font-semibold leading-[1.2] tracking-[-0.015em] text-[#F6F1EA] transition-colors group-hover:text-white"
                style={{
                  fontFamily: "var(--font-industries-serif), Georgia, serif",
                }}
              >
                {industry.label}
              </h3>

              {/* Expandable Bronze Hairline Accent */}
              <span
                className="mt-2 h-[1.5px] w-7 bg-[#FBBF24]/80 transition-all duration-300 group-hover:w-12 group-hover:bg-[#FBBF24]"
                aria-hidden="true"
              />

              <p className="mt-2.5 text-[12.5px] leading-[1.5] text-[#CBD5E1]">
                {industry.description}
              </p>

              {/* Footer Action Link Row */}
              <div className="mt-3.5 flex items-center justify-between border-t border-white/[0.1] pt-3 text-[11.5px] font-medium text-[#FCD34D]">
                <span>{industry.ctaLabel}</span>
                <span className="flex h-6 w-6 items-center justify-center rounded-full border border-[#FBBF24]/50 bg-[#061527]/80 text-[#FBBF24] transition-all duration-200 group-hover:translate-x-0.5 group-hover:border-[#FBBF24] group-hover:bg-[#FBBF24] group-hover:text-[#061527]">
                  <RightArrowIcon className="h-3 w-3" />
                </span>
              </div>
            </div>
            </Link>
          </RevealOnScroll>
        ))}
      </div>
    </section>
  );
}
