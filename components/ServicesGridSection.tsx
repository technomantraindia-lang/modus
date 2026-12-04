import Image from "next/image";
import Link from "next/link";
import { SERVICE_DIVISIONS } from "@/lib/services-data";

export default function ServicesGridSection() {
  return (
    <section
      id="overview"
      aria-labelledby="services-overview-heading"
      className="py-12 sm:py-16 lg:py-20"
    >
      <div className="mx-auto max-w-[1440px] px-2 sm:px-4 lg:px-6">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-center lg:gap-10">
          <div className="lg:col-span-5">
            <div className="flex items-center gap-3.5">
              <span className="inline-flex items-center rounded-full border border-[#F59E0B]/50 bg-[#FBBF24] px-4 py-1 text-[12px] font-semibold text-[#061527] shadow-[0_4px_12px_rgba(251,191,36,0.22)]">
                Service Portfolio
              </span>
              <span
                className="h-[1.5px] w-10 bg-[#F59E0B]"
                aria-hidden="true"
              />
            </div>

            <h2
              id="services-overview-heading"
              className="mt-4 text-[30px] font-semibold leading-[1.12] tracking-[-0.03em] text-[#0A1E33] sm:text-[38px] lg:text-[42px]"
              style={{
                fontFamily: "var(--font-display), system-ui, sans-serif",
              }}
            >
              Specialized <span className="text-[#B45309]">Engineering</span>{" "}
              Capabilities
            </h2>
          </div>

          <p className="text-[17px] leading-[1.65] text-[#475569] sm:text-[18.5px] lg:col-span-7">
            Hover over any capability card to preview its scope, or click{" "}
            <span className="font-semibold text-[#0A1E33]">More Details</span>{" "}
            to open the dedicated engineering specification page.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICE_DIVISIONS.map((service) => (
            <div
              key={service.slug}
              className="relative sm:h-[385px]"
            >
              <article className="group flex flex-col overflow-hidden rounded-[22px] border border-[#0B3B68]/12 bg-white shadow-[0_16px_40px_rgba(6,21,36,0.06)] transition-all duration-300 hover:border-[#FBBF24] hover:bg-[#061527] hover:shadow-[0_28px_70px_rgba(6,21,39,0.38)] sm:absolute sm:inset-x-0 sm:top-0 sm:min-h-[385px] sm:hover:z-30 sm:hover:-translate-y-1.5">
                {/* Top Image */}
                <div className="relative h-[185px] w-full shrink-0 overflow-hidden bg-[#061527]">
                  <Image
                    src={service.image}
                    alt={service.title}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover object-center transition-transform duration-500 group-hover:scale-105"
                  />
                  <div
                    className="absolute inset-0 bg-gradient-to-t from-[#061527]/85 via-[#061527]/20 to-transparent"
                    aria-hidden="true"
                  />

                  <div className="absolute left-3.5 right-3.5 top-3.5 flex items-center justify-between gap-2">
                    <span className="rounded-full border border-[#F59E0B]/60 bg-[#FBBF24] px-3 py-0.5 text-[11px] font-bold text-[#061527] shadow-sm">
                      {service.tag}
                    </span>
                    <span className="rounded-full border border-white/20 bg-[#061527]/75 px-3 py-0.5 text-[11px] font-medium text-[#F4F8FB] backdrop-blur-sm">
                      {service.category}
                    </span>
                  </div>

                  <div className="absolute bottom-3 left-3.5 right-3.5 flex flex-wrap gap-1.5">
                    {service.standards.slice(0, 2).map((std) => (
                      <span
                        key={std}
                        className="rounded-md bg-white/15 px-2 py-0.5 text-[10.5px] font-medium text-white backdrop-blur-sm"
                      >
                        {std}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Card Body */}
                <div className="flex flex-1 flex-col justify-between p-5">
                  <div>
                    <h3
                      className="text-[18.5px] font-semibold leading-snug tracking-[-0.02em] text-[#0A1E33] transition-colors duration-300 group-hover:text-[#FBBF24]"
                      style={{
                        fontFamily:
                          "var(--font-display), system-ui, sans-serif",
                      }}
                    >
                      {service.title}
                    </h3>

                    <p className="mt-1.5 line-clamp-2 text-[13.5px] leading-[1.55] text-[#475569] transition-colors duration-300 group-hover:line-clamp-none group-hover:text-[#CBD5E1]">
                      {service.description}
                    </p>

                    {/* Opens smoothly on hover without pushing other rows */}
                    <div className="grid grid-rows-[0fr] opacity-0 transition-all duration-300 ease-out group-hover:mt-3.5 group-hover:grid-rows-[1fr] group-hover:opacity-100">
                      <div className="overflow-hidden">
                        <div className="rounded-[14px] border border-[#FBBF24]/25 bg-white/[0.06] p-3.5">
                          <p className="text-[10.5px] font-semibold uppercase tracking-[0.12em] text-[#FBBF24]">
                            Key Scope Included
                          </p>
                          <ul className="mt-2 space-y-1.5">
                            {service.hoverHighlights.map((item) => (
                              <li
                                key={item}
                                className="flex items-start gap-2 text-[12.5px] leading-snug text-[#E2E8F0]"
                              >
                                <span
                                  className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#FBBF24]"
                                  aria-hidden="true"
                                />
                                <span>{item}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Action Row */}
                  <div className="mt-4 flex items-center justify-between gap-3 border-t border-[#0B3B68]/10 pt-3.5 transition-colors duration-300 group-hover:border-white/15">
                    <Link
                      href={`/services/${service.slug}`}
                      className="inline-flex items-center gap-2 rounded-full border border-[#F59E0B]/40 bg-[#FEF3C7] px-4 py-1.5 text-[12.5px] font-semibold text-[#061527] transition-all duration-200 hover:scale-[1.02] group-hover:border-[#FBBF24] group-hover:bg-[#FBBF24] group-hover:shadow-[0_6px_18px_rgba(251,191,36,0.3)]"
                    >
                      More Details
                      <span aria-hidden="true">→</span>
                    </Link>

                    <a
                      href={service.sectionHref}
                      className="text-[12px] font-medium text-[#64748B] transition-colors hover:text-[#0A1E33] group-hover:text-[#94A3B8] group-hover:hover:text-[#FBBF24]"
                    >
                      Section ↓
                    </a>
                  </div>
                </div>
              </article>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
