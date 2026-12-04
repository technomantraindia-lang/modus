"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { CORE_DIVISIONS_COUNT, TOTAL_PARTS_COUNT } from "@/lib/catalog-summary";

const KPIS = [
  {
    code: "01",
    target: 20,
    suffix: "+",
    label: "Years of Experience",
    detail: "Gas & steam turbine MRO heritage",
  },
  {
    code: "02",
    target: 300,
    suffix: "+",
    label: "Engineering Specialists",
    detail: "Commissioning, overhaul & CNC teams",
  },
  {
    code: "03",
    target: 21,
    suffix: "+",
    label: "Service Locations",
    detail: "Field support across India & the USA",
  },
  {
    code: "04",
    target: TOTAL_PARTS_COUNT,
    suffix: "+",
    label: "Verified Spare Parts",
    detail: `${CORE_DIVISIONS_COUNT} core industrial divisions`,
    href: "/products",
  },
];

export default function KpiStrip() {
  const sectionRef = useRef(null);
  const [counts, setCounts] = useState(() => KPIS.map((k) => k.target));
  const [hasAnimated, setHasAnimated] = useState(false);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el || hasAnimated) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries[0]?.isIntersecting) return;
        observer.disconnect();
        setHasAnimated(true);

        const duration = 1250;
        const start = performance.now();

        const tick = (now) => {
          const elapsed = now - start;
          const t = Math.min(1, elapsed / duration);
          const eased = 1 - Math.pow(1 - t, 3);
          setCounts(KPIS.map((k) => Math.round(k.target * eased)));
          if (t < 1) {
            requestAnimationFrame(tick);
          }
        };

        requestAnimationFrame(tick);
      },
      { threshold: 0.2 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [hasAnimated]);

  return (
    <section
      ref={sectionRef}
      aria-label="Key Performance Indicators"
      className="relative mx-auto mt-4 w-full overflow-hidden rounded-[20px] border border-[color:var(--hm-accent-border,rgba(0,150,214,0.30))] px-[4.8%] py-7 shadow-[0_20px_54px_rgba(6,21,36,0.14)] sm:mt-5 sm:py-8 lg:mt-6 lg:py-9"
      style={{
        background:
          "radial-gradient(ellipse 36% 120% at 4% 0%, var(--hm-glow, rgba(0, 150, 214, 0.18)) 0%, transparent 72%), linear-gradient(120deg, var(--hm-dark-2, #081828) 0%, var(--hm-dark-1, #050C14) 65%)",
        boxShadow:
          "inset 0 1px 0 rgba(168, 226, 255, 0.16), 0 20px 54px rgba(6, 21, 36, 0.14)",
      }}
    >
      <div className="grid grid-cols-1 gap-y-6 sm:grid-cols-2 sm:gap-x-8 sm:gap-y-7 lg:grid-cols-4 lg:gap-x-0 lg:divide-x lg:divide-white/[0.08]">
        {KPIS.map((item, idx) => {
          const formattedValue = counts[idx].toLocaleString();
          const inner = (
            <div className="relative flex flex-col items-center text-center">
              {item.href && (
                <span className="absolute right-0 top-0 text-[12px] font-medium text-[color:var(--hm-accent,#FBBF24)] opacity-90 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100">
                  ↗
                </span>
              )}

              <p
                className="text-[36px] font-semibold leading-none tracking-[-0.03em] text-[#F4F8FB] tabular-nums sm:text-[40px] lg:text-[44px]"
                style={{
                  fontFamily: "var(--font-display), system-ui, sans-serif",
                }}
              >
                {formattedValue}
                <span className="text-[color:var(--hm-accent,#FBBF24)]">
                  {item.suffix}
                </span>
              </p>

              <p className="mt-2.5 text-[14px] font-medium text-[#F0EAE2] transition-colors duration-200 group-hover:text-white">
                {item.label}
              </p>
              <p className="mt-1 text-[13px] leading-[1.45] text-[#A8A097]">
                {item.detail}
              </p>
            </div>
          );

          const sharedClass =
            "group border-t border-white/[0.08] pt-5 first:border-t-0 first:pt-0 sm:border-t-0 sm:pt-0 lg:px-6";

          return item.href ? (
            <Link key={item.code} href={item.href} className={`block ${sharedClass}`}>
              {inner}
            </Link>
          ) : (
            <div key={item.code} className={sharedClass}>
              {inner}
            </div>
          );
        })}
      </div>
    </section>
  );
}
