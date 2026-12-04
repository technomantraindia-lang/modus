"use client";

import { useState } from "react";

const PROJECTS = [
  {
    region: "overseas",
    location: "Togo",
    client: "West African Cement Plant",
    turbine: "9L58 MAN B&W",
    capacity: "30 MW",
    scope: "Erection & Commissioning",
    featured: false,
  },
  {
    region: "overseas",
    location: "Saudi Arabia",
    client: "MTE Power Plant",
    turbine: "14PAV280 Pielstick",
    capacity: "9 MW",
    scope: "Erection & Commissioning",
    featured: true,
  },
  {
    region: "overseas",
    location: "Iraq",
    client: "Haditha Power Plant",
    turbine: "10/23 MW 18C42B Pielstick",
    capacity: "230 MW",
    scope: "Erection & Commissioning",
    featured: false,
  },
  {
    region: "overseas",
    location: "BGL",
    client: "Quantum Power System Ltd",
    turbine: "18PC2-6V Pielstick & 14ZAV40S Sulzer",
    capacity: "220 MW",
    scope: "Overhauling",
    featured: false,
  },
  {
    region: "overseas",
    location: "Iraq",
    client: "AL Hurriya Power Plant",
    turbine: "8/8L46B Wärtsilä",
    capacity: "62 MW",
    scope: "Operation & Maintenance",
    featured: false,
  },
  {
    region: "overseas",
    location: "Iraq",
    client: "Al Furat Power Plant",
    turbine: "2/18V28/32S MAN",
    capacity: "7.5 MW",
    scope: "Commissioning",
    featured: false,
  },
  {
    region: "overseas",
    location: "Dubai",
    client: "Great Offshore Ltd",
    turbine: "12V27.5G Fuji",
    capacity: "3600 PS",
    scope: "Re-Vamping",
    featured: false,
  },
  {
    region: "domestic",
    location: "Kerala, India",
    client: "Excel Glass",
    turbine: "12V32G Fuji",
    capacity: "3.5 MW",
    scope: "O&M, Supply",
    featured: false,
  },
  {
    region: "domestic",
    location: "Goa, India",
    client: "Goa Fiber",
    turbine: "9R32 Wärtsilä",
    capacity: "3 MW",
    scope: "O&M, Supply",
    featured: false,
  },
  {
    region: "domestic",
    location: "Dolvi, India",
    client: "Ispat Metallic",
    turbine: "32V MAN",
    capacity: "11 MW",
    scope: "O&M, Supply",
    featured: false,
  },
  {
    region: "domestic",
    location: "Kochi, India",
    client: "Brahma Power Plant",
    turbine: "PC 42B 5MW Pielstick",
    capacity: "100 MW",
    scope: "Overhauling",
    featured: false,
  },
  {
    region: "domestic",
    location: "Kochi, India",
    client: "Binani Zinc Ltd",
    turbine: "16V32CLX MAN B&W",
    capacity: "5 MW",
    scope: "O&M, Supply",
    featured: false,
  },
];

const TABS = [
  { id: "overseas", label: "Overseas Projects (7)" },
  { id: "domestic", label: "Domestic Projects (5)" },
  { id: "all", label: "All Projects (12)" },
];

export default function ServicesProjectsSection() {
  const [tab, setTab] = useState<"overseas" | "domestic" | "all">("overseas");

  const visible =
    tab === "all" ? PROJECTS : PROJECTS.filter((p) => p.region === tab);

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="relative mb-12 overflow-hidden rounded-[20px] border border-[#FBBF24]/28 px-5 py-14 text-[#F4F8FB] shadow-[0_26px_70px_rgba(6,21,36,0.2)] sm:px-8 sm:py-16 lg:mb-16 lg:px-[4.8%] lg:py-20"
      style={{
        background:
          "radial-gradient(ellipse 46% 62% at 12% 12%, rgba(251, 191, 36, 0.16) 0%, rgba(13, 49, 92, 0.42) 40%, transparent 74%), linear-gradient(135deg, #0D315C 0%, #061527 58%, #07192E 100%)",
      }}
    >
      <div className="mx-auto max-w-[1440px]">
        <div className="flex flex-col justify-between gap-6 border-b border-white/[0.1] pb-8 lg:flex-row lg:items-end">
          <div>
            <span className="inline-flex items-center rounded-full border border-[#F59E0B]/60 bg-[#FBBF24] px-3.5 py-1 text-[12px] font-semibold tracking-[0.04em] text-[#061527] shadow-[0_4px_12px_rgba(251,191,36,0.25)]">
              Proven Track Record
            </span>
            <h2
              id="projects-heading"
              className="mt-4 text-[30px] font-semibold leading-[1.12] tracking-[-0.03em] text-[#F4F8FB] sm:text-[38px] lg:text-[42px]"
              style={{
                fontFamily: "var(--font-display), system-ui, sans-serif",
              }}
            >
              Overseas &amp; Domestic{" "}
              <span className="text-[#FBBF24]">Client Projects</span>
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-2 rounded-2xl border border-white/10 bg-[#050C14]/60 p-1.5 backdrop-blur-md">
            {TABS.map((t) => {
              const active = tab === t.id;
              return (
                <button
                  key={t.id}
                  type="button"
                  onClick={() =>
                    setTab(t.id as "overseas" | "domestic" | "all")
                  }
                  className={`cursor-pointer rounded-xl px-4 py-2 text-[12.5px] font-semibold transition-all ${
                    active
                      ? "bg-[#FBBF24] text-[#061527] shadow-sm"
                      : "text-white/75 hover:bg-white/10 hover:text-white"
                  }`}
                >
                  {t.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {visible.map((project) => (
            <div
              key={`${project.client}-${project.location}`}
              className="group flex flex-col justify-between rounded-[18px] border border-[#FBBF24]/20 bg-white/[0.04] p-6 text-[#F4F8FB] transition-all duration-300 hover:-translate-y-1.5 hover:border-[#FBBF24] hover:bg-gradient-to-br hover:from-[#FBBF24] hover:to-[#F59E0B] hover:text-[#061527] hover:shadow-[0_20px_50px_rgba(251,191,36,0.28)]"
            >
              <div>
                <div className="flex items-start justify-between gap-3">
                  <h3
                    className="text-[19px] font-semibold leading-snug tracking-[-0.02em] text-[#F4F8FB] transition-colors duration-300 group-hover:text-[#061527]"
                    style={{
                      fontFamily: "var(--font-display), system-ui, sans-serif",
                    }}
                  >
                    {project.client}
                  </h3>
                  <span className="shrink-0 rounded-full border border-[#FBBF24]/40 bg-[#061527]/80 px-3 py-0.5 text-[11px] font-semibold text-[#FBBF24] transition-colors duration-300 group-hover:border-[#061527] group-hover:bg-[#061527] group-hover:text-[#FBBF24]">
                    {project.location}
                  </span>
                </div>

                <div className="mt-5 grid grid-cols-3 gap-3 border-t border-white/[0.1] pt-4 transition-colors duration-300 group-hover:border-[#061527]/15">
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-[0.06em] text-[#FBBF24] transition-colors duration-300 group-hover:text-[#061527]/70">
                      Turbine
                    </p>
                    <p className="mt-1 text-[12.5px] font-medium leading-snug text-[#E2E8F0] transition-colors duration-300 group-hover:text-[#061527]">
                      {project.turbine}
                    </p>
                  </div>

                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-[0.06em] text-[#FBBF24] transition-colors duration-300 group-hover:text-[#061527]/70">
                      Capacity
                    </p>
                    <p className="mt-1 text-[13px] font-semibold text-white transition-colors duration-300 group-hover:text-[#061527]">
                      {project.capacity}
                    </p>
                  </div>

                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-[0.06em] text-[#FBBF24] transition-colors duration-300 group-hover:text-[#061527]/70">
                      Scope
                    </p>
                    <p className="mt-1 text-[12.5px] font-medium leading-snug text-[#E2E8F0] transition-colors duration-300 group-hover:text-[#061527]">
                      {project.scope}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
