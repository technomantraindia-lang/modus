const CORE_VALUES = [
  {
    number: "01",
    title: "Integrity",
    description:
      "Uncompromising adherence to engineering ethics, certified metallurgy, and full traceability across every component we machine or supply.",
  },
  {
    number: "02",
    title: "Transparency",
    description:
      "Clear inspection reports, open technical communication, and realistic delivery timelines from initial RFQ through final dispatch.",
  },
  {
    number: "03",
    title: "Accountability",
    description:
      "End-to-end ownership of dimensional accuracy, OEM tolerance compliance, and responsive after-sales field engineering support.",
  },
  {
    number: "04",
    title: "Teamwork",
    description:
      "Seamless collaboration between shop-floor machinists, CMM metrologists, and on-site turbine MRO specialists across 21+ locations.",
  },
  {
    number: "05",
    title: "Integration",
    description:
      "Combining reverse engineering, 5-axis CNC fabrication, and global spare-parts sourcing under one unified quality management system.",
  },
  {
    number: "06",
    title: "Honesty",
    description:
      "Straightforward technical assessments and reliable turnaround commitments built for long-term industrial partnerships.",
  },
];

export default function AboutValuesSection() {
  return (
    <section
      id="values"
      aria-labelledby="core-values-heading"
      className="py-14 sm:py-16 lg:py-20"
    >
      <div className="mx-auto max-w-[1440px] px-2 sm:px-4 lg:px-6">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-center lg:gap-10">
          <div className="lg:col-span-5">
            <div className="flex items-center gap-3.5">
              <span className="inline-flex items-center rounded-full border border-[#F59E0B]/50 bg-[#FBBF24] px-4 py-1 text-[12px] font-semibold text-[#061527] shadow-[0_4px_12px_rgba(251,191,36,0.22)]">
                Our Core Values
              </span>
              <span
                className="h-[1.5px] w-10 bg-[#F59E0B]"
                aria-hidden="true"
              />
            </div>

            <h2
              id="core-values-heading"
              className="mt-4 text-[30px] font-semibold leading-[1.12] tracking-[-0.03em] text-[#0A1E33] sm:text-[38px] lg:text-[42px]"
              style={{
                fontFamily: "var(--font-display), system-ui, sans-serif",
              }}
            >
              Innovation in{" "}
              <span className="text-[#B45309]">Action</span>
            </h2>
          </div>

          <p className="text-[17px] leading-[1.65] text-[#475569] sm:text-[18.5px] lg:col-span-7">
            We believe in service and expect the same from our staff. We try to
            analyze your requirement first and depending on that we state clearly
            how long the project will take to complete. We do not love to
            compromise on quality.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {CORE_VALUES.map((item) => (
            <div
              key={item.number}
              className="flex flex-col justify-between rounded-[18px] border border-[#0B3B68]/10 bg-white p-6 shadow-[0_14px_35px_rgba(6,21,36,0.05)] transition-all duration-200 hover:-translate-y-1 hover:border-[#FBBF24]"
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded-[10px] border border-[#F59E0B]/40 bg-[#FBBF24] text-[12px] font-bold text-[#061527] shadow-sm">
                    {item.number}
                  </span>
                </div>
                <h3
                  className="mt-4 text-[19px] font-semibold tracking-[-0.02em] text-[#0A1E33]"
                  style={{
                    fontFamily: "var(--font-display), system-ui, sans-serif",
                  }}
                >
                  {item.title}
                </h3>
                <p className="mt-2 text-[13.5px] leading-[1.6] text-[#475569]">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
