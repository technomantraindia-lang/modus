"use client";

import { useState } from "react";
import Image from "next/image";

interface ProjectItem {
  region: "overseas" | "domestic";
  location: string;
  client: string;
  turbine: string;
  capacity: string;
  scope: string;
  image: string;
}

const PROJECTS: ProjectItem[] = [
  {
    region: "overseas",
    location: "Togo",
    client: "West African Cement Plant",
    turbine: "9L58 MAN B&W",
    capacity: "30 MW",
    scope: "Erection & Commissioning",
    image: "/images/service-erection.jpg",
  },
  {
    region: "overseas",
    location: "Saudi Arabia",
    client: "MTE Power Plant",
    turbine: "14PAV280 Pielstick",
    capacity: "9 MW",
    scope: "Erection & Commissioning",
    image: "/images/industries/sector-02-power-gen.jpg",
  },
  {
    region: "overseas",
    location: "Iraq",
    client: "Haditha Power Plant",
    turbine: "10/23 MW 18C42B Pielstick",
    capacity: "230 MW",
    scope: "Erection & Commissioning",
    image: "/images/service-commissioning.jpg",
  },
  {
    region: "overseas",
    location: "BGL",
    client: "Quantum Power System Ltd",
    turbine: "18PC2-6V Pielstick & 14ZAV40S Sulzer",
    capacity: "220 MW",
    scope: "Overhauling",
    image: "/images/service-overhaul.jpg",
  },
  {
    region: "overseas",
    location: "Iraq",
    client: "AL Hurriya Power Plant",
    turbine: "8/8L46B Wärtsilä",
    capacity: "62 MW",
    scope: "Operation & Maintenance",
    image: "/images/industries/sector-02-power-gen.jpg",
  },
  {
    region: "overseas",
    location: "Iraq",
    client: "Al Furat Power Plant",
    turbine: "2/18V28/32S MAN",
    capacity: "7.5 MW",
    scope: "Commissioning",
    image: "/images/service-commissioning.jpg",
  },
  {
    region: "overseas",
    location: "Dubai",
    client: "Great Offshore Ltd",
    turbine: "12V27.5G Fuji",
    capacity: "3600 PS",
    scope: "Re-Vamping",
    image: "/images/industries/sector-04-marine.jpg",
  },
  {
    region: "domestic",
    location: "Kerala, India",
    client: "Excel Glass",
    turbine: "12V32G Fuji",
    capacity: "3.5 MW",
    scope: "O&M, Supply",
    image: "/images/service-erection.jpg",
  },
  {
    region: "domestic",
    location: "Goa, India",
    client: "Goa Fiber",
    turbine: "9R32 Wärtsilä",
    capacity: "3 MW",
    scope: "O&M, Supply",
    image: "/images/service-boiler.jpg",
  },
  {
    region: "domestic",
    location: "Dolvi, India",
    client: "Ispat Metallic",
    turbine: "32V MAN",
    capacity: "11 MW",
    scope: "O&M, Supply",
    image: "/images/industries/sector-01-oil-gas.jpg",
  },
  {
    region: "domestic",
    location: "Kochi, India",
    client: "Brahma Power Plant",
    turbine: "PC 42B 5MW Pielstick",
    capacity: "100 MW",
    scope: "Overhauling",
    image: "/images/service-overhaul.jpg",
  },
  {
    region: "domestic",
    location: "Kochi, India",
    client: "Binani Zinc Ltd",
    turbine: "16V32CLX MAN B&W",
    capacity: "5 MW",
    scope: "O&M, Supply",
    image: "/images/service-commissioning.jpg",
  },
];

const FILTERS: { id: "overseas" | "domestic" | "all"; label: string }[] = [
  { id: "overseas", label: "Overseas (7)" },
  { id: "domestic", label: "Domestic (5)" },
  { id: "all", label: "All Plants (12)" },
];

export default function ContactProjectsSection() {
  const [filter, setFilter] = useState<"overseas" | "domestic" | "all">(
    "overseas"
  );
  const [activeClient, setActiveClient] = useState<string>(PROJECTS[2].client);

  const visibleProjects =
    filter === "all"
      ? PROJECTS
      : PROJECTS.filter((project) => project.region === filter);

  const featured =
    visibleProjects.find((project) => project.client === activeClient) ??
    visibleProjects[0];

  return (
    <section
      id="client-track-record"
      aria-labelledby="contact-projects-heading"
      className="relative overflow-hidden rounded-[24px] border border-[#FBBF24]/28 px-5 py-12 text-[#F4F8FB] shadow-[0_28px_80px_rgba(6,21,36,0.24)] sm:px-8 sm:py-16 lg:px-[4.8%]"
      style={{
        background:
          "radial-gradient(ellipse 52% 58% at 92% 10%, rgba(251, 191, 36, 0.18) 0%, rgba(13, 49, 92, 0.38) 42%, transparent 72%), radial-gradient(ellipse 46% 52% at 8% 92%, rgba(0, 150, 214, 0.16) 0%, transparent 65%), linear-gradient(135deg, #091E3A 0%, #061527 56%, #040E1A 100%)",
      }}
    >
      <div className="mx-auto max-w-[1440px]">
        {/* Top Header + Region Filter */}
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <div className="flex items-center gap-3">
              <span className="inline-flex items-center rounded-full border border-[#F59E0B]/50 bg-[#FBBF24] px-3.5 py-1 text-[11.5px] font-bold text-[#061527]">
                Global Execution Proof
              </span>
              <span className="text-[12px] font-medium uppercase tracking-[0.14em] text-[#FBBF24]/90">
                680+ MW Delivered
              </span>
            </div>

            <h2
              id="contact-projects-heading"
              className="mt-3.5 text-[30px] font-semibold leading-[1.12] tracking-[-0.03em] text-white sm:text-[38px] lg:text-[42px]"
              style={{
                fontFamily: "var(--font-display), system-ui, sans-serif",
              }}
            >
              Global Power &amp;{" "}
              <span className="text-[#FBBF24]">Client Track Record</span>
            </h2>
          </div>

          <div
            className="inline-flex flex-wrap gap-1.5 rounded-full border border-white/15 bg-white/[0.05] p-1.5 backdrop-blur-sm"
            role="tablist"
            aria-label="Filter client projects by region"
          >
            {FILTERS.map((item) => {
              const isActive = filter === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => {
                    setFilter(item.id);
                    const nextList =
                      item.id === "all"
                        ? PROJECTS
                        : PROJECTS.filter((p) => p.region === item.id);
                    if (nextList[0]) {
                      setActiveClient(nextList[0].client);
                    }
                  }}
                  className={`rounded-full px-4 py-2 text-[12.5px] font-semibold transition-all ${
                    isActive
                      ? "bg-[#FBBF24] text-[#061527] shadow-[0_6px_18px_rgba(251,191,36,0.35)]"
                      : "text-[#CBD5E1] hover:text-white"
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Featured Visual Spotlight Banner */}
        {featured && (
          <div className="mt-8 grid grid-cols-1 overflow-hidden rounded-[22px] border border-[#FBBF24]/35 bg-[#0A2242]/75 shadow-[0_24px_60px_rgba(0,0,0,0.4)] backdrop-blur-md lg:grid-cols-12">
            <div className="relative min-h-[230px] overflow-hidden lg:col-span-5 lg:min-h-[290px]">
              <Image
                src={featured.image}
                alt={`${featured.client} — ${featured.turbine}`}
                fill
                sizes="(max-width: 1024px) 100vw, 40vw"
                className="object-cover object-center transition-all duration-500"
              />
              <div
                className="absolute inset-0 bg-gradient-to-r from-[#061527]/30 via-transparent to-[#0A2242]/90"
                aria-hidden="true"
              />
              <div className="absolute left-4 top-4 flex items-center gap-2">
                <span className="rounded-full bg-[#FBBF24] px-3 py-1 text-[11px] font-bold uppercase tracking-[0.06em] text-[#061527]">
                  {featured.location}
                </span>
                <span className="rounded-full border border-white/25 bg-[#061527]/75 px-3 py-1 text-[11px] font-medium uppercase text-white backdrop-blur-sm">
                  {featured.region}
                </span>
              </div>
            </div>

            <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-7">
              <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
                <div>
                  <span className="text-[11px] font-semibold uppercase tracking-[0.15em] text-[#FBBF24]">
                    Featured Plant Execution
                  </span>
                  <h3
                    className="mt-1.5 text-[24px] font-semibold leading-tight text-white sm:text-[30px]"
                    style={{
                      fontFamily: "var(--font-display), system-ui, sans-serif",
                    }}
                  >
                    {featured.client}
                  </h3>
                </div>

                <div className="shrink-0 rounded-[14px] border border-[#FBBF24]/40 bg-[#FBBF24]/12 px-4 py-2 text-left sm:text-right">
                  <span className="block text-[10px] font-semibold uppercase tracking-[0.12em] text-[#FCD34D]">
                    Capacity
                  </span>
                  <span
                    className="text-[22px] font-bold leading-tight text-[#FBBF24] sm:text-[26px]"
                    style={{
                      fontFamily: "var(--font-display), system-ui, sans-serif",
                    }}
                  >
                    {featured.capacity}
                  </span>
                </div>
              </div>

              <div className="mt-6 grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                <div className="rounded-[14px] border border-white/10 bg-white/[0.04] p-4">
                  <span className="text-[10.5px] font-semibold uppercase tracking-[0.12em] text-[#94A3B8]">
                    Turbine / Equipment
                  </span>
                  <p className="mt-1 text-[15px] font-semibold text-white">
                    {featured.turbine}
                  </p>
                </div>

                <div className="rounded-[14px] border border-white/10 bg-white/[0.04] p-4">
                  <span className="text-[10.5px] font-semibold uppercase tracking-[0.12em] text-[#94A3B8]">
                    Executed Scope
                  </span>
                  <p className="mt-1 text-[15px] font-semibold text-[#FBBF24]">
                    {featured.scope}
                  </p>
                </div>
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-5">
                <p className="text-[12.5px] text-[#94A3B8]">
                  Click or hover any plant below to preview its execution specs
                </p>
                <a
                  href="#contact-form"
                  className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#FCD34D] via-[#FBBF24] to-[#F59E0B] px-5 py-2.5 text-[13px] font-semibold text-[#061527] shadow-[0_10px_24px_rgba(251,191,36,0.32)] transition hover:brightness-105"
                >
                  Inquire Similar Project
                  <span aria-hidden="true">→</span>
                </a>
              </div>
            </div>
          </div>
        )}

        {/* Interactive Visual Selector Bento Cards */}
        <div className="mt-6 grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-4">
          {visibleProjects.map((project) => {
            const isSelected = featured?.client === project.client;
            return (
              <button
                key={project.client}
                type="button"
                onMouseEnter={() => setActiveClient(project.client)}
                onClick={() => setActiveClient(project.client)}
                className={`group relative flex flex-col justify-between overflow-hidden rounded-[16px] border p-4 text-left transition-all duration-300 ${
                  isSelected
                    ? "-translate-y-1 border-[#FBBF24] bg-gradient-to-br from-[#FBBF24] to-[#F59E0B] text-[#061527] shadow-[0_18px_40px_rgba(251,191,36,0.28)]"
                    : "border-white/12 bg-white/[0.04] text-[#F4F8FB] hover:-translate-y-1 hover:border-[#FBBF24]/60 hover:bg-white/[0.08]"
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`text-[18px] font-bold tracking-tight ${
                        isSelected ? "text-[#061527]" : "text-[#FBBF24]"
                      }`}
                      style={{
                        fontFamily:
                          "var(--font-display), system-ui, sans-serif",
                      }}
                    >
                      {project.capacity}
                    </span>
                    <span
                      className={`rounded-full px-2.5 py-0.5 text-[10.5px] font-semibold ${
                        isSelected
                          ? "bg-[#061527] text-[#FBBF24]"
                          : "border border-white/15 bg-white/[0.06] text-[#CBD5E1]"
                      }`}
                    >
                      {project.location}
                    </span>
                  </div>

                  <h4
                    className={`mt-2.5 text-[15px] font-semibold leading-snug ${
                      isSelected ? "text-[#061527]" : "text-white"
                    }`}
                  >
                    {project.client}
                  </h4>
                  <p
                    className={`mt-1 text-[12px] ${
                      isSelected ? "text-[#061527]/80" : "text-[#94A3B8]"
                    }`}
                  >
                    {project.turbine}
                  </p>
                </div>

                <div
                  className={`mt-3 border-t pt-2.5 text-[11.5px] font-semibold ${
                    isSelected
                      ? "border-[#061527]/15 text-[#061527]"
                      : "border-white/10 text-[#FCD34D]"
                  }`}
                >
                  {project.scope}
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
