import Image from "next/image";

const LEADERSHIP_TEAM = [
  {
    name: "Mr. Binda Jain",
    region: "India",
    role: "Managing Director — Turbine & Rotating Equipment Business",
    image: "/images/leader-binda-jain.png",
  },
  {
    name: "Sanjay Kumar",
    region: "India",
    role: "Managing Director — Masters in Marketing",
    image: "/images/leader-sanjay-kumar.png",
  },
  {
    name: "Kevin Singh",
    region: "USA",
    role: "Managing Director — Mechanical Engineer",
    image: "/images/leader-kevin-singh.png",
  },
  {
    name: "Naj",
    region: "Middle East",
    role: "Sales Manager & Working Partner — Instrumentation Engineering",
    image: "/images/leader-naj.png",
  },
];

export default function AboutLeadershipSection() {
  return (
    <section
      id="leadership"
      aria-labelledby="leadership-heading"
      className="pb-14 pt-2 sm:pb-16 lg:pb-20"
    >
      <div className="mx-auto max-w-[1440px] px-2 sm:px-4 lg:px-6">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-center lg:gap-10">
          <div className="lg:col-span-5">
            <div className="flex items-center gap-3.5">
              <span className="inline-flex items-center rounded-full border border-[#F59E0B]/50 bg-[#FBBF24] px-4 py-1 text-[12px] font-semibold text-[#061527] shadow-[0_4px_12px_rgba(251,191,36,0.22)]">
                Leadership Team
              </span>
              <span
                className="h-[1.5px] w-10 bg-[#F59E0B]"
                aria-hidden="true"
              />
            </div>

            <h2
              id="leadership-heading"
              className="mt-4 text-[30px] font-semibold leading-[1.12] tracking-[-0.03em] text-[#0A1E33] sm:text-[38px] lg:text-[42px]"
              style={{
                fontFamily: "var(--font-display), system-ui, sans-serif",
              }}
            >
              Global Engineering{" "}
              <span className="text-[#B45309]">Leadership</span>
            </h2>
          </div>

          <p className="text-[17px] leading-[1.65] text-[#475569] sm:text-[18.5px] lg:col-span-7">
            Regional directors across India, the United States, and the Middle
            East coordinating precision manufacturing and on-site turbine MRO.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {LEADERSHIP_TEAM.map((leader) => (
            <div
              key={leader.name}
              className="group overflow-hidden rounded-[18px] border border-[#0B3B68]/10 bg-white shadow-[0_16px_40px_rgba(6,21,36,0.06)] transition-all duration-200 hover:-translate-y-1 hover:border-[#FBBF24]"
            >
              <div className="relative aspect-[3/4] w-full overflow-hidden bg-gradient-to-b from-[#0D315C] to-[#061527]">
                <Image
                  src={leader.image}
                  alt={`${leader.name} — ${leader.role} (${leader.region})`}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  className="object-cover object-top transition-transform duration-300 group-hover:scale-[1.03]"
                />
                <span className="absolute right-3 top-3 rounded-full border border-[#F59E0B]/60 bg-[#FBBF24] px-3 py-1 text-[11px] font-semibold tracking-[0.04em] text-[#061527] shadow-sm">
                  {leader.region}
                </span>
              </div>

              <div className="p-5">
                <h3
                  className="text-[18px] font-semibold tracking-[-0.02em] text-[#0A1E33]"
                  style={{
                    fontFamily: "var(--font-display), system-ui, sans-serif",
                  }}
                >
                  {leader.name}
                </h3>
                <p className="mt-1 text-[13px] font-medium text-[#B45309]">
                  {leader.role}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
