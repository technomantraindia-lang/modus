import Image from "next/image";

function TargetBullseyeIcon() {
  return (
    <svg
      viewBox="0 0 28 28"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-7 w-7 shrink-0 text-[#FBBF24]"
      aria-hidden="true"
    >
      <circle cx="14" cy="14" r="10.5" />
      <circle cx="14" cy="14" r="6" />
      <circle cx="14" cy="14" r="1.8" fill="currentColor" stroke="none" />
      <path d="M19.5 8.5 24 4" />
      <path d="M21 4h3v3" />
    </svg>
  );
}

function IsoCertificateCard() {
  return (
    <div className="relative mx-auto w-full max-w-[340px] overflow-hidden rounded-[14px] border border-white/15 bg-white shadow-[0_26px_60px_rgba(0,0,0,0.52)]">
      <Image
        src="/images/iso-certificate.jpg"
        alt="ISO 9001:2015 Certificate of Registration for Modus Turbo Machineering Pvt Ltd (Certificate No: 230422083201QRA)"
        width={736}
        height={1040}
        className="h-auto w-full object-contain"
      />
    </div>
  );
}

export default function AboutQualitySection() {
  return (
    <section
      id="quality"
      aria-labelledby="quality-heading"
      className="relative mb-12 overflow-hidden rounded-[20px] border border-[#FBBF24]/28 px-5 py-12 text-[#F4F8FB] shadow-[0_26px_70px_rgba(6,21,36,0.2)] sm:px-8 sm:py-14 lg:mb-16 lg:px-[4.8%] lg:py-16"
      style={{
        background:
          "radial-gradient(ellipse 38% 68% at 16% 50%, rgba(251, 191, 36, 0.2) 0%, rgba(13, 49, 92, 0.45) 40%, transparent 76%), linear-gradient(125deg, #0D315C 0%, #061527 55%, #07192E 100%)",
      }}
    >
      <div className="mx-auto max-w-[1440px]">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-10">
          {/* Left Column — ISO 9001:2015 Certificate */}
          <div className="lg:col-span-4">
            <IsoCertificateCard />
          </div>

          {/* Right Column — Quality Standards & CMM Inspection */}
          <div className="relative lg:col-span-8 lg:border-l lg:border-white/[0.1] lg:pl-10">
            <span className="inline-flex items-center rounded-full border border-[#F59E0B]/60 bg-[#FBBF24] px-4 py-1 text-[12px] font-semibold tracking-[0.02em] text-[#061527] shadow-[0_4px_12px_rgba(251,191,36,0.25)]">
              Quality &amp; Certification
            </span>

            <h2
              id="quality-heading"
              className="mt-4 text-[30px] font-semibold leading-[1.12] tracking-[-0.03em] text-[#F4F8FB] sm:text-[40px] xl:text-[44px]"
              style={{
                fontFamily: "var(--font-display), system-ui, sans-serif",
              }}
            >
              ISO 9001:2015 Certification
              <br />
              &amp; <span className="text-[#FBBF24]">Quality Standards.</span>
            </h2>

            <p className="mt-4 max-w-[660px] text-[15px] leading-[1.62] text-[#CBD5E1] sm:text-[15.5px]">
              Our Quality Management System is certified to ISO 9001:2015,
              reflecting our commitment to consistent quality, process control,
              and customer satisfaction.
            </p>

            {/* Bottom CMM Inspection Row */}
            <div className="mt-8 grid grid-cols-1 items-center gap-6 sm:grid-cols-12">
              <div className="relative h-[165px] overflow-hidden rounded-[14px] border border-[#FBBF24]/30 bg-[#061527] sm:col-span-5">
                <Image
                  src="/images/about-cnc-machining.jpg"
                  alt="Coordinate Measuring Machine precision probe inspecting cylindrical turbine housing"
                  fill
                  sizes="(max-width: 640px) 100vw, 240px"
                  className="object-cover object-center"
                />
                <span className="absolute right-3 top-3 rounded-full bg-[#2563EB] px-3 py-1 text-[11px] font-semibold tracking-[0.04em] text-white shadow-md">
                  CMM
                </span>
              </div>

              <div className="sm:col-span-7">
                <div className="flex items-start gap-3.5">
                  <TargetBullseyeIcon />
                  <div>
                    <h3
                      className="text-[17px] font-semibold tracking-[-0.015em] text-[#F4F8FB]"
                      style={{
                        fontFamily: "var(--font-display), system-ui, sans-serif",
                      }}
                    >
                      CMM Inspection Commitment
                    </h3>
                    <p className="mt-2 text-[14px] leading-[1.6] text-[#CBD5E1]">
                      Every critical component is verified on our Coordinate
                      Measuring Machine (CMM) to ensure precise dimensions,
                      tight tolerances, and reliable performance.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
