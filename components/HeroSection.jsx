"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef } from "react";
import { Navbar } from "@/components/Navbar";

const NAVY_BUTTON_STYLE = {
  background:
    "linear-gradient(180deg, rgba(0, 150, 214, 0.24) 0%, rgba(7, 22, 38, 0.88) 54%, rgba(0, 150, 214, 0.16) 100%)",
  boxShadow:
    "inset 0 1px 0 rgba(168, 226, 255, 0.24), 0 10px 26px rgba(0, 0, 0, 0.48), 0 0 26px rgba(0, 150, 214, 0.2)",
};

function BentArrowIcon({ className = "h-4 w-4" }) {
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

export default function HeroSection() {
  const turbineRef = useRef(null);
  const cardRef = useRef(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let rafId = 0;
    const update = () => {
      rafId = 0;
      const y = Math.min(window.scrollY, 700);
      if (turbineRef.current) {
        const scale = 1 + y * 0.00018;
        turbineRef.current.style.transform = `translate3d(${y * 0.05}px, ${y * 0.22}px, 0) scale(${scale})`;
      }
      if (cardRef.current) {
        cardRef.current.style.transform = `translate3d(0, ${-y * 0.18}px, 0)`;
      }
    };

    const onScroll = () => {
      if (!rafId) rafId = requestAnimationFrame(update);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <section
      className="relative mx-auto flex min-h-[640px] w-full flex-col overflow-hidden rounded-[20px] shadow-[0_26px_70px_rgba(18,12,8,0.18)] lg:h-[90vh] lg:min-h-[680px]"
      style={{
        "--hero-bg-dark": "#050A10",
        "--hero-bg-navy": "#0A1E33",
        background:
          "radial-gradient(ellipse 46% 62% at 6% 24%, var(--hm-dark-2, #0E3459) 0%, var(--hm-dark-1, #050A10) 74%), linear-gradient(120deg, var(--hm-dark-2, #091E33) 0%, var(--hm-dark-1, #050A10) 58%)",
      }}
    >
      {/* Cool Navy/Cyan Studio Bloom + Subtle Gear-Amber Rim */}
      <div
        className="pointer-events-none absolute inset-0 z-[1]"
        style={{
          background:
            "radial-gradient(ellipse 36% 52% at 4% 48%, var(--hm-glow, rgba(0, 150, 214, 0.26)) 0%, transparent 78%), radial-gradient(ellipse 44% 56% at 62% 58%, var(--hm-glow-2, rgba(224, 122, 22, 0.16)) 0%, transparent 78%)",
        }}
      />

      {/* Right-Positioned High-Resolution Transparent Turbine Cutout */}
      <div
        ref={turbineRef}
        className="pointer-events-none absolute bottom-[-2%] right-0 z-[2] h-[44%] w-[135%] transform-gpu will-change-transform sm:h-[54%] sm:w-[115%] md:h-[75%] md:w-auto lg:h-[87%]"
      >
        <Image
          src="/images/turbine-cutout.png"
          alt="Industrial axial gas turbine rotor with metallic silver and bronze highlights"
          width={1024}
          height={512}
          priority
          sizes="(max-width: 767px) 135vw, 96vw"
          className="h-full w-auto max-w-none select-none object-contain object-right-bottom opacity-85 md:opacity-100 [mask-image:linear-gradient(180deg,transparent_0%,rgba(0,0,0,0.88)_28%,black_52%)] md:[mask-image:linear-gradient(90deg,transparent_0%,rgba(0,0,0,0.22)_22%,rgba(0,0,0,0.86)_35%,black_44%)]"
        />
      </div>

      {/* Chiaroscuro Shadow Vignette (Upper-Right Card Backdrop, Top Nav Scrim, Lower-Left Feather) */}
      <div
        className="pointer-events-none absolute inset-0 z-[3]"
        style={{
          background:
            "radial-gradient(ellipse 44% 48% at 88% 22%, rgba(8, 9, 10, 0.9) 0%, rgba(8, 9, 10, 0.58) 44%, transparent 78%), linear-gradient(180deg, rgba(8, 9, 9, 0.65) 0%, rgba(8, 9, 9, 0.15) 15%, transparent 32%), radial-gradient(ellipse 34% 40% at 30% 94%, rgba(8, 9, 9, 0.8) 0%, transparent 72%)",
        }}
      />

      {/* Shared Riopak Engineers Top Navigation Bar */}
      <Navbar active="home" variant="hero" />

      {/* Left Content Block (~5% from left, vertical cadence matching reference) */}
      <div className="animate-fade-reveal z-10 flex flex-col items-start px-[4.8%] pb-10 pt-8 sm:pt-12 md:pt-[7.5vh] lg:pt-[9vh]">
        <span
          className="inline-flex items-center rounded-full border border-[color:var(--hm-accent-border,rgba(0,150,214,0.50))] bg-[#0A2239]/65 px-4 py-1.5 text-[12.5px] font-medium tracking-[0.01em] text-[#D8EEFA] backdrop-blur-md"
          style={{
            boxShadow: "inset 0 1px 0 rgba(168, 226, 255, 0.16)",
          }}
        >
          Turbine MRO &amp; Engineering
        </span>

        <h1
          className="mt-5 text-[38px] font-semibold leading-[1.06] tracking-[-0.03em] text-[#F4F8FB] sm:mt-6 sm:text-[52px] lg:text-[62px] xl:text-[68px]"
          style={{
            fontFamily: "var(--font-display), system-ui, sans-serif",
          }}
        >
          Build
          <br />
          Innovative &amp;
          <br />
          <span className="text-[color:var(--hm-accent,#00A3E0)]">Industrial Solutions</span>
        </h1>

        <p className="mt-5 max-w-[560px] text-[15px] font-normal leading-[1.58] text-[#D2CAC1] sm:mt-6 sm:text-[16.5px]">
          Designing is not just aesthetics, but actually the essence of
          <br className="hidden sm:inline" /> usability, functionality and
          efficiency.
        </p>

        {/* CTA Buttons */}
        <div className="mt-7 flex flex-wrap items-center gap-3.5 sm:mt-8 sm:gap-4">
          <a
            href="#quote"
            className="btn-shimmer inline-flex h-[48px] items-center gap-2.5 rounded-[10px] px-6 text-[14px] font-semibold tracking-[-0.01em] transition-all duration-200 hover:-translate-y-0.5 hover:brightness-105"
            style={{
              background: "var(--hm-btn-bg, #F3EFE7)",
              color: "var(--hm-btn-text, #140E0A)",
              boxShadow:
                "var(--hm-btn-shadow, 0 12px 26px rgba(0, 0, 0, 0.45), 0 2px 10px rgba(243, 239, 231, 0.12))",
            }}
          >
            <span>Start Consulting</span>
            <BentArrowIcon className="h-4 w-4" />
          </a>

          <Link
            href="/products"
            className="inline-flex h-[48px] items-center gap-2.5 rounded-[10px] border border-[color:var(--hm-accent-border,rgba(251,191,36,0.55))] px-6 text-[14px] font-medium text-[#F1F7FC] backdrop-blur-md transition-all duration-200 hover:-translate-y-0.5 hover:border-[#FBBF24] hover:text-[#FBBF24] hover:brightness-110"
            style={NAVY_BUTTON_STYLE}
          >
            <span>Explore Products</span>
            <BentArrowIcon className="h-4 w-4" />
          </Link>
        </div>

        {/* ONLY Floating Experience Card */}
        <div
          ref={cardRef}
          className="animate-float-slow mt-8 w-[192px] transform-gpu rounded-[18px] border px-6 py-5 will-change-transform md:absolute md:right-[8.5%] md:top-[28%] md:z-20 md:mt-0 md:w-[205px] md:px-7 md:py-6 lg:right-[10.5%] lg:top-[28%] lg:min-h-[184px] lg:w-[224px] lg:px-7 lg:py-7"
          style={{
            background:
              "var(--hm-exp-bg, linear-gradient(145deg, rgba(0, 150, 214, 0.35) 0%, rgba(11, 45, 77, 0.72) 55%, rgba(5, 12, 20, 0.88) 100%))",
            borderColor: "var(--hm-exp-border, rgba(56, 189, 248, 0.48))",
            backdropFilter: "blur(18px)",
            WebkitBackdropFilter: "blur(18px)",
            boxShadow:
              "var(--hm-exp-shadow, inset 0 1px 0 rgba(186, 230, 253, 0.35), 0 24px 60px rgba(0, 150, 214, 0.25))",
          }}
        >
          <p
            className="text-[44px] font-semibold leading-[0.95] tracking-[-0.03em] text-white md:text-[50px] lg:text-[56px]"
            style={{
              fontFamily: "var(--font-display), system-ui, sans-serif",
            }}
          >
            20+
          </p>
          <p className="mt-3 text-[14.5px] font-normal leading-[1.35] text-white/85">
            Years of
            <br />
            Experience
          </p>
        </div>
      </div>
    </section>
  );
}
