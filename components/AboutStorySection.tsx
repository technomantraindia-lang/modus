import Image from "next/image";

function PrecisionGearIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-6 w-6 shrink-0"
      aria-hidden="true"
    >
      <path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z" />
      <circle cx="12" cy="12" r="3" />
    </svg>
  );
}

function TurbineImpellerIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-6 w-6 shrink-0"
      aria-hidden="true"
    >
      <circle cx="12" cy="12" r="9.2" />
      <circle cx="12" cy="12" r="2.2" />
      <path d="M12 2.8v7M12 14.2v7M2.8 12h7M14.2 12h7M5.5 5.5l4.9 4.9M13.6 13.6l4.9 4.9M18.5 5.5l-4.9 4.9M10.4 13.6l-4.9 4.9" />
    </svg>
  );
}

function StackedLayersIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-6 w-6 shrink-0"
      aria-hidden="true"
    >
      <path d="m12 3 9 4.5-9 4.5-9-4.5L12 3Z" />
      <path d="m3 12 9 4.5 9-4.5" />
      <path d="m3 16.5 9 4.5 9-4.5" />
    </svg>
  );
}

function ShieldCheckIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-5 w-5"
      aria-hidden="true"
    >
      <path d="M12 2.5 19.5 5.8v5.7c0 4.9-3.2 9.1-7.5 10.5-4.3-1.4-7.5-5.6-7.5-10.5V5.8L12 2.5Z" />
      <path d="m9 12.2 2.1 2.1 4.1-4.3" />
    </svg>
  );
}

function HazardTriangleIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-5 w-5"
      aria-hidden="true"
    >
      <path d="m10.3 3.9-7.6 13.2A1.9 1.9 0 0 0 4.3 20h15.4a1.9 1.9 0 0 0 1.6-2.9L13.7 3.9a1.9 1.9 0 0 0-3.4 0Z" />
      <path d="M12 9.2v4.3" />
      <circle cx="12" cy="16.6" r="0.7" fill="currentColor" stroke="none" />
    </svg>
  );
}

function HardHatIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-5 w-5"
      aria-hidden="true"
    >
      <path d="M4 15.5a8 8 0 0 1 16 0" />
      <path d="M10 15.5V7.5a2 2 0 0 1 4 0v8" />
      <path d="M2.5 15.5h19" />
      <path d="M4.5 15.5v2a1.5 1.5 0 0 0 1.5 1.5h12a1.5 1.5 0 0 0 1.5-1.5v-2" />
    </svg>
  );
}

function LightningBoltIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-5 w-5"
      aria-hidden="true"
    >
      <path d="M13 2.5 4.8 13.3h6.4L10 21.5l9.2-11.2h-6.4L13 2.5Z" />
    </svg>
  );
}

const CAPABILITY_PILLARS = [
  {
    titleTop: "Precision",
    titleBottom: "Machining",
    Icon: PrecisionGearIcon,
  },
  {
    titleTop: "Boiler &",
    titleBottom: "Turbine MRO",
    Icon: TurbineImpellerIcon,
  },
  {
    titleTop: "Critical",
    titleBottom: "Spare Parts",
    Icon: StackedLayersIcon,
  },
];

const KEY_BENEFITS = [
  {
    title: "Warranty Validity",
    description:
      "Maintain OEM warranty through high-precision, compliant parts.",
    Icon: ShieldCheckIcon,
  },
  {
    title: "Hazard Prevention",
    description:
      "Reduce risk of unplanned failures and critical breakdowns.",
    Icon: HazardTriangleIcon,
  },
  {
    title: "Safety Compliance",
    description:
      "Meet industry safety and regulatory standards with confidence.",
    Icon: HardHatIcon,
  },
  {
    title: "Energy Reliability",
    description:
      "Ensure consistent, efficient and long-term plant performance.",
    Icon: LightningBoltIcon,
  },
];

export default function AboutStorySection() {
  return (
    <section
      id="story"
      aria-labelledby="who-we-are-heading"
      className="py-10 sm:py-14 lg:py-16"
    >
      <div className="mx-auto max-w-[1440px] px-2 sm:px-4 lg:px-6">
        <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12 lg:gap-8 xl:gap-10">
          {/* Left Column — Who We Are */}
          <div className="flex flex-col justify-center lg:col-span-5">
            <div className="flex items-center gap-3.5">
              <span className="inline-flex items-center rounded-full border border-[#F59E0B]/50 bg-[#FBBF24] px-4 py-1 text-[12px] font-semibold text-[#061527] shadow-[0_4px_12px_rgba(251,191,36,0.22)]">
                Who We Are
              </span>
              <span
                className="h-[1.5px] w-10 bg-[#F59E0B]"
                aria-hidden="true"
              />
            </div>

            <h2
              id="who-we-are-heading"
              className="mt-4 text-[32px] font-semibold leading-[1.12] tracking-[-0.03em] text-[#0A1E33] sm:text-[40px] xl:text-[44px]"
              style={{
                fontFamily: "var(--font-display), system-ui, sans-serif",
              }}
            >
              A Precision Engineering
              <br />
              Partner for{" "}
              <span className="text-[#B45309]">Critical Industries</span>.
            </h2>

            <p className="mt-5 max-w-[495px] text-[15px] leading-[1.68] text-[#475569] sm:text-[15.5px]">
              Modus Machineering Pvt Ltd is an engineering company specializing
              in tight-tolerance precision machining, boiler &amp; turbine MRO,
              and high-quality spare parts for mission-critical operations
              across power, oil &amp; gas, and process industries.
            </p>

            {/* 3 Capability Pillars */}
            <div className="mt-8 flex flex-wrap items-center gap-y-4 sm:flex-nowrap">
              {CAPABILITY_PILLARS.map(
                ({ titleTop, titleBottom, Icon }, index) => (
                  <div
                    key={titleTop}
                    className={`flex items-center gap-3 ${
                      index > 0
                        ? "border-l border-[#061527]/15 pl-4 sm:pl-5"
                        : ""
                    } ${index < CAPABILITY_PILLARS.length - 1 ? "pr-4 sm:pr-5" : ""}`}
                  >
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[10px] bg-[#FBBF24] text-[#061527] shadow-sm">
                      <Icon />
                    </div>
                    <div className="text-[13px] font-semibold leading-[1.25] text-[#0A1E33]">
                      <div>{titleTop}</div>
                      <div>{titleBottom}</div>
                    </div>
                  </div>
                )
              )}
            </div>
          </div>

          {/* Center Column — CNC Machining Photo Card */}
          <div className="lg:col-span-3">
            <div className="relative h-[360px] w-full overflow-hidden rounded-[22px] border border-[#0B3B68]/15 bg-[#061527] shadow-[0_22px_55px_rgba(6,21,36,0.16)] sm:h-[420px] lg:h-full lg:min-h-[430px]">
              <Image
                src="/images/about-cnc-machining.jpg"
                alt="Precision CNC machining spindle boring a stainless steel turbine flange"
                fill
                sizes="(max-width: 1024px) 100vw, 28vw"
                className="object-cover object-center"
              />
            </div>
          </div>

          {/* Right Column — Our Key Benefits Card */}
          <div className="lg:col-span-4">
            <div className="flex h-full flex-col justify-between rounded-[22px] border border-[#0B3B68]/10 bg-white p-6 shadow-[0_22px_55px_rgba(6,21,36,0.06)] sm:p-7">
              <div className="flex items-center gap-3.5 pb-4">
                <h3 className="text-[18px] font-bold tracking-[-0.015em] text-[#0A1E33]">
                  Our Key Benefits
                </h3>
                <span
                  className="h-[1.5px] w-8 bg-[#F59E0B]"
                  aria-hidden="true"
                />
              </div>

              <div className="flex flex-1 flex-col justify-between divide-y divide-[#061527]/10">
                {KEY_BENEFITS.map(({ title, description, Icon }) => (
                  <div
                    key={title}
                    className="flex items-start gap-4 py-4 first:pt-2 last:pb-1"
                  >
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-[12px] border border-[#F59E0B]/40 bg-[#FBBF24] text-[#061527] shadow-[0_6px_16px_rgba(251,191,36,0.26)]">
                      <Icon />
                    </div>
                    <div className="min-w-0">
                      <h4 className="text-[15px] font-bold leading-snug text-[#0A1E33]">
                        {title}
                      </h4>
                      <p className="mt-1 text-[13px] leading-[1.52] text-[#475569]">
                        {description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
