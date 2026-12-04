import { RevealOnScroll } from "@/components/RevealOnScroll";
import SpotlightTiltCard from "@/components/SpotlightTiltCard";

function FactoryCraneIcon() {
  return (
    <svg
      viewBox="0 0 28 28"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.65"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-7 w-7"
      aria-hidden="true"
    >
      <path d="M3.5 23.5h21" />
      <path d="M7.5 23.5V6.5h2.5v17" />
      <path d="M5 9.5h15.5l-3.5-3H7.5" />
      <path d="M18 9.5v4.5" />
      <path d="M16 14h4v3.5h-4z" />
      <path d="M12.5 23.5v-5.5l4-2.2v7.7" />
      <path d="M16.5 18l4-2.2v7.7" />
    </svg>
  );
}

function IndustriesSkylineIcon() {
  return (
    <svg
      viewBox="0 0 28 28"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.65"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-7 w-7"
      aria-hidden="true"
    >
      <path d="M3.5 23.5h21" />
      <path d="M5.5 23.5V12h5.5v11.5" />
      <path d="M11 23.5V6.5h6.5v17" />
      <path d="M17.5 23.5V10.5H23v13" />
      <path d="M13.5 10.5h1.5M13.5 14h1.5M13.5 17.5h1.5M7.8 15.5h1M7.8 18.8h1M19.8 14.5h1M19.8 18h1" />
    </svg>
  );
}

function CertifiedAwardIcon() {
  return (
    <svg
      viewBox="0 0 28 28"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.65"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-7 w-7"
      aria-hidden="true"
    >
      <path d="M6.5 4.5h15a1.5 1.5 0 0 1 1.5 1.5v16a1.5 1.5 0 0 1-1.5 1.5h-15A1.5 1.5 0 0 1 5 22V6a1.5 1.5 0 0 1 1.5-1.5Z" />
      <path d="M9.5 9.5h9M9.5 13h6" />
      <circle cx="17.5" cy="17.5" r="2.8" />
      <path d="m16.2 20-.7 3.5 2-1 2 1-.7-3.5" />
    </svg>
  );
}

const HOME_PILLARS = [
  {
    index: "01",
    title: "What We Do",
    description:
      "We are playing a vital role in the evolution of engineering solutions. For more than 20 years, our innovations in engineering products and services have positively impacted operations around the globe. Our products and services mainly include turbine blades, precision machining, gas turbine parts, steam turbine parts, and thermocouples for contracting boilers and turbines.",
    Icon: FactoryCraneIcon,
  },
  {
    index: "02",
    title: "Which Industries Do We Serve?",
    description:
      "Over the past decade, our company has served a multitude of large-scale industries across medicine, transport, aerospace, oil & gas, electronics, military & defence, and marine among others. We make an exemplary and standardized contribution in delivering reliable industrial, electrical, fabrication, commissioning, maintenance, erection, and overhauling services.",
    Icon: IndustriesSkylineIcon,
  },
  {
    index: "03",
    title: "Why Choose Us?",
    description:
      "Large-scale projects require significant investment in funds and time. Our manufacturing partnerships accurately understand thorough client requirements while maintaining strict confidentiality throughout collaboration. Our proficient teams possess deep know-how in assembly, integration, component testing, and repair facilities—delivering to ISO quality benchmarks.",
    Icon: CertifiedAwardIcon,
  },
];

export default function HomePillarsSection() {
  return (
    <section
      aria-label="What We Do, Industries Served, and Why Choose Us"
      className="py-12 sm:py-16 lg:py-20"
    >
      <div className="mx-auto max-w-[1440px] px-2 sm:px-4 lg:px-6">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3 lg:gap-7">
          {HOME_PILLARS.map(({ index, title, description, Icon }, idx) => (
            <RevealOnScroll
              key={index}
              delayMs={idx * 120}
              variant="up"
              className="flex"
            >
              <SpotlightTiltCard className="flex w-full flex-col rounded-[20px] border border-[#0B3B68]/10 bg-white p-7 shadow-[0_18px_45px_rgba(6,21,36,0.06)] hover:border-[#FBBF24] sm:p-8">
                <div className="relative z-20 flex items-center justify-between">
                  <div className="flex h-14 w-14 items-center justify-center rounded-[14px] border border-[#F59E0B]/40 bg-[#FBBF24] text-[#061527] shadow-[0_8px_20px_rgba(251,191,36,0.28)]">
                    <Icon />
                  </div>
                  <span className="rounded-full bg-[#FEF3C7] px-3 py-1 text-[12px] font-bold tracking-[0.12em] text-[#92400E]">
                    {index}
                  </span>
                </div>

                <h3
                  className="relative z-20 mt-6 text-[22px] font-semibold leading-snug tracking-[-0.02em] text-[#0A1E33]"
                  style={{
                    fontFamily: "var(--font-display), system-ui, sans-serif",
                  }}
                >
                  {title}
                </h3>

                <p className="relative z-20 mt-3.5 text-[14.5px] leading-[1.7] text-[#475569]">
                  {description}
                </p>
              </SpotlightTiltCard>
            </RevealOnScroll>
          ))}
        </div>
      </div>
    </section>
  );
}
