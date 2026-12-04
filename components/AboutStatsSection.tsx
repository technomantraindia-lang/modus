function GearIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-7 w-7 shrink-0"
      aria-hidden="true"
    >
      <path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z" />
      <circle cx="12" cy="12" r="3.2" />
    </svg>
  );
}

function SpecialistsIcon() {
  return (
    <svg
      viewBox="0 0 38 36"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-7 w-7 shrink-0"
      aria-hidden="true"
    >
      <circle cx="19" cy="12" r="3.6" />
      <path d="M12.5 26.5c0-3.6 2.9-6.2 6.5-6.2s6.5 2.6 6.5 6.2" />
      <circle cx="9.2" cy="14.2" r="2.8" />
      <path d="M4 25.5c0-2.7 2.1-4.8 5.2-4.8 1.2 0 2.3.3 3.1.9" />
      <circle cx="28.8" cy="14.2" r="2.8" />
      <path d="M34 25.5c0-2.7-2.1-4.8-5.2-4.8-1.2 0-2.3.3-3.1.9" />
    </svg>
  );
}

function LocationPinIcon() {
  return (
    <svg
      viewBox="0 0 36 36"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-7 w-7 shrink-0"
      aria-hidden="true"
    >
      <path d="M18 31.5s9.5-8.4 9.5-16.2a9.5 9.5 0 1 0-19 0C8.5 23.1 18 31.5 18 31.5Z" />
      <circle cx="18" cy="15.2" r="3.6" />
    </svg>
  );
}

function SparePartsBoxIcon() {
  return (
    <svg
      viewBox="0 0 36 36"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-7 w-7 shrink-0"
      aria-hidden="true"
    >
      <path d="M18 4.5 30 11v14l-12 6.5L6 25V11L18 4.5Z" />
      <path d="M6 11l12 6.5L30 11" />
      <path d="M18 17.5v14" />
      <path d="M12.2 7.7 24 14.2" />
    </svg>
  );
}

const STATS = [
  {
    value: "20+",
    label: "Years of Experience",
    Icon: GearIcon,
  },
  {
    value: "300+",
    label: "Engineering Specialists",
    Icon: SpecialistsIcon,
  },
  {
    value: "21+",
    label: "Service Locations",
    Icon: LocationPinIcon,
  },
  {
    value: "66,970+",
    label: "Verified Spare Parts",
    Icon: SparePartsBoxIcon,
  },
];

export default function AboutStatsSection() {
  return (
    <section
      aria-label="Key Company Metrics"
      className="relative py-10 sm:py-12 lg:py-14"
    >
      <div className="mx-auto max-w-[1440px]">
        <div className="rounded-[20px] border border-[#0B3B68]/10 bg-white px-6 py-8 shadow-[0_18px_45px_rgba(6,21,36,0.06)] sm:px-10 sm:py-9 lg:px-8 lg:py-10">
          <div className="grid grid-cols-1 gap-y-8 sm:grid-cols-2 sm:gap-x-8 lg:grid-cols-4 lg:gap-0">
            {STATS.map(({ value, label, Icon }, index) => (
              <div
                key={label}
                className="relative flex items-center justify-start gap-5 sm:justify-center lg:px-6"
              >
                {/* Vertical Hairline Divider between columns on desktop */}
                {index > 0 && (
                  <span
                    className="pointer-events-none absolute bottom-1 left-0 top-1 hidden w-[1px] bg-[#061527]/10 lg:block"
                    aria-hidden="true"
                  />
                )}

                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-[14px] border border-[#F59E0B]/40 bg-[#FBBF24] text-[#061527] shadow-[0_8px_20px_rgba(251,191,36,0.26)]">
                  <Icon />
                </div>

                <div className="flex flex-col">
                  <span
                    className="text-[34px] font-bold leading-none tracking-[-0.03em] text-[#061527] sm:text-[38px] lg:text-[42px]"
                    style={{
                      fontFamily: "var(--font-display), system-ui, sans-serif",
                    }}
                  >
                    {value}
                  </span>
                  <span className="mt-2 text-[13px] font-medium tracking-[0.005em] text-[#475569] sm:text-[13.5px]">
                    {label}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
