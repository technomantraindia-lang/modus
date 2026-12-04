import Image from "next/image";

const OVERHAUL_CAPABILITIES = [
  "Cathodic Arc Coating",
  "Cubic-Boron Nitride Electroplating",
  "Chemical Cleaning & Coating Stripping",
  "Diffusion Coating",
  "Electrical Discharge Machining (EDM)",
  "Electron-Beam Physical Vapour Deposition",
  "Heat Treatment",
  "Laser Cladding & Laser Drilling",
  "Metallurgical Analysis",
  "NDT (FPI, X-Ray & Ultrasonic)",
  "Thermal Spray Coating",
  "Tungsten Inert Gas (TIG) Welding",
];

const STANDARDS = ["AS 9110", "ISO 9001:2015", "OHSAS 18001"];

export default function ServicesOverhaulSection() {
  return (
    <section
      id="overhaul"
      aria-labelledby="overhaul-heading"
      className="relative overflow-hidden rounded-[20px] border border-[#FBBF24]/28 px-5 py-14 text-[#F4F8FB] shadow-[0_26px_70px_rgba(6,21,36,0.2)] sm:px-8 sm:py-16 lg:px-[4.8%] lg:py-20"
      style={{
        background:
          "radial-gradient(ellipse 46% 62% at 88% 18%, rgba(251, 191, 36, 0.18) 0%, rgba(13, 49, 92, 0.42) 40%, transparent 74%), linear-gradient(135deg, #0D315C 0%, #061527 58%, #07192E 100%)",
      }}
    >
      <div className="mx-auto max-w-[1440px]">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Copy & Capabilities */}
          <div className="lg:col-span-7">
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="inline-flex items-center rounded-full border border-[#F59E0B]/60 bg-[#FBBF24] px-3.5 py-1 text-[12px] font-semibold tracking-[0.04em] text-[#061527] shadow-[0_4px_12px_rgba(251,191,36,0.25)]">
                GT / ST Overhaul
              </span>
              {STANDARDS.map((std) => (
                <span
                  key={std}
                  className="inline-flex items-center rounded-full border border-white/15 bg-white/[0.06] px-3 py-1 text-[11.5px] font-medium text-white/85"
                >
                  {std}
                </span>
              ))}
            </div>

            <h2
              id="overhaul-heading"
              className="mt-4 text-[30px] font-semibold leading-[1.12] tracking-[-0.03em] text-[#F4F8FB] sm:text-[38px] lg:text-[42px]"
              style={{
                fontFamily: "var(--font-display), system-ui, sans-serif",
              }}
            >
              Turbine &amp; Compressor{" "}
              <span className="text-[#FBBF24]">Airfoil Overhaul</span>
            </h2>

            <p className="mt-4 max-w-[640px] text-[15px] leading-[1.64] text-[#CBD5E1]">
              Center of excellence for comprehensive repair, advanced coating,
              and life-extension overhaul of Low Pressure Compressor (LPC), High
              Pressure Compressor (HPC), High Pressure Turbine (HPT), and Low
              Pressure Turbine (LPT) airfoils.
            </p>

            <h3 className="mt-8 text-[13px] font-semibold uppercase tracking-[0.12em] text-[#FBBF24]">
              Key Processes &amp; Capabilities
            </h3>

            <div className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
              {OVERHAUL_CAPABILITIES.map((capability) => (
                <div
                  key={capability}
                  className="flex items-center gap-2.5 rounded-[10px] border border-[#FBBF24]/20 bg-white/[0.04] px-3.5 py-2.5 text-[13px] text-[#E2E8F0]"
                >
                  <span
                    className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#FBBF24]"
                    aria-hidden="true"
                  />
                  <span>{capability}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Right Image Card */}
          <div className="lg:col-span-5">
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[18px] border border-[#FBBF24]/30 bg-[#061527] shadow-[0_24px_60px_rgba(0,0,0,0.45)]">
              <Image
                src="/images/service-overhaul.jpg"
                alt="Gas and steam turbine rotor overhaul and blade refurbishment"
                fill
                sizes="(max-width: 1024px) 100vw, 40vw"
                className="object-cover object-center"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
