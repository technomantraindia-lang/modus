export default function ContactMapSection() {
  return (
    <section
      aria-labelledby="locations-map-heading"
      className="relative mb-12 overflow-hidden rounded-[20px] border border-[#FBBF24]/28 px-5 py-12 text-[#F4F8FB] shadow-[0_26px_70px_rgba(6,21,36,0.2)] sm:px-8 sm:py-14 lg:mb-16 lg:px-[4.8%] lg:py-16"
      style={{
        background:
          "radial-gradient(ellipse 46% 62% at 88% 18%, rgba(251, 191, 36, 0.18) 0%, rgba(13, 49, 92, 0.42) 40%, transparent 74%), linear-gradient(135deg, #0D315C 0%, #061527 58%, #07192E 100%)",
      }}
    >
      <div className="mx-auto max-w-[1440px]">
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <span className="inline-flex items-center rounded-full border border-[#F59E0B]/60 bg-[#FBBF24] px-3.5 py-1 text-[12px] font-semibold tracking-[0.04em] text-[#061527] shadow-[0_4px_12px_rgba(251,191,36,0.25)]">
              21+ Service Locations
            </span>
            <h2
              id="locations-map-heading"
              className="mt-4 text-[28px] font-semibold leading-[1.14] tracking-[-0.03em] text-[#F4F8FB] sm:text-[36px]"
              style={{
                fontFamily: "var(--font-display), system-ui, sans-serif",
              }}
            >
              Visit Our{" "}
              <span className="text-[#FBBF24]">Vadodara Headquarters</span>
            </h2>
            <p className="mt-4 text-[14.5px] leading-[1.64] text-[#CBD5E1]">
              Our engineering and manufacturing operations in Vadodara, Gujarat
              coordinate with regional offices in Orlando, USA and the Middle
              East to support shutdowns and urgent spare parts dispatch
              worldwide.
            </p>
            <div className="mt-6 flex flex-wrap gap-3 text-[13px] text-[#E2E8F0]">
              <span className="rounded-full border border-[#FBBF24]/30 bg-white/[0.06] px-3.5 py-1.5">
                Vadodara, India
              </span>
              <span className="rounded-full border border-[#FBBF24]/30 bg-white/[0.06] px-3.5 py-1.5">
                Orlando, Florida (USA)
              </span>
              <span className="rounded-full border border-[#FBBF24]/30 bg-white/[0.06] px-3.5 py-1.5">
                Middle East Desk
              </span>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="h-[300px] w-full overflow-hidden rounded-[16px] border border-[#FBBF24]/30 bg-[#061527] sm:h-[340px]">
              <iframe
                title="Modus Machineering Vadodara Office Location"
                src="https://www.google.com/maps?q=Orchid+Plaza+Sama+Savli+Road+Vadodara+390024&output=embed"
                className="h-full w-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
