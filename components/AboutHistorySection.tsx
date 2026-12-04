"use client";

import { useEffect, useRef, useState } from "react";

const HISTORY_MILESTONES = [
  {
    year: "2008",
    era: "Chapter 01 · Foundation",
    title: "Lathe & VMC Foundation",
    description:
      "Started operations with conventional lathe and Vertical Machining Center (VMC) setups, establishing tight-tolerance machining roots.",
  },
  {
    year: "2010",
    era: "Chapter 02 · Turning Scale",
    title: "LMW Lathe Expansion",
    description:
      "Added high-precision LMW CNC turning centers to scale repeatable shaft, sleeve, and cylindrical turbine component production.",
  },
  {
    year: "2013",
    era: "Chapter 03 · 3-Axis Precision",
    title: "3-Axis CNC Machining",
    description:
      "Commissioned dedicated 3-Axis CNC machining cells for complex valve bodies, pump housings, and rotating machinery assemblies.",
  },
  {
    year: "2015",
    era: "Chapter 04 · USA Expansion",
    title: "4-Axis CNC & USA Expansion",
    description:
      "Upgraded to 4-Axis CNC multi-face machining while expanding engineering and spare-parts representation into the United States.",
  },
  {
    year: "2017",
    era: "Chapter 05 · Metrology & 5-Axis",
    title: "CMM Facility & 5-Axis CNC",
    description:
      "Established our Coordinate Measuring Machine (CMM) metrology lab alongside 5-Axis CNC machining for critical aerospace-grade tolerances.",
  },
  {
    year: "2018+",
    era: "Chapter 06 · Global MRO",
    title: "Precision Job Work & Global MRO",
    description:
      "Scaled into full-spectrum precision job work, turnkey boiler & turbine MRO, and 66,970+ verified spare parts across 21+ service locations.",
  },
];

export default function AboutHistorySection() {
  const timelineRef = useRef<HTMLDivElement>(null);
  const [scrollProgress, setScrollProgress] = useState(0.08);

  useEffect(() => {
    let rafId = 0;

    const updateProgress = () => {
      rafId = 0;
      const el = timelineRef.current;
      if (!el) return;

      const rect = el.getBoundingClientRect();
      const viewportTrigger = window.innerHeight * 0.62;
      const totalDistance = Math.max(1, rect.height);
      const traveled = viewportTrigger - rect.top;
      const next = Math.min(1, Math.max(0.04, traveled / totalDistance));
      setScrollProgress(next);
    };

    const onScroll = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(updateProgress);
      }
    };

    updateProgress();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <section
      id="history"
      aria-labelledby="history-heading"
      className="relative overflow-hidden rounded-[20px] border border-[#FBBF24]/28 px-5 py-14 text-[#F4F8FB] shadow-[0_24px_65px_rgba(6,21,36,0.2)] sm:px-8 sm:py-16 lg:px-[4.8%] lg:py-20"
      style={{
        background:
          "radial-gradient(ellipse 46% 62% at 88% 18%, rgba(251, 191, 36, 0.18) 0%, rgba(13, 49, 92, 0.42) 40%, transparent 74%), linear-gradient(135deg, #0D315C 0%, #061527 58%, #07192E 100%)",
      }}
    >
      <div className="mx-auto max-w-[1440px]">
        <div className="grid grid-cols-1 gap-6 border-b border-white/[0.1] pb-8 lg:grid-cols-12 lg:items-center lg:gap-10">
          <div className="lg:col-span-5">
            <span className="inline-flex items-center rounded-full border border-[#F59E0B]/60 bg-[#FBBF24] px-3.5 py-1 text-[12px] font-semibold tracking-[0.04em] text-[#061527] shadow-[0_4px_12px_rgba(251,191,36,0.25)]">
              2008 → Present
            </span>
            <h2
              id="history-heading"
              className="mt-4 text-[30px] font-semibold leading-[1.12] tracking-[-0.03em] text-[#F4F8FB] sm:text-[38px] lg:text-[42px]"
              style={{
                fontFamily: "var(--font-display), system-ui, sans-serif",
              }}
            >
              Our Engineering{" "}
              <span className="text-[#FBBF24]">Journey</span>
            </h2>
          </div>

          <p className="text-[17px] leading-[1.65] text-[#CBD5E1] sm:text-[18.5px] lg:col-span-7">
            Nearly two decades of continuous investment in multi-axis CNC
            machining, CMM metrology, and global turbomachinery support.
          </p>
        </div>

        {/* Chronological Timeline Journey */}
        <div ref={timelineRef} className="relative mt-12">
          {/* Base Track Spine */}
          <div
            className="absolute bottom-4 left-[19px] top-4 w-[3px] rounded-full bg-white/12 lg:left-1/2 lg:-translate-x-1/2"
            aria-hidden="true"
          >
            {/* Scroll-Driven Glowing Gold Line */}
            <div
              className="relative w-full rounded-full bg-gradient-to-b from-[#FEF08A] via-[#FBBF24] to-[#F59E0B] transition-[height] duration-150 ease-out"
              style={{
                height: `${Math.round(scrollProgress * 1000) / 10}%`,
                boxShadow:
                  "0 0 14px rgba(251, 191, 36, 0.9), 0 0 32px rgba(251, 191, 36, 0.45)",
              }}
            >
              {/* Glowing Orb Tip */}
              <span
                className="absolute -bottom-1.5 left-1/2 h-3.5 w-3.5 -translate-x-1/2 rounded-full bg-[#FEF08A]"
                style={{
                  boxShadow:
                    "0 0 12px 3px rgba(254, 240, 138, 0.95), 0 0 28px 6px rgba(251, 191, 36, 0.75)",
                }}
              />
            </div>
          </div>

          <div className="space-y-8 lg:space-y-12">
            {HISTORY_MILESTONES.map((item, idx) => {
              const isLeftCard = idx % 2 === 0;
              const milestoneThreshold =
                idx / Math.max(1, HISTORY_MILESTONES.length - 1);
              const isReached = scrollProgress >= milestoneThreshold * 0.92;

              return (
                <div
                  key={item.year}
                  className="group relative grid grid-cols-1 items-center pl-14 lg:grid-cols-9 lg:gap-0 lg:pl-0"
                >
                  {/* Mobile Node on Left Spine */}
                  <div
                    className={`absolute left-0 top-6 flex h-10 w-10 items-center justify-center rounded-full border-2 text-[11px] font-bold transition-all duration-300 lg:hidden ${
                      isReached
                        ? "border-[#FEF08A] bg-[#FBBF24] text-[#061527] shadow-[0_0_24px_rgba(251,191,36,0.75)]"
                        : "border-[#FBBF24]/50 bg-[#061527] text-[#FBBF24]"
                    }`}
                    aria-hidden="true"
                  >
                    {item.year.replace("+", "")}
                  </div>

                  {/* Left Slot (Card on even, Year Display on odd) */}
                  <div
                    className={`${
                      isLeftCard
                        ? "lg:col-span-4 lg:pr-8"
                        : "hidden lg:col-span-4 lg:flex lg:flex-col lg:items-end lg:pr-10 lg:text-right"
                    }`}
                  >
                    {isLeftCard ? (
                      <div
                        className={`relative rounded-[18px] border p-6 backdrop-blur-sm transition-all duration-300 group-hover:-translate-y-1 ${
                          isReached
                            ? "border-[#FBBF24]/75 bg-[#0D2C54]/90 shadow-[0_18px_48px_rgba(251,191,36,0.14)]"
                            : "border-[#FBBF24]/20 bg-[#0A2242]/65 shadow-[0_16px_40px_rgba(0,0,0,0.28)]"
                        }`}
                      >
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <span className="rounded-full bg-[#FBBF24]/15 px-3 py-0.5 text-[11px] font-semibold uppercase tracking-[0.12em] text-[#FBBF24]">
                            {item.era}
                          </span>
                          <span
                            className="text-[22px] font-bold text-[#FBBF24] lg:hidden"
                            style={{
                              fontFamily:
                                "var(--font-display), system-ui, sans-serif",
                            }}
                          >
                            {item.year}
                          </span>
                        </div>
                        <h3
                          className="mt-3 text-[19px] font-semibold tracking-[-0.02em] text-white sm:text-[21px]"
                          style={{
                            fontFamily:
                              "var(--font-display), system-ui, sans-serif",
                          }}
                        >
                          {item.title}
                        </h3>
                        <p className="mt-2 text-[14px] leading-[1.65] text-[#CBD5E1]">
                          {item.description}
                        </p>
                      </div>
                    ) : (
                      <div>
                        <span
                          className={`block text-[44px] font-bold leading-none tracking-[-0.04em] transition-colors duration-300 ${
                            isReached ? "text-[#FBBF24]" : "text-[#FBBF24]/45"
                          }`}
                          style={{
                            fontFamily:
                              "var(--font-display), system-ui, sans-serif",
                          }}
                        >
                          {item.year}
                        </span>
                        <span className="mt-1.5 block text-[12px] font-semibold uppercase tracking-[0.16em] text-[#94A3B8]">
                          {item.era}
                        </span>
                      </div>
                    )}
                  </div>

                  {/* Center Spine Node (Desktop) */}
                  <div className="hidden lg:col-span-1 lg:flex lg:items-center lg:justify-center">
                    <div
                      className={`relative z-10 flex h-14 w-14 items-center justify-center rounded-full border-2 text-[13px] font-bold transition-all duration-300 group-hover:scale-110 ${
                        isReached
                          ? "scale-105 border-[#FEF08A] bg-[#FBBF24] text-[#061527] shadow-[0_0_28px_rgba(251,191,36,0.8)]"
                          : "border-[#FBBF24]/45 bg-[#061527] text-[#FBBF24] shadow-[0_0_14px_rgba(251,191,36,0.2)]"
                      }`}
                    >
                      {item.year}
                    </div>
                  </div>

                  {/* Right Slot (Year Display on even, Card on odd) */}
                  <div
                    className={`${
                      !isLeftCard
                        ? "lg:col-span-4 lg:pl-8"
                        : "hidden lg:col-span-4 lg:flex lg:flex-col lg:items-start lg:pl-10 lg:text-left"
                    }`}
                  >
                    {!isLeftCard ? (
                      <div
                        className={`relative rounded-[18px] border p-6 backdrop-blur-sm transition-all duration-300 group-hover:-translate-y-1 ${
                          isReached
                            ? "border-[#FBBF24]/75 bg-[#0D2C54]/90 shadow-[0_18px_48px_rgba(251,191,36,0.14)]"
                            : "border-[#FBBF24]/20 bg-[#0A2242]/65 shadow-[0_16px_40px_rgba(0,0,0,0.28)]"
                        }`}
                      >
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <span className="rounded-full bg-[#FBBF24]/15 px-3 py-0.5 text-[11px] font-semibold uppercase tracking-[0.12em] text-[#FBBF24]">
                            {item.era}
                          </span>
                          <span
                            className="text-[22px] font-bold text-[#FBBF24] lg:hidden"
                            style={{
                              fontFamily:
                                "var(--font-display), system-ui, sans-serif",
                            }}
                          >
                            {item.year}
                          </span>
                        </div>
                        <h3
                          className="mt-3 text-[19px] font-semibold tracking-[-0.02em] text-white sm:text-[21px]"
                          style={{
                            fontFamily:
                              "var(--font-display), system-ui, sans-serif",
                          }}
                        >
                          {item.title}
                        </h3>
                        <p className="mt-2 text-[14px] leading-[1.65] text-[#CBD5E1]">
                          {item.description}
                        </p>
                      </div>
                    ) : (
                      <div>
                        <span
                          className={`block text-[44px] font-bold leading-none tracking-[-0.04em] transition-colors duration-300 ${
                            isReached ? "text-[#FBBF24]" : "text-[#FBBF24]/45"
                          }`}
                          style={{
                            fontFamily:
                              "var(--font-display), system-ui, sans-serif",
                          }}
                        >
                          {item.year}
                        </span>
                        <span className="mt-1.5 block text-[12px] font-semibold uppercase tracking-[0.16em] text-[#94A3B8]">
                          {item.era}
                        </span>
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
