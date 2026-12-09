import { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Plus_Jakarta_Sans, Inter } from "next/font/google";
import { Navbar } from "@/components/Navbar";
import HomeScrollProgress from "@/components/HomeScrollProgress";
import ScrollStage3D from "@/components/ScrollStage3D";
import { SubcategoryProductsView } from "@/components/SubcategoryProductsView";
import CtaSection from "@/components/CtaSection";
import FooterSection from "@/components/FooterSection";
import { PRODUCT_CATEGORIES } from "@/lib/catalog";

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
    "inset 0 1px 0 rgba(191, 219, 254, 0.45), 0 24px 60px rgba(37, 99, 235, 0.28)",
};

export function generateStaticParams() {
  const params: { division: string; subcategory: string }[] = [];
  for (const division of PRODUCT_CATEGORIES) {
    for (const sub of division.subcategories) {
      params.push({
        division: division.id,
        subcategory: sub.id,
      });
    }
  }
  return params;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ division: string; subcategory: string }>;
}): Promise<Metadata> {
  const { division: divId, subcategory: subId } = await params;
  const division = PRODUCT_CATEGORIES.find((d) => d.id === divId);
  const sub = division?.subcategories.find((s) => s.id === subId);

  if (!division || !sub) {
    return {
      title: "Category Not Found | Modus Turbo Machineering",
    };
  }

  return {
    title: `${sub.name} — ${division.name} | Modus Turbo Machineering`,
    description: `${sub.count.toLocaleString()} verified OEM spare parts in ${sub.name}: ${sub.summary}`,
  };
}

async function SubcategoryContent({
  params,
}: {
  params: Promise<{ division: string; subcategory: string }>;
}) {
  const { division: divId, subcategory: subId } = await params;
  const division = PRODUCT_CATEGORIES.find((d) => d.id === divId);
  const subcategory = division?.subcategories.find((s) => s.id === subId);

  if (!division || !subcategory) {
    notFound();
  }

  return (
    <main
      className={`${headingFont.variable} ${bodyFont.variable} min-h-screen w-full overflow-x-clip bg-[#F4F7FA] px-3 pb-8 pt-3 sm:px-5 sm:pt-4 lg:px-[30px] lg:pt-[24px]`}
      style={{
        fontFamily: "var(--font-body), system-ui, sans-serif",
        ...LOCKED_V2_THEME,
      }}
    >
      <HomeScrollProgress />

      {/* Navy & Gold Header Banner */}
      <section
        className="relative mx-auto flex w-full flex-col overflow-hidden rounded-[20px] shadow-[0_26px_70px_rgba(6,21,36,0.2)]"
        style={{
          background:
            "radial-gradient(ellipse 46% 62% at 6% 24%, #0D315C 0%, #061527 74%), linear-gradient(120deg, #0B2545 0%, #061527 58%)",
        }}
      >
        <Navbar active="products" variant="hero" />

        <div className="mx-auto w-full max-w-[1440px] px-5 pb-12 pt-4 sm:px-8 sm:pb-14 lg:px-[4.8%] lg:pb-16">
          <div className="flex flex-wrap items-center gap-2 text-[13px] text-[#94A3B8]">
            <Link
              href="/products"
              className="inline-flex items-center gap-1.5 font-medium text-[#FBBF24] transition hover:underline"
            >
              <span aria-hidden="true">←</span> All Product Divisions
            </Link>
            <span aria-hidden="true">/</span>
            <Link
              href={`/products#${division.id}`}
              className="transition hover:text-white"
            >
              {division.index} · {division.name}
            </Link>
            <span aria-hidden="true">/</span>
            <span className="text-white">{subcategory.name}</span>
          </div>

          <div className="mt-5 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div>
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="inline-flex items-center rounded-full bg-[#FBBF24] px-3.5 py-1 text-[11.5px] font-bold text-[#061527]">
                  Division {division.index}
                </span>
                <span className="inline-flex items-center rounded-full border border-white/20 bg-white/[0.06] px-3 py-1 font-mono text-[11.5px] font-medium text-white">
                  {subcategory.count.toLocaleString()} Indexed Parts
                </span>
              </div>

              <p
                className="mt-4 text-[20px] font-semibold leading-snug tracking-[-0.02em] text-[#FBBF24] sm:text-[26px] lg:text-[30px]"
                style={{
                  fontFamily: "var(--font-display), system-ui, sans-serif",
                }}
              >
                {division.name}
              </p>

              <h1
                className="mt-1 text-[34px] font-semibold leading-[1.06] tracking-[-0.03em] text-white sm:text-[48px] lg:text-[56px]"
                style={{
                  fontFamily: "var(--font-display), system-ui, sans-serif",
                }}
              >
                {subcategory.name}
              </h1>

              <p className="mt-3 max-w-[680px] text-[15.5px] leading-[1.64] text-[#CBD5E1]">
                {subcategory.summary}
              </p>
            </div>

            <Link
              href="/contact"
              className="w-fit shrink-0 rounded-full bg-gradient-to-r from-[#FCD34D] via-[#FBBF24] to-[#F59E0B] px-6 py-3 text-[13.5px] font-semibold text-[#061527] shadow-[0_10px_28px_rgba(251,191,36,0.32)] transition hover:brightness-105"
            >
              Bulk RFQ / Custom Sourcing →
            </Link>
          </div>
        </div>
      </section>

      <SubcategoryProductsView division={division} subcategory={subcategory} />

      <ScrollStage3D>
        <CtaSection />
      </ScrollStage3D>
      <ScrollStage3D>
        <FooterSection />
      </ScrollStage3D>
    </main>
  );
}

export default function SubcategoryProductsPage({
  params,
}: {
  params: Promise<{ division: string; subcategory: string }>;
}) {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen w-full bg-[#F4F7FA] px-3 py-8 sm:px-5 lg:px-[30px]">
          <div className="h-[320px] animate-pulse rounded-[20px] bg-[#061527]" />
        </div>
      }
    >
      <SubcategoryContent params={params} />
    </Suspense>
  );
}
