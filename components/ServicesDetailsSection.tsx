import Image from "next/image";

const COMMISSIONING_STEPS = [
  "Powering up panels & Balance of Plant (BOP) function checks",
  "Logic command, sequence verification & sensor/actuator health checks",
  "Liquid fuel VFD panel HMI configuration & fire-suppression integration",
  "Dry cranking, leak detection & controlled unit start-up validation",
];

const BOILER_BENEFITS = [
  "Extend boiler & pressure-part operational lifespan",
  "Prevent hazardous failures, leaks & unplanned breakdowns",
  "Maintain OEM warranty validity & regulatory safety compliance",
  "Improve thermal energy efficiency and plant reliability",
];

const CNC_CAPABILITIES = [
  "High-accuracy 3-Axis, 4-Axis & 5-Axis CNC turning, milling & grinding",
  "Consistent repeatability for tight-tolerance turbine & valve parts",
  "CMM metrology verification across metals & industrial alloys",
];

const AVIATION_SUPPLY = [
  {
    title: "Airframe Parts",
    detail: "Structural components, landing gear items, flight controls & cabin hardware.",
  },
  {
    title: "Engine & APU Parts",
    detail: "LRUs, accessories, filters, seals & overhaul-related components.",
  },
  {
    title: "Avionics & Electrical",
    detail: "Instruments, sensors, wiring, lighting & cockpit systems.",
  },
  {
    title: "Rotables & Repair Management",
    detail: "Exchange, loan & repair coordination for key fleet components.",
  },
  {
    title: "Consumables & Chemicals",
    detail: "Fasteners, seals, lubricants, paints & approved maintenance materials.",
  },
  {
    title: "Inventory & AOG Logistics",
    detail: "24/7 AOG dispatch, forecasting, safety stock & export/customs coordination.",
  },
];

export default function ServicesDetailsSection() {
  return (
    <div className="space-y-10 py-12 sm:space-y-14 sm:py-16 lg:py-20">
      {/* GT / ST Erection & Commissioning */}
      <section
        id="erection-commissioning"
        aria-labelledby="erection-commissioning-heading"
        className="mx-auto max-w-[1440px] px-2 sm:px-4 lg:px-6"
      >
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          {/* GT / ST Erection */}
          <div className="flex flex-col justify-between rounded-[20px] border border-[#0B3B68]/10 bg-white p-6 shadow-[0_18px_45px_rgba(6,21,36,0.06)] transition-colors hover:border-[#FBBF24] sm:p-8">
            <div>
              <div className="relative mb-6 h-[220px] w-full overflow-hidden rounded-[14px] bg-[#061527]">
                <Image
                  src="/images/service-erection.jpg"
                  alt="Steam and hydro turbine erection service"
                  fill
                  sizes="(max-width: 1024px) 100vw, 45vw"
                  className="object-cover object-center"
                />
              </div>

              <span className="inline-flex items-center rounded-full bg-[#FBBF24] px-3 py-0.5 text-[11px] font-semibold uppercase tracking-[0.08em] text-[#061527]">
                Field Execution
              </span>
              <h2
                id="erection-commissioning-heading"
                className="mt-3 text-[26px] font-semibold tracking-[-0.025em] text-[#0A1E33] sm:text-[30px]"
                style={{
                  fontFamily: "var(--font-display), system-ui, sans-serif",
                }}
              >
                GT / ST Erection Services
              </h2>
              <p className="mt-3 text-[14.5px] leading-[1.64] text-[#475569]">
                Dedicated field engineering teams executing turnkey erection and
                precision alignment using certified tooling within strict
                shutdown schedules.
              </p>

              <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="rounded-[14px] border border-[#0B3B68]/10 bg-[#F4F7FA] p-4">
                  <h3 className="text-[15px] font-semibold text-[#0A1E33]">
                    Steam Turbine Erection
                  </h3>
                  <p className="mt-1.5 text-[13px] leading-[1.55] text-[#475569]">
                    Casing installation, rotor alignment, and auxiliary piping
                    executed with strict dimensional reliability.
                  </p>
                </div>
                <div className="rounded-[14px] border border-[#0B3B68]/10 bg-[#F4F7FA] p-4">
                  <h3 className="text-[15px] font-semibold text-[#0A1E33]">
                    Hydro Turbine Erection
                  </h3>
                  <p className="mt-1.5 text-[13px] leading-[1.55] text-[#475569]">
                    Supervised installation and mechanical verification using
                    high-grade precision alignment instruments.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* GT / ST Commissioning */}
          <div className="flex flex-col justify-between rounded-[20px] border border-[#0B3B68]/10 bg-white p-6 shadow-[0_18px_45px_rgba(6,21,36,0.06)] transition-colors hover:border-[#FBBF24] sm:p-8">
            <div>
              <div className="relative mb-6 h-[220px] w-full overflow-hidden rounded-[14px] bg-[#061527]">
                <Image
                  src="/images/service-commissioning.jpg"
                  alt="Gas and steam turbine commissioning and control panel testing"
                  fill
                  sizes="(max-width: 1024px) 100vw, 45vw"
                  className="object-cover object-center"
                />
              </div>

              <span className="inline-flex items-center rounded-full bg-[#FBBF24] px-3 py-0.5 text-[11px] font-semibold uppercase tracking-[0.08em] text-[#061527]">
                Pre-Startup &amp; Testing
              </span>
              <h2
                className="mt-3 text-[26px] font-semibold tracking-[-0.025em] text-[#0A1E33] sm:text-[30px]"
                style={{
                  fontFamily: "var(--font-display), system-ui, sans-serif",
                }}
              >
                GT / ST Commissioning
              </h2>
              <p className="mt-3 text-[14.5px] leading-[1.64] text-[#475569]">
                Systematic electrical, instrumentation, and balance-of-plant
                verification ensuring safe, fault-free turbine synchronization.
              </p>

              <ul className="mt-5 space-y-2.5">
                {COMMISSIONING_STEPS.map((step) => (
                  <li
                    key={step}
                    className="flex items-start gap-2.5 text-[13.5px] leading-[1.55] text-[#475569]"
                  >
                    <span
                      className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#F59E0B]"
                      aria-hidden="true"
                    />
                    <span>{step}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Boiler Maintenance & Precision CNC Machining */}
      <section
        id="boiler-machining"
        aria-labelledby="boiler-machining-heading"
        className="mx-auto max-w-[1440px] px-2 sm:px-4 lg:px-6"
      >
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          {/* Boiler Maintenance */}
          <div className="flex flex-col justify-between rounded-[20px] border border-[#0B3B68]/10 bg-white p-6 shadow-[0_18px_45px_rgba(6,21,36,0.06)] transition-colors hover:border-[#FBBF24] sm:p-8">
            <div>
              <div className="relative mb-6 h-[220px] w-full overflow-hidden rounded-[14px] bg-[#061527]">
                <Image
                  src="/images/service-boiler.jpg"
                  alt="Industrial boiler repair and maintenance specialists"
                  fill
                  sizes="(max-width: 1024px) 100vw, 45vw"
                  className="object-cover object-center"
                />
              </div>

              <span className="inline-flex items-center rounded-full bg-[#FBBF24] px-3 py-0.5 text-[11px] font-semibold uppercase tracking-[0.08em] text-[#061527]">
                Thermal Systems
              </span>
              <h2
                id="boiler-machining-heading"
                className="mt-3 text-[26px] font-semibold tracking-[-0.025em] text-[#0A1E33] sm:text-[30px]"
                style={{
                  fontFamily: "var(--font-display), system-ui, sans-serif",
                }}
              >
                Boiler Repair &amp; Maintenance
              </h2>
              <p className="mt-3 text-[14.5px] leading-[1.64] text-[#475569]">
                Rapid fault diagnosis, pressure-part repair, and preventive
                maintenance for commercial and industrial boiler installations.
              </p>

              <ul className="mt-5 space-y-2.5">
                {BOILER_BENEFITS.map((benefit) => (
                  <li
                    key={benefit}
                    className="flex items-start gap-2.5 text-[13.5px] leading-[1.55] text-[#475569]"
                  >
                    <span
                      className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#F59E0B]"
                      aria-hidden="true"
                    />
                    <span>{benefit}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Precision CNC Machining */}
          <div className="flex flex-col justify-between rounded-[20px] border border-[#0B3B68]/10 bg-white p-6 shadow-[0_18px_45px_rgba(6,21,36,0.06)] transition-colors hover:border-[#FBBF24] sm:p-8">
            <div>
              <div className="relative mb-6 h-[220px] w-full overflow-hidden rounded-[14px] bg-[#061527]">
                <Image
                  src="/images/service-cnc.jpg"
                  alt="Precision multi-axis CNC machining workshop"
                  fill
                  sizes="(max-width: 1024px) 100vw, 45vw"
                  className="object-cover object-center"
                />
              </div>

              <span className="inline-flex items-center rounded-full bg-[#FBBF24] px-3 py-0.5 text-[11px] font-semibold uppercase tracking-[0.08em] text-[#061527]">
                Workshop Fabrication
              </span>
              <h2
                className="mt-3 text-[26px] font-semibold tracking-[-0.025em] text-[#0A1E33] sm:text-[30px]"
                style={{
                  fontFamily: "var(--font-display), system-ui, sans-serif",
                }}
              >
                Precision CNC Machining
              </h2>
              <p className="mt-3 text-[14.5px] leading-[1.64] text-[#475569]">
                Computer Numerical Controlled (CNC) turning, milling, and
                grinding transforming raw industrial alloys into exact-fit
                critical spare parts.
              </p>

              <ul className="mt-5 space-y-2.5">
                {CNC_CAPABILITIES.map((cap) => (
                  <li
                    key={cap}
                    className="flex items-start gap-2.5 text-[13.5px] leading-[1.55] text-[#475569]"
                  >
                    <span
                      className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#F59E0B]"
                      aria-hidden="true"
                    />
                    <span>{cap}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Aviation Spare Parts Solutions */}
      <section
        id="aviation-spare"
        aria-labelledby="aviation-spare-heading"
        className="mx-auto max-w-[1440px] px-2 sm:px-4 lg:px-6"
      >
        <div className="rounded-[20px] border border-[#0B3B68]/10 bg-white p-6 shadow-[0_18px_45px_rgba(6,21,36,0.06)] transition-colors hover:border-[#FBBF24] sm:p-8 lg:p-10">
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <div className="relative h-[260px] w-full overflow-hidden rounded-[16px] bg-[#061527] sm:h-[310px]">
                <Image
                  src="/images/industries/sector-03-aerospace.jpg"
                  alt="Certified commercial and rotary aviation spare parts and engine support"
                  fill
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover object-center"
                />
                <span className="absolute left-3 top-3 rounded-full border border-[#F59E0B]/60 bg-[#FBBF24] px-3 py-1 text-[11px] font-bold uppercase tracking-[0.06em] text-[#061527]">
                  DGCA · EASA · FAA
                </span>
              </div>
            </div>

            <div className="lg:col-span-7">
              <span className="inline-flex items-center rounded-full bg-[#FBBF24] px-3.5 py-0.5 text-[11px] font-semibold uppercase tracking-[0.08em] text-[#061527]">
                Aviation Spare Parts Solutions
              </span>
              <h2
                id="aviation-spare-heading"
                className="mt-3 text-[26px] font-semibold tracking-[-0.025em] text-[#0A1E33] sm:text-[32px]"
                style={{
                  fontFamily: "var(--font-display), system-ui, sans-serif",
                }}
              >
                Certified Aircraft Components &amp;{" "}
                <span className="text-[#B45309]">24/7 AOG Support</span>
              </h2>
              <p className="mt-3 text-[14.5px] leading-[1.64] text-[#475569]">
                Reliable sourcing, stocking, and global delivery of certified
                OEM and approved aftermarket aircraft parts with full
                traceability for commercial, business, and rotary fleets.
              </p>

              <div className="mt-6 grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
                {AVIATION_SUPPLY.map((item) => (
                  <div
                    key={item.title}
                    className="rounded-[12px] border border-[#0B3B68]/10 bg-[#F4F7FA] p-3.5"
                  >
                    <h3 className="text-[13.5px] font-semibold text-[#0A1E33]">
                      {item.title}
                    </h3>
                    <p className="mt-1 text-[12px] leading-[1.5] text-[#475569]">
                      {item.detail}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
