import { Suspense } from "react";
import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Inter } from "next/font/google";
import { Navbar } from "@/components/Navbar";
import HomeScrollProgress from "@/components/HomeScrollProgress";
import ScrollStage3D from "@/components/ScrollStage3D";
import { ProductDetailView } from "@/components/ProductDetailView";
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
  "--hm-btn-bg":
    "linear-gradient(135deg, #FCD34D 0%, #FBBF24 55%, #F59E0B 100%)",
  "--hm-btn-text": "#061527",
  "--hm-btn-border": "rgba(253, 224, 71, 0.9)",
  "--hm-btn-shadow": "0 10px 28px rgba(251, 191, 36, 0.34)",
  "--hm-exp-bg":
    "linear-gradient(145deg, rgba(37, 99, 235, 0.46) 0%, rgba(14, 65, 130, 0.8) 55%, rgba(7, 25, 56, 0.92) 100%)",
  "--hm-exp-border": "rgba(96, 165, 250, 0.55)",
  "--hm-exp-shadow":
    "inset 0 1px 0 rgba(191, 219, 244, 0.45), 0 24px 60px rgba(37, 99, 235, 0.28)",
} as React.CSSProperties;

export const metadata: Metadata = {
  title: "Product Specification | Modus Turbo Machineering",
  description:
    "Detailed industrial OEM component specifications, availability, and request-for-quote sourcing by Modus Turbo Machineering.",
};

export default function ProductDetailPage() {
  return (
    <main
      className={`${headingFont.variable} ${bodyFont.variable} min-h-screen w-full overflow-x-clip bg-[#F4F7FA] px-3 pb-8 pt-3 sm:px-5 sm:pt-4 lg:px-[30px] lg:pt-[24px]`}
      style={{
        fontFamily: "var(--font-body), system-ui, sans-serif",
        ...LOCKED_V2_THEME,
      }}
    >
      <HomeScrollProgress />

      {/* Navy & Gold Header */}
      <section
        className="relative mx-auto flex w-full flex-col overflow-hidden rounded-[20px] shadow-[0_26px_70px_rgba(6,21,36,0.2)]"
        style={{
          background:
            "radial-gradient(ellipse 46% 62% at 6% 24%, #0D315C 0%, #061527 74%), linear-gradient(120deg, #0B2545 0%, #061527 58%)",
        }}
      >
        <Navbar active="products" variant="hero" />
        <div className="mx-auto w-full max-w-[1440px] px-5 pb-8 pt-2 sm:px-8 lg:px-[4.8%]">
          <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#FBBF24]">
            OEM Product Specification
          </p>
          <p className="mt-1.5 text-sm text-[#CBD5E1]">
            Verified industrial spare part details &amp; global MRO sourcing
          </p>
        </div>
      </section>

      <Suspense
        fallback={
          <div className="mx-auto max-w-[1440px] px-6 py-16 text-center text-sm text-[#475569]">
            Loading product details...
          </div>
        }
      >
        <ProductDetailView />
      </Suspense>

      <ScrollStage3D>
        <CtaSection />
      </ScrollStage3D>

      <ScrollStage3D>
        <FooterSection />
      </ScrollStage3D>
    </main>
  );
}
