import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Inter } from "next/font/google";
import HomeScrollProgress from "@/components/HomeScrollProgress";
import { RevealOnScroll } from "@/components/RevealOnScroll";
import ScrollStage3D from "@/components/ScrollStage3D";
import AboutHero from "@/components/AboutHero";
import AboutStatsSection from "@/components/AboutStatsSection";
import AboutStorySection from "@/components/AboutStorySection";
import AboutQualitySection from "@/components/AboutQualitySection";
import IndustriesSection from "@/components/IndustriesSection";
import AboutHistorySection from "@/components/AboutHistorySection";
import AboutValuesSection from "@/components/AboutValuesSection";
import AboutLeadershipSection from "@/components/AboutLeadershipSection";
import CtaSection from "@/components/CtaSection";
import FooterSection from "@/components/FooterSection";

const headingFont = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-display",
  display: "swap",
});

const bodyFont = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-body",
  display: "swap",
});

const LOCKED_V2_THEME = {
  "--hm-page-bg": "#F4F7FA",
  "--hm-dark-1": "#061527",
  "--hm-dark-2": "#0D315C",
  "--hm-glow": "rgba(251, 191, 36, 0.24)",
  "--hm-glow-2": "rgba(0, 150, 214, 0.28)",
  "--hm-accent": "#FBBF24",
  "--hm-accent-dark": "#B45309",
  "--hm-accent-soft": "#FEF3C7",
  "--hm-accent-border": "rgba(251, 191, 36, 0.55)",
  "--hm-btn-bg": "linear-gradient(135deg, #FCD34D 0%, #FBBF24 55%, #F59E0B 100%)",
  "--hm-btn-text": "#061527",
  "--hm-btn-border": "rgba(253, 224, 71, 0.9)",
  "--hm-btn-shadow": "0 10px 28px rgba(251, 191, 36, 0.34)",
  "--hm-exp-bg":
    "linear-gradient(145deg, rgba(37, 99, 235, 0.46) 0%, rgba(14, 65, 130, 0.8) 55%, rgba(7, 25, 56, 0.92) 100%)",
  "--hm-exp-border": "rgba(96, 165, 250, 0.55)",
  "--hm-exp-shadow":
    "inset 0 1px 0 rgba(191, 219, 254, 0.45), 0 24px 60px rgba(37, 99, 235, 0.28)",
};

export const metadata: Metadata = {
  title: "About Us | Modus Turbo Machineering — Engineering at its Core",
  description:
    "ISO 9001:2015 certified industrial engineering company delivering precision machining, gas and steam turbine MRO, and spare parts since 2008.",
};

export default function AboutPage() {
  return (
    <main
      className={`${headingFont.variable} ${bodyFont.variable} min-h-screen w-full overflow-x-clip bg-[#F4F7FA] px-3 pb-8 pt-3 sm:px-5 sm:pt-4 lg:px-[30px] lg:pt-[24px]`}
      style={{
        fontFamily: "var(--font-body), system-ui, sans-serif",
        ...LOCKED_V2_THEME,
      }}
    >
      <HomeScrollProgress />
      <AboutHero />
      <RevealOnScroll variant="up">
        <AboutStatsSection />
      </RevealOnScroll>
      <RevealOnScroll variant="up">
        <AboutStorySection />
      </RevealOnScroll>
      <ScrollStage3D>
        <AboutQualitySection />
      </ScrollStage3D>
      <RevealOnScroll variant="up">
        <IndustriesSection />
      </RevealOnScroll>
      <ScrollStage3D>
        <AboutHistorySection />
      </ScrollStage3D>
      <RevealOnScroll variant="up">
        <AboutValuesSection />
      </RevealOnScroll>
      <RevealOnScroll variant="up">
        <AboutLeadershipSection />
      </RevealOnScroll>
      <ScrollStage3D>
        <CtaSection />
      </ScrollStage3D>
      <ScrollStage3D>
        <FooterSection />
      </ScrollStage3D>
    </main>
  );
}
