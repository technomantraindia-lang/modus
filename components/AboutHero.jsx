import Image from "next/image";
import { Navbar } from "@/components/Navbar";

const NAVY_BUTTON_STYLE = {
  background:
    "linear-gradient(180deg, rgba(0, 150, 214, 0.24) 0%, rgba(7, 22, 38, 0.88) 54%, rgba(0, 150, 214, 0.16) 100%)",
  boxShadow:
    "inset 0 1px 0 rgba(168, 226, 255, 0.24), 0 10px 26px rgba(0, 0, 0, 0.48), 0 0 26px rgba(0, 150, 214, 0.2)",
};

function RightArrowIcon({ className = "h-4 w-4" }) {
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

function IsoRosetteIcon({ className = "h-4 w-4 text-[#FBBF24]" }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <circle cx="12" cy="9.5" r="5.5" />
      <path d="M9 14.2 7.8 21l4.2-2.2L16.2 21 15 14.2" />
      <path d="m12 7.2.7 1.4 1.5.2-1.1 1 .3 1.5L12 10.6l-1.4.7.3-1.5-1.1-1 1.5-.2.7-1.4Z" />
    </svg>
  );
}

export default function AboutHero() {
  return (
    <section
      className="relative mx-auto flex min-h-[600px] w-full flex-col overflow-hidden rounded-[20px] shadow-[0_26px_70px_rgba(6,21,36,0.2)] lg:min-h-[640px]"
      style={{
        background:
          "radial-gradient(ellipse 46% 62% at 6% 24%, #0D315C 0%, #061527 74%), linear-gradient(120deg, #0B2545 0%, #061527 58%)",
      }}
    >
      {/* Navy / Gold-Yellow Studio Light Bloom */}
      <div
        className="pointer-events-none absolute inset-0 z-[1]"
        style={{
          background:
            "radial-gradient(ellipse 36% 52% at 4% 48%, rgba(251, 191, 36, 0.22) 0%, transparent 78%), radial-gradient(ellipse 44% 56% at 62% 58%, rgba(0, 150, 214, 0.26) 0%, transparent 78%)",
        }}
      />

      {/* Right-Positioned Turbine Rotor Cutout */}
      <div className="pointer-events-none absolute bottom-[-2%] right-0 z-[2] h-[44%] w-[135%] sm:h-[54%] sm:w-[115%] md:h-[75%] md:w-auto lg:h-[85%]">
        <Image
          src="/images/turbine-cutout.png"
          alt="Precision industrial axial turbine rotor assembly"
          width={1024}
          height={512}
          priority
          sizes="(max-width: 767px) 135vw, 96vw"
          className="h-full w-auto max-w-none select-none object-contain object-right-bottom opacity-85 md:opacity-100 [mask-image:linear-gradient(180deg,transparent_0%,rgba(0,0,0,0.88)_28%,black_52%)] md:[mask-image:linear-gradient(90deg,transparent_0%,rgba(0,0,0,0.22)_22%,rgba(0,0,0,0.86)_35%,black_44%)]"
        />
      </div>

      {/* Chiaroscuro Shadow Vignette */}
      <div
        className="pointer-events-none absolute inset-0 z-[3]"
        style={{
          background:
            "radial-gradient(ellipse 44% 48% at 88% 22%, rgba(6, 21, 39, 0.88) 0%, rgba(6, 21, 39, 0.56) 44%, transparent 78%), linear-gradient(180deg, rgba(6, 21, 39, 0.65) 0%, rgba(6, 21, 39, 0.15) 15%, transparent 32%), radial-gradient(ellipse 34% 40% at 30% 94%, rgba(6, 21, 39, 0.8) 0%, transparent 72%)",
        }}
      />

      <Navbar active="about" variant="hero" />

      {/* Left Content Block */}
      <div className="animate-fade-reveal relative z-10 flex flex-1 flex-col items-start justify-center px-[4.8%] pb-12 pt-10 sm:pb-14 sm:pt-12 lg:pb-16 lg:pt-10">
        <span
          className="inline-flex items-center gap-2 rounded-full border border-[#FBBF24]/55 bg-[#0A2239]/75 px-4 py-1.5 text-[12.5px] font-medium tracking-[0.01em] text-[#FEF3C7] backdrop-blur-md"
          style={{
            boxShadow: "inset 0 1px 0 rgba(254, 240, 138, 0.16)",
          }}
        >
          <IsoRosetteIcon className="h-4 w-4 shrink-0 text-[#FBBF24]" />
          <span>ISO 9001:2015 Certified · Est. 2008</span>
        </span>

        <h1
          className="mt-5 text-[38px] font-semibold leading-[1.06] tracking-[-0.03em] text-[#F4F8FB] sm:mt-6 sm:text-[52px] lg:text-[62px] xl:text-[68px]"
          style={{
            fontFamily: "var(--font-display), system-ui, sans-serif",
          }}
        >
          About Us
          <br />
          Engineering at its{" "}
          <span className="text-[#FBBF24]">Core.</span>
        </h1>

        <p className="mt-5 max-w-[540px] text-[15px] font-normal leading-[1.6] text-[#CBD5E1] sm:mt-6 sm:text-[16.5px]">
          A trusted engineering company delivering precision machining, turbine
          MRO, and high-quality spare parts for critical industries worldwide.
        </p>

        {/* CTA Buttons */}
        <div className="mt-7 flex flex-wrap items-center gap-3.5 sm:mt-8 sm:gap-4">
          <a
            href="#story"
            className="btn-shimmer inline-flex h-[48px] items-center gap-2.5 rounded-[10px] px-6 text-[14px] font-semibold tracking-[-0.01em] transition-all duration-200 hover:-translate-y-0.5 hover:brightness-105"
            style={{
              background:
                "linear-gradient(135deg, #FCD34D 0%, #FBBF24 55%, #F59E0B 100%)",
              color: "#061527",
              boxShadow: "0 10px 28px rgba(251, 191, 36, 0.34)",
            }}
          >
            <span>Our Story</span>
            <RightArrowIcon className="h-4 w-4 text-[#061527]" />
          </a>

          <a
            href="#history"
            className="inline-flex h-[48px] items-center gap-2.5 rounded-[10px] border border-[#0096D6]/55 px-6 text-[14px] font-medium text-[#F1F7FC] backdrop-blur-md transition-all duration-200 hover:-translate-y-0.5 hover:border-[#38BDF8] hover:brightness-110"
            style={NAVY_BUTTON_STYLE}
          >
            <span>Company History</span>
          </a>
        </div>

        {/* Floating MODUS Blue Glass Card */}
        <div
          className="animate-float-slow mt-8 w-[205px] rounded-[18px] border px-6 py-5 md:absolute md:right-[8.5%] md:top-[28%] md:z-20 md:mt-0 md:w-[215px] md:px-7 md:py-6 lg:right-[10.5%] lg:top-[28%] lg:min-h-[180px] lg:w-[232px] lg:px-7 lg:py-7"
          style={{
            background:
              "linear-gradient(145deg, rgba(37, 99, 235, 0.46) 0%, rgba(14, 65, 130, 0.8) 55%, rgba(7, 25, 56, 0.92) 100%)",
            borderColor: "rgba(96, 165, 250, 0.55)",
            backdropFilter: "blur(18px)",
            WebkitBackdropFilter: "blur(18px)",
            boxShadow:
              "inset 0 1px 0 rgba(191, 219, 254, 0.45), 0 24px 60px rgba(37, 99, 235, 0.28)",
          }}
        >
          <p
            className="text-[42px] font-semibold leading-[0.95] tracking-[-0.03em] text-white md:text-[48px] lg:text-[52px]"
            style={{
              fontFamily: "var(--font-display), system-ui, sans-serif",
            }}
          >
            2008
          </p>
          <p className="mt-3 text-[14px] font-normal leading-[1.35] text-white/90">
            Founded &amp;
            <br />
            ISO 9001:2015 Certified
          </p>
        </div>
      </div>
    </section>
  );
}
