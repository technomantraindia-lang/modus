import { Suspense } from "react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Plus_Jakarta_Sans, Inter } from "next/font/google";
import { Navbar } from "@/components/Navbar";
import HomeScrollProgress from "@/components/HomeScrollProgress";
import CtaSection from "@/components/CtaSection";
import FooterSection from "@/components/FooterSection";
import { SERVICE_DIVISIONS, getServiceBySlug } from "@/lib/services-data";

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
  return SERVICE_DIVISIONS.map((service) => ({
    slug: service.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = getServiceBySlug(slug);

  if (!service) {
    return {
      title: "Service Not Found | Modus Turbo Machineering",
    };
  }

  return {
    title: `${service.title} | Modus Turbo Machineering Services`,
    description: service.fullOverview,
  };
}

async function ServiceDetailContent({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);

  if (!service) {
    notFound();
  }

  const otherServices = SERVICE_DIVISIONS.filter(
    (item) => item.slug !== service.slug
  );

  return (
    <main
      className={`${headingFont.variable} ${bodyFont.variable} min-h-screen w-full overflow-x-clip bg-[#F4F7FA] px-3 pb-8 pt-3 sm:px-5 sm:pt-4 lg:px-[30px] lg:pt-[24px]`}
      style={{
        fontFamily: "var(--font-body), system-ui, sans-serif",
        ...LOCKED_V2_THEME,
      }}
    >
      <HomeScrollProgress />

      {/* Hero Section */}
      <section
        className="relative mx-auto flex w-full flex-col overflow-hidden rounded-[20px] shadow-[0_26px_70px_rgba(6,21,36,0.2)]"
        style={{
          background:
            "radial-gradient(ellipse 46% 62% at 6% 24%, #0D315C 0%, #061527 74%), linear-gradient(120deg, #0B2545 0%, #061527 58%)",
        }}
      >
        <Navbar />

        <div className="mx-auto w-full max-w-[1440px] px-5 pb-14 pt-6 sm:px-8 sm:pb-16 lg:px-[4.8%] lg:pb-20 lg:pt-8">
          <div className="mb-6 flex flex-wrap items-center gap-2 text-[13px] text-[#94A3B8]">
            <Link
              href="/services"
              className="inline-flex items-center gap-1.5 font-medium text-[#FBBF24] transition hover:underline"
            >
              <span aria-hidden="true">←</span> Back to All Services
            </Link>
            <span aria-hidden="true">/</span>
            <span className="text-[#CBD5E1]">{service.title}</span>
          </div>

          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Left Copy */}
            <div className="lg:col-span-7">
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="inline-flex items-center rounded-full border border-[#F59E0B]/60 bg-[#FBBF24] px-3.5 py-1 text-[12px] font-bold tracking-[0.04em] text-[#061527]">
                  {service.tag} · {service.category}
                </span>
                {service.standards.map((std) => (
                  <span
                    key={std}
                    className="inline-flex items-center rounded-full border border-white/15 bg-white/[0.06] px-3 py-1 text-[11.5px] font-medium text-white/90"
                  >
                    {std}
                  </span>
                ))}
              </div>

              <h1
                className="mt-5 text-[34px] font-semibold leading-[1.08] tracking-[-0.03em] text-[#F4F8FB] sm:text-[44px] lg:text-[52px]"
                style={{
                  fontFamily: "var(--font-display), system-ui, sans-serif",
                }}
              >
                {service.title}
              </h1>

              <p className="mt-5 max-w-[660px] text-[16px] leading-[1.68] text-[#CBD5E1] sm:text-[17.5px]">
                {service.fullOverview}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2.5 rounded-full bg-gradient-to-r from-[#FCD34D] via-[#FBBF24] to-[#F59E0B] px-6 py-3 text-[14px] font-semibold text-[#061527] shadow-[0_10px_28px_rgba(251,191,36,0.34)] transition hover:brightness-105"
                >
                  Request Engineering Quote
                  <span aria-hidden="true">→</span>
                </Link>
                <Link
                  href="/services"
                  className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/[0.06] px-5 py-3 text-[14px] font-medium text-white transition hover:border-[#FBBF24] hover:text-[#FBBF24]"
                >
                  View All Capabilities
                </Link>
              </div>
            </div>

            {/* Right Image */}
            <div className="lg:col-span-5">
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[20px] border border-[#FBBF24]/30 bg-[#040E1A] shadow-[0_24px_60px_rgba(0,0,0,0.5)]">
                <Image
                  src={service.image}
                  alt={service.title}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover object-center"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Detailed Scope & Technical Capabilities */}
      <section className="py-12 sm:py-16 lg:py-20">
        <div className="mx-auto max-w-[1440px] px-2 sm:px-4 lg:px-6">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <span className="inline-flex items-center rounded-full border border-[#F59E0B]/50 bg-[#FBBF24] px-3.5 py-1 text-[11.5px] font-semibold text-[#061527]">
                Technical Specifications
              </span>
              <h2
                className="mt-3 text-[28px] font-semibold leading-[1.15] tracking-[-0.025em] text-[#0A1E33] sm:text-[36px]"
                style={{
                  fontFamily: "var(--font-display), system-ui, sans-serif",
                }}
              >
                Detailed Scope &amp;{" "}
                <span className="text-[#B45309]">Engineering Capabilities</span>
              </h2>
            </div>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-2">
            {service.allDetails.map((item, idx) => (
              <div
                key={item.title}
                className="rounded-[18px] border border-[#0B3B68]/12 bg-white p-6 shadow-[0_14px_36px_rgba(6,21,36,0.05)] transition-all duration-200 hover:-translate-y-1 hover:border-[#FBBF24]"
              >
                <div className="flex items-center gap-3">
                  <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#FEF3C7] text-[12px] font-bold text-[#B45309]">
                    0{idx + 1}
                  </span>
                  <h3
                    className="text-[18px] font-semibold text-[#0A1E33]"
                    style={{
                      fontFamily: "var(--font-display), system-ui, sans-serif",
                    }}
                  >
                    {item.title}
                  </h3>
                </div>
                <p className="mt-3 text-[14.5px] leading-[1.65] text-[#475569]">
                  {item.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Deliverables & Industrial Applications */}
      <section
        className="relative overflow-hidden rounded-[20px] border border-[#FBBF24]/25 px-5 py-14 text-[#F4F8FB] shadow-[0_26px_70px_rgba(6,21,36,0.2)] sm:px-8 sm:py-16 lg:px-[4.8%]"
        style={{
          background:
            "radial-gradient(ellipse 46% 62% at 88% 18%, rgba(251, 191, 36, 0.16) 0%, rgba(13, 49, 92, 0.42) 40%, transparent 74%), linear-gradient(135deg, #0D315C 0%, #061527 58%, #07192E 100%)",
        }}
      >
        <div className="mx-auto grid max-w-[1440px] grid-cols-1 gap-8 lg:grid-cols-2 lg:gap-12">
          <div className="rounded-[18px] border border-[#FBBF24]/20 bg-white/[0.04] p-6 sm:p-8">
            <span className="text-[11.5px] font-semibold uppercase tracking-[0.14em] text-[#FBBF24]">
              Quality &amp; Handover
            </span>
            <h2
              className="mt-2 text-[24px] font-semibold text-white sm:text-[28px]"
              style={{
                fontFamily: "var(--font-display), system-ui, sans-serif",
              }}
            >
              Key Deliverables &amp; Documentation
            </h2>
            <ul className="mt-5 space-y-3">
              {service.deliverables.map((del) => (
                <li
                  key={del}
                  className="flex items-start gap-3 text-[14.5px] leading-[1.6] text-[#CBD5E1]"
                >
                  <span
                    className="mt-2 h-2 w-2 shrink-0 rounded-full bg-[#FBBF24]"
                    aria-hidden="true"
                  />
                  <span>{del}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-[18px] border border-[#FBBF24]/20 bg-white/[0.04] p-6 sm:p-8">
            <span className="text-[11.5px] font-semibold uppercase tracking-[0.14em] text-[#FBBF24]">
              Where We Operate
            </span>
            <h2
              className="mt-2 text-[24px] font-semibold text-white sm:text-[28px]"
              style={{
                fontFamily: "var(--font-display), system-ui, sans-serif",
              }}
            >
              Typical Plant &amp; Fleet Applications
            </h2>
            <ul className="mt-5 space-y-3">
              {service.applications.map((app) => (
                <li
                  key={app}
                  className="flex items-start gap-3 text-[14.5px] leading-[1.6] text-[#CBD5E1]"
                >
                  <span
                    className="mt-2 h-2 w-2 shrink-0 rounded-full bg-[#FBBF24]"
                    aria-hidden="true"
                  />
                  <span>{app}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Other Services Navigation */}
      <section className="py-12 sm:py-16">
        <div className="mx-auto max-w-[1440px] px-2 sm:px-4 lg:px-6">
          <div className="flex items-center justify-between gap-4">
            <h2
              className="text-[22px] font-semibold tracking-[-0.02em] text-[#0A1E33] sm:text-[26px]"
              style={{
                fontFamily: "var(--font-display), system-ui, sans-serif",
              }}
            >
              Explore Other Capabilities
            </h2>
            <Link
              href="/services"
              className="text-[13.5px] font-semibold text-[#B45309] hover:underline"
            >
              View All Services →
            </Link>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {otherServices.map((other) => (
              <Link
                key={other.slug}
                href={`/services/${other.slug}`}
                className="group rounded-[16px] border border-[#0B3B68]/12 bg-white p-4 shadow-sm transition-all duration-200 hover:-translate-y-1 hover:border-[#FBBF24] hover:bg-[#061527]"
              >
                <span className="inline-flex rounded-full bg-[#FBBF24] px-2.5 py-0.5 text-[10.5px] font-bold text-[#061527]">
                  {other.tag}
                </span>
                <h3 className="mt-2.5 text-[15px] font-semibold text-[#0A1E33] transition-colors group-hover:text-[#FBBF24]">
                  {other.title}
                </h3>
                <p className="mt-1 text-[12px] text-[#64748B] transition-colors group-hover:text-[#CBD5E1]">
                  {other.category}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <CtaSection />
      <FooterSection />
    </main>
  );
}

export default function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen w-full bg-[#F4F7FA] px-3 py-8 sm:px-5 lg:px-[30px]">
          <div className="h-[360px] animate-pulse rounded-[20px] bg-[#061527]" />
        </div>
      }
    >
      <ServiceDetailContent params={params} />
    </Suspense>
  );
}
