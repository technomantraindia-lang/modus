"use client";

import Image from "next/image";
import Link from "next/link";
import { Lora } from "next/font/google";
import { useCallback, useEffect, useRef, useState } from "react";
import { PRODUCT_CATEGORIES } from "@/lib/catalog";

const editorialSerif = Lora({
  subsets: ["latin"],
  weight: ["400", "500"],
  style: ["normal", "italic"],
  variable: "--font-products-serif",
  display: "swap",
});

const CATEGORY_IMAGES = {
  "automation-control": "/images/categories/cat-01-automation.jpg",
  "electrical-drives": "/images/categories/cat-02-electrical.jpg",
  "instrumentation-sensors": "/images/categories/cat-03-instrumentation.jpg",
  "turbine-power-gen": "/images/categories/cat-04-turbines.jpg",
  "valves-actuators": "/images/categories/cat-05-valves.jpg",
  "compressors-pumps": "/images/categories/cat-06-compressors.jpg",
  "mechanical-transmission": "/images/categories/cat-07-mechanical.jpg",
  "seals-filters": "/images/categories/cat-08-seals.jpg",
  "piping-fittings": "/images/categories/cat-09-piping.jpg",
  "hvac-cooling": "/images/categories/cat-10-hvac.jpg",
  "marine-heavy": "/images/categories/cat-11-marine.jpg",
  "renewables-energy": "/images/categories/cat-12-renewables.jpg",
};

const TOTAL_CATEGORIES = PRODUCT_CATEGORIES.length;

function DiagonalArrowIcon({ className = "h-3.5 w-3.5" }) {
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
      <path d="M4.5 11.5 11.5 4.5" />
      <path d="M6 4.5h5.5V10" />
    </svg>
  );
}

function RightArrowIcon({ className = "h-3.5 w-3.5" }) {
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

function LeftChevronIcon({ className = "h-4 w-4" }) {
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
      <path d="M10 3.5 5.5 8 10 12.5" />
    </svg>
  );
}

function RightChevronIcon({ className = "h-4 w-4" }) {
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
      <path d="M6 3.5 10.5 8 6 12.5" />
    </svg>
  );
}

function CategoryIcon({ id }) {
  const iconClass = "h-[19px] w-[19px]";
  switch (id) {
    case "automation-control":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.45" strokeLinecap="round" strokeLinejoin="round" className={iconClass} aria-hidden="true">
          <rect x="6" y="6" width="12" height="12" rx="2" />
          <path d="M9 6V3M15 6V3M9 21v-3M15 21v-3M6 9H3M6 15H3M21 9h-3M21 15h-3" />
          <circle cx="12" cy="12" r="2" />
        </svg>
      );
    case "electrical-drives":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.45" strokeLinecap="round" strokeLinejoin="round" className={iconClass} aria-hidden="true">
          <circle cx="12" cy="12" r="9" />
          <path d="M13 6.5 8.5 13h3.8L11 17.5 15.5 11h-3.8L13 6.5Z" />
        </svg>
      );
    case "instrumentation-sensors":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.45" strokeLinecap="round" strokeLinejoin="round" className={iconClass} aria-hidden="true">
          <circle cx="12" cy="12" r="8.5" />
          <path d="M12 12 15.5 8.5" />
          <circle cx="12" cy="12" r="1.4" />
          <path d="M7.5 16.5a6.5 6.5 0 0 1 9 0" />
        </svg>
      );
    case "turbine-power-gen":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.45" strokeLinecap="round" strokeLinejoin="round" className={iconClass} aria-hidden="true">
          <circle cx="12" cy="12" r="9" />
          <circle cx="12" cy="12" r="2.2" />
          <path d="M12 3v6.8M12 14.2V21M3 12h6.8M14.2 12H21M5.6 5.6l4.8 4.8M13.6 13.6l4.8 4.8" />
        </svg>
      );
    case "valves-actuators":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.45" strokeLinecap="round" strokeLinejoin="round" className={iconClass} aria-hidden="true">
          <path d="M4 9v6l8-3-8-3Z" />
          <path d="M20 9v6l-8-3 8-3Z" />
          <path d="M12 12V6M8 6h8" />
        </svg>
      );
    case "compressors-pumps":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.45" strokeLinecap="round" strokeLinejoin="round" className={iconClass} aria-hidden="true">
          <circle cx="11.5" cy="12.5" r="7.5" />
          <path d="M11.5 5H20v4h-3.2" />
          <circle cx="11.5" cy="12.5" r="2.2" />
        </svg>
      );
    case "mechanical-transmission":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.45" strokeLinecap="round" strokeLinejoin="round" className={iconClass} aria-hidden="true">
          <circle cx="12" cy="12" r="3" />
          <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09a1.65 1.65 0 0 0-1-1.51 1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09a1.65 1.65 0 0 0 1.51-1 1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33h.08A1.65 1.65 0 0 0 9.91 3V2.9a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82v.08a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1Z" />
        </svg>
      );
    case "seals-filters":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.45" strokeLinecap="round" strokeLinejoin="round" className={iconClass} aria-hidden="true">
          <circle cx="12" cy="12" r="8" />
          <circle cx="12" cy="12" r="4.2" />
          <path d="M12 4v3.8M12 16.2V20M4 12h3.8M16.2 12H20" />
        </svg>
      );
    case "piping-fittings":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.45" strokeLinecap="round" strokeLinejoin="round" className={iconClass} aria-hidden="true">
          <path d="M12 3.5 19.5 7.8v8.4L12 20.5 4.5 16.2V7.8L12 3.5Z" />
          <circle cx="12" cy="12" r="3" />
        </svg>
      );
    case "hvac-cooling":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.45" strokeLinecap="round" strokeLinejoin="round" className={iconClass} aria-hidden="true">
          <path d="M4 8h16M4 12h16M4 16h16" />
          <path d="M8 5v14M16 5v14" />
        </svg>
      );
    case "marine-heavy":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.45" strokeLinecap="round" strokeLinejoin="round" className={iconClass} aria-hidden="true">
          <circle cx="12" cy="6" r="2" />
          <path d="M12 8v12M5 13c0 4 3.1 7 7 7s7-3 7-7M8 10h8" />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.45" strokeLinecap="round" strokeLinejoin="round" className={iconClass} aria-hidden="true">
          <circle cx="12" cy="12" r="4" />
          <path d="M12 2v3M12 19v3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M2 12h3M19 12h3M4.9 19.1 7 17M17 7l2.1-2.1" />
        </svg>
      );
  }
}

export default function ProductsSection() {
  const trackRef = useRef(null);
  const panelRef = useRef(null);
  const dragStateRef = useRef({
    active: false,
    startX: 0,
    startScrollLeft: 0,
    moved: false,
  });

  const [showAll, setShowAll] = useState(false);
  const [visibleRange, setVisibleRange] = useState({ start: 0, end: 4 });
  const [scrollProgress, setScrollProgress] = useState(0);
  const [isAutoPlay, setIsAutoPlay] = useState(() =>
    typeof window !== "undefined"
      ? !window.matchMedia("(prefers-reduced-motion: reduce)").matches
      : true
  );
  const [isPausedByHover, setIsPausedByHover] = useState(false);
  const [isInView, setIsInView] = useState(true);
  const [isDragging, setIsDragging] = useState(false);

  const getStepMetrics = useCallback(() => {
    const el = trackRef.current;
    if (!el || !el.firstElementChild) {
      return { step: 280, maxScroll: 0 };
    }
    const cardWidth = el.firstElementChild.getBoundingClientRect().width;
    const gap = 16; // gap-4
    return {
      step: cardWidth + gap,
      maxScroll: Math.max(0, el.scrollWidth - el.clientWidth),
    };
  }, []);

  const syncScrollMetrics = useCallback(() => {
    const el = trackRef.current;
    if (!el) return;
    const { step, maxScroll } = getStepMetrics();
    const startIdx =
      step > 0
        ? Math.min(
            TOTAL_CATEGORIES - 1,
            Math.max(0, Math.round(el.scrollLeft / step))
          )
        : 0;
    const visibleCount =
      step > 0
        ? Math.max(1, Math.round((el.clientWidth + 16) / step))
        : 1;
    const endIdx = Math.min(TOTAL_CATEGORIES - 1, startIdx + visibleCount - 1);
    setVisibleRange({ start: startIdx, end: endIdx });
    setScrollProgress(maxScroll > 0 ? Math.min(1, el.scrollLeft / maxScroll) : 0);
  }, [getStepMetrics]);

  const scrollToCardIndex = useCallback(
    (index) => {
      const el = trackRef.current;
      if (!el) return;
      const { step, maxScroll } = getStepMetrics();
      const clamped = Math.max(0, Math.min(TOTAL_CATEGORIES - 1, index));
      const targetLeft = Math.min(maxScroll, clamped * step);
      el.scrollTo({ left: targetLeft, behavior: "smooth" });
    },
    [getStepMetrics]
  );

  const handleSlide = useCallback(
    (direction) => {
      const el = trackRef.current;
      if (!el) return;
      const { step, maxScroll } = getStepMetrics();
      if (maxScroll <= 4) return;

      if (direction > 0) {
        if (el.scrollLeft >= maxScroll - 8) {
          el.scrollTo({ left: 0, behavior: "smooth" });
        } else {
          el.scrollBy({ left: step, behavior: "smooth" });
        }
      } else {
        if (el.scrollLeft <= 8) {
          el.scrollTo({ left: maxScroll, behavior: "smooth" });
        } else {
          el.scrollBy({ left: -step, behavior: "smooth" });
        }
      }
    },
    [getStepMetrics]
  );

  // Pause auto-glide when section scrolls off-screen
  useEffect(() => {
    const node = panelRef.current;
    if (!node) return;
    const observer = new IntersectionObserver(
      ([entry]) => setIsInView(entry?.isIntersecting ?? true),
      { threshold: 0.15 }
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  // Sync slider progress metrics on resize
  useEffect(() => {
    const el = trackRef.current;
    if (!el || showAll) return;
    const resizeObserver = new ResizeObserver(() => syncScrollMetrics());
    resizeObserver.observe(el);
    return () => resizeObserver.disconnect();
  }, [showAll, syncScrollMetrics]);

  // Gentle auto-glide across divisions unless paused or user interacting
  useEffect(() => {
    if (showAll || !isAutoPlay || isPausedByHover || isDragging || !isInView) {
      return;
    }
    const timer = window.setInterval(() => {
      handleSlide(1);
    }, 4200);
    return () => window.clearInterval(timer);
  }, [showAll, isAutoPlay, isPausedByHover, isDragging, isInView, handleSlide]);

  // Smooth desktop mouse drag-to-scroll without triggering accidental link click
  const handleMouseDown = (e) => {
    if (showAll || e.button !== 0) return;
    const el = trackRef.current;
    if (!el) return;
    dragStateRef.current = {
      active: true,
      startX: e.clientX,
      startScrollLeft: el.scrollLeft,
      moved: false,
    };
    setIsDragging(true);
  };

  const handleMouseMove = (e) => {
    const st = dragStateRef.current;
    if (!st.active) return;
    const el = trackRef.current;
    if (!el) return;
    const deltaX = e.clientX - st.startX;
    if (Math.abs(deltaX) > 6) {
      st.moved = true;
    }
    el.scrollLeft = st.startScrollLeft - deltaX * 1.15;
  };

  const endMouseDrag = useCallback(() => {
    if (!dragStateRef.current.active) return;
    dragStateRef.current.active = false;
    setIsDragging(false);
    window.setTimeout(() => {
      dragStateRef.current.moved = false;
    }, 60);
  }, []);

  useEffect(() => {
    if (!isDragging) return;
    window.addEventListener("mouseup", endMouseDrag);
    return () => window.removeEventListener("mouseup", endMouseDrag);
  }, [isDragging, endMouseDrag]);

  const handleCardClick = (e) => {
    if (dragStateRef.current.moved) {
      e.preventDefault();
    }
  };

  const startNum = String(visibleRange.start + 1).padStart(2, "0");
  const endNum = String(visibleRange.end + 1).padStart(2, "0");
  const rangeText = startNum === endNum ? startNum : `${startNum}–${endNum}`;

  return (
    <section
      id="products"
      aria-labelledby="products-section-heading"
      className={`${editorialSerif.variable} w-full`}
    >
      {/* Top Warm Silk Architectural Intro Header */}
      <div className="mx-auto px-[4.8%] pb-8 pt-4 text-[#0A1E33] sm:pb-10 sm:pt-6 lg:pb-11">
        <div className="flex items-center gap-4">
          <span className="inline-flex items-center rounded-full border border-[#F59E0B]/50 bg-[#FBBF24] px-4 py-1 text-[12px] font-semibold text-[#061527] shadow-[0_4px_12px_rgba(251,191,36,0.22)]">
            Our Products
          </span>
          <span
            className="h-[1.5px] w-10 bg-[#F59E0B]"
            aria-hidden="true"
          />
        </div>

        <div className="mt-4 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between lg:gap-10">
          <h2
            id="products-section-heading"
            className="text-[34px] font-normal leading-[1.08] tracking-[-0.02em] text-[#0A1E33] sm:text-[42px] lg:max-w-[540px] lg:text-[46px] xl:text-[50px]"
            style={{
              fontFamily: "var(--font-products-serif), Georgia, serif",
            }}
          >
            Comprehensive Spare Parts
            <br />
            &amp;{" "}
            <span className="italic text-[color:var(--hm-accent-dark,#0077B6)]">Product Divisions.</span>
          </h2>

          <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between lg:justify-end lg:gap-8">
            <p className="max-w-[390px] text-[15px] leading-[1.6] text-[#3B322A] sm:text-[15.5px]">
              End-to-end industrial supply across 12 specialized divisions, from
              turbine hot gas parts and PLCs to valves, drives and bearings.
            </p>

            <Link
              href="/products"
              className="inline-flex h-[48px] shrink-0 items-center gap-2.5 self-start rounded-[10px] px-6 text-[14px] font-medium text-[#F4F8FB] transition-all duration-200 hover:-translate-y-0.5 hover:brightness-110 sm:self-auto"
              style={{
                background:
                  "linear-gradient(180deg, var(--hm-dark-2, #0E4D82) 0%, var(--hm-dark-1, #072B4B) 100%)",
                boxShadow:
                  "inset 0 1px 0 rgba(168, 226, 255, 0.2), 0 12px 24px rgba(7, 43, 75, 0.2)",
              }}
            >
              <span>View All Products</span>
              <DiagonalArrowIcon className="h-3.5 w-3.5 text-[#F4F8FB]" />
            </Link>
          </div>
        </div>
      </div>

      {/* Dark Chiaroscuro Rounded Interactive Slider Panel */}
      <div
        id="services"
        ref={panelRef}
        onMouseEnter={() => setIsPausedByHover(true)}
        onMouseLeave={() => {
          setIsPausedByHover(false);
          endMouseDrag();
        }}
        className="relative mx-auto w-full overflow-hidden rounded-[20px] border border-[#0096D6]/25 px-[4.8%] py-9 shadow-[0_26px_70px_rgba(6,21,36,0.18)] sm:py-11 lg:py-12"
        style={{
          background:
            "radial-gradient(ellipse 46% 58% at 78% 12%, rgba(188, 114, 62, 0.24) 0%, rgba(74, 42, 22, 0.14) 44%, transparent 74%), radial-gradient(ellipse 36% 48% at 14% 88%, rgba(142, 82, 42, 0.14) 0%, transparent 65%), linear-gradient(135deg, #100B08 0%, #050C14 55%, #07111C 100%)",
          boxShadow:
            "inset 0 1px 0 rgba(168, 226, 255, 0.14), 0 26px 70px rgba(6, 21, 36, 0.18)",
        }}
      >
        {/* Soft volumetric copper light ray */}
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "linear-gradient(125deg, transparent 34%, rgba(0, 150, 214, 0.08) 54%, transparent 74%)",
          }}
        />

        {/* Panel Heading + Slider Navigation Controls */}
        <div className="relative z-10 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <span className="inline-flex items-center rounded-full border border-[#F59E0B]/60 bg-[#FBBF24] px-4 py-1 text-[12px] font-semibold text-[#061527] shadow-[0_4px_12px_rgba(251,191,36,0.25)]">
              Product Categories
            </span>

            <h3
              className="mt-4 text-[30px] font-normal leading-[1.08] tracking-[-0.02em] text-[#F6F1EA] sm:text-[38px] lg:text-[42px]"
              style={{
                fontFamily: "var(--font-products-serif), Georgia, serif",
              }}
            >
              Industrial Equipment
              <br />
              &amp;{" "}
              <span className="italic text-[color:var(--hm-accent,#00A3E0)]">
                Spare Part Categories.
              </span>
            </h3>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 self-start sm:self-auto">
            {!showAll && (
              <>
                {/* Glass Slide Arrows + Counter */}
                <div className="flex items-center gap-1.5 rounded-full border border-[color:var(--hm-accent-border,rgba(0,150,214,0.35))] bg-[#071726]/85 p-1 backdrop-blur-md">
                  <button
                    type="button"
                    onClick={() => handleSlide(-1)}
                    aria-label="Slide left through categories"
                    className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full text-[#D8EEFA] transition-all duration-200 hover:bg-[#0096D6]/25 hover:text-white active:scale-95"
                  >
                    <LeftChevronIcon />
                  </button>
                  <span className="min-w-[66px] text-center font-mono text-[11px] font-medium tracking-[0.06em] text-[#DFC8B4]">
                    {rangeText} / {String(TOTAL_CATEGORIES).padStart(2, "0")}
                  </span>
                  <button
                    type="button"
                    onClick={() => handleSlide(1)}
                    aria-label="Slide right through categories"
                    className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full text-[#D8EEFA] transition-all duration-200 hover:bg-[#0096D6]/25 hover:text-white active:scale-95"
                  >
                    <RightChevronIcon />
                  </button>
                </div>

                {/* Subtle Auto-Glide Toggle */}
                <button
                  type="button"
                  onClick={() => setIsAutoPlay((v) => !v)}
                  className="inline-flex h-10 cursor-pointer items-center gap-2 rounded-full border border-[color:var(--hm-accent-border,rgba(0,150,214,0.30))] bg-[#071726]/80 px-3.5 text-[11.5px] font-medium text-[#B8E6FA] backdrop-blur-md transition-colors hover:border-[#38BDF8]/70 hover:text-white"
                  title={isAutoPlay ? "Pause automatic slider" : "Resume automatic slider"}
                >
                  <span
                    className={`h-1.5 w-1.5 rounded-full ${
                      isAutoPlay ? "animate-pulse bg-[var(--hm-accent,#00A3E0)]" : "bg-[#64748B]"
                    }`}
                  />
                  <span>{isAutoPlay ? "Auto" : "Paused"}</span>
                </button>
              </>
            )}

            <button
              type="button"
              onClick={() => setShowAll((prev) => !prev)}
              className="inline-flex h-10 cursor-pointer items-center rounded-full border border-[#0096D6]/42 bg-[#0A2239]/85 px-4 text-[12px] font-medium text-[#D8EEFA] backdrop-blur-md transition-all hover:border-[#38BDF8] hover:bg-[#0E3459]/85 hover:text-white"
            >
              {showAll ? "Slider View" : "View All 12"}
            </button>
          </div>
        </div>

        {/* Category Cards: Smooth Interactive Horizontal Slider OR Expanded 12-Grid */}
        <div
          ref={trackRef}
          onScroll={showAll ? undefined : syncScrollMetrics}
          onMouseDown={handleMouseDown}
          onMouseMove={handleMouseMove}
          onMouseUp={endMouseDrag}
          className={`relative z-10 mt-5 lg:mt-6 ${
            showAll
              ? "grid grid-cols-1 gap-4 py-2 sm:grid-cols-2 lg:grid-cols-4"
              : `no-scrollbar flex gap-4 overflow-x-auto px-1 py-3 ${
                  isDragging
                    ? "cursor-grabbing select-none"
                    : "cursor-grab snap-x snap-mandatory scroll-smooth"
                }`
          }`}
        >
          {PRODUCT_CATEGORIES.map((category) => {
            const partCount = category.subcategories.reduce(
              (sum, sub) => sum + sub.count,
              0
            );
            const imgSrc = CATEGORY_IMAGES[category.id] || category.coverImage;

            return (
              <Link
                key={category.id}
                href={`/products#${category.id}`}
                onClick={handleCardClick}
                draggable={false}
                className={`group relative flex h-[340px] flex-col justify-end overflow-hidden rounded-[14px] border border-[#FBBF24]/30 bg-[var(--hm-dark-1,#050C14)] p-5 transition-all duration-300 hover:-translate-y-1 hover:border-[#FBBF24] hover:shadow-[0_22px_48px_rgba(0,0,0,0.68),0_0_26px_rgba(251,191,36,0.24)] sm:h-[360px] lg:h-[372px] ${
                  showAll
                    ? ""
                    : "w-[82%] shrink-0 snap-start sm:w-[calc((100%-16px)/2)] md:w-[calc((100%-32px)/3)] lg:w-[calc((100%-64px)/5)]"
                }`}
              >
                <Image
                  src={imgSrc}
                  alt={category.name}
                  fill
                  draggable={false}
                  sizes="(max-width: 639px) 82vw, (max-width: 767px) 48vw, (max-width: 1023px) 32vw, 20vw"
                  className="pointer-events-none object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.07]"
                />

                {/* Smooth chiaroscuro fade melting image into dark lower third */}
                <div
                  className="pointer-events-none absolute inset-0"
                  style={{
                    background:
                      "linear-gradient(180deg, rgba(10,7,5,0.06) 0%, rgba(11,7,5,0.2) 36%, rgba(14,9,6,0.88) 64%, #0D0806 80%, #0C0705 100%)",
                  }}
                />

                {/* Quiet Division Index Reveal on Card Hover */}
                <div className="pointer-events-none absolute right-3.5 top-3.5 z-10 rounded-full border border-[#FBBF24]/45 bg-[#061527]/85 px-2.5 py-0.5 font-mono text-[10px] font-semibold tracking-[0.14em] text-[#FBBF24] opacity-0 backdrop-blur-md transition-opacity duration-300 group-hover:opacity-100">
                  {category.index}
                </div>

                {/* Bottom Content Overlay */}
                <div className="relative z-10 flex flex-col">
                  {/* Frosted Circular Category Icon Medallion */}
                  <div
                    className="mb-3.5 flex h-11 w-11 items-center justify-center rounded-full border border-[#FBBF24]/50 bg-[#061527]/85 text-[#FBBF24] backdrop-blur-md transition-all duration-300 group-hover:scale-105 group-hover:border-[#FBBF24] group-hover:bg-[#FBBF24] group-hover:text-[#061527]"
                    style={{
                      boxShadow:
                        "inset 0 1px 0 rgba(254, 240, 138, 0.28), 0 8px 18px rgba(0, 0, 0, 0.45)",
                    }}
                  >
                    <CategoryIcon id={category.id} />
                  </div>

                  <div className="flex items-end justify-between gap-2.5">
                    <div className="min-w-0">
                      <p className="line-clamp-2 text-[15.5px] font-medium leading-[1.26] tracking-[-0.01em] text-[#F6F1EA] transition-colors group-hover:text-white">
                        {category.name}
                      </p>
                      <p className="mt-1 text-[11.5px] font-normal text-[#CBD5E1]">
                        {partCount.toLocaleString()}+ Parts ·{" "}
                        {category.subcategories.length}{" "}
                        {category.subcategories.length === 1 ? "Line" : "Lines"}
                      </p>
                    </div>

                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#FBBF24]/50 bg-[#061527]/80 text-[#FBBF24] transition-all duration-200 group-hover:translate-x-0.5 group-hover:border-[#FBBF24] group-hover:bg-[#FBBF24] group-hover:text-[#061527]">
                      <RightArrowIcon className="h-3.5 w-3.5" />
                    </span>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>

        {/* Sleek Interactive Architectural Progress Rail & Category Dots */}
        {!showAll && (
          <div className="relative z-10 mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-3 sm:w-[46%]">
              <span className="font-mono text-[10.5px] tracking-[0.14em] text-[#9E8875]">
                01
              </span>
              <div className="relative h-[3px] flex-1 overflow-hidden rounded-full bg-white/10">
                <div
                  className="h-full rounded-full transition-all duration-300 ease-out"
                  style={{
                    width: `${Math.max(12, Math.round(scrollProgress * 100))}%`,
                    background:
                      "linear-gradient(90deg, #9C623B 0%, #D99B6D 100%)",
                    boxShadow: "0 0 12px rgba(217, 155, 109, 0.5)",
                  }}
                />
              </div>
              <span className="font-mono text-[10.5px] tracking-[0.14em] text-[#9E8875]">
                12
              </span>
            </div>

            <div
              className="flex flex-wrap items-center gap-1.5"
              role="tablist"
              aria-label="Jump to product category slide"
            >
              {PRODUCT_CATEGORIES.map((category, idx) => {
                const isActive =
                  idx >= visibleRange.start && idx <= visibleRange.end;
                return (
                  <button
                    key={category.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    aria-label={`Jump to ${category.name}`}
                    title={`${category.index} · ${category.name}`}
                    onClick={() => scrollToCardIndex(idx)}
                    className={`h-1.5 cursor-pointer rounded-full transition-all duration-300 ${
                      isActive
                        ? "w-5 bg-[var(--hm-accent,#00A3E0)] shadow-[0_0_10px_rgba(0,163,224,0.55)]"
                        : "w-2 bg-white/20 hover:w-3.5 hover:bg-[#0096D6]/70"
                    }`}
                  />
                );
              })}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
