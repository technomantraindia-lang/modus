import Image from "next/image";
import Link from "next/link";
import { Lora } from "next/font/google";

const editorialSerif = Lora({
  subsets: ["latin"],
  weight: ["400", "500"],
  style: ["normal", "italic"],
  variable: "--font-footer-serif",
  display: "swap",
});

const NAV_LINKS = [
  { label: "Home", href: "/", isRoute: true },
  { label: "About Us", href: "/about", isRoute: true },
  { label: "Services", href: "/services", isRoute: true },
  { label: "All Spare Parts", href: "/products", isRoute: true },
  { label: "Contact Us", href: "/contact", isRoute: true },
];

function MapPinIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="mt-0.5 h-4 w-4 shrink-0 text-[#FFD100]"
      aria-hidden="true"
    >
      <path d="M12 21s7-6.2 7-11.5a7 7 0 1 0-14 0C5 14.8 12 21 12 21Z" />
      <circle cx="12" cy="9.5" r="2.5" />
    </svg>
  );
}

function PhoneIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="mt-0.5 h-4 w-4 shrink-0 text-[#FFD100]"
      aria-hidden="true"
    >
      <rect x="6" y="2" width="12" height="20" rx="2.5" />
      <line x1="10" y1="18" x2="14" y2="18" />
    </svg>
  );
}

function MailIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="mt-0.5 h-4 w-4 shrink-0 text-[#FFD100]"
      aria-hidden="true"
    >
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="m3 7 9 6 9-6" />
    </svg>
  );
}

function TurbineBlueprintWatermark() {
  return (
    <svg
      viewBox="0 0 420 420"
      fill="none"
      className="pointer-events-none absolute -right-24 -top-24 h-[420px] w-[420px] opacity-[0.06] sm:h-[520px] sm:w-[520px]"
      aria-hidden="true"
    >
      <circle cx="210" cy="210" r="196" stroke="#FFD100" strokeWidth="1" strokeDasharray="4 6" />
      <circle cx="210" cy="210" r="154" stroke="#FFD100" strokeWidth="1" />
      <circle cx="210" cy="210" r="110" stroke="#FFD100" strokeWidth="1" strokeDasharray="3 5" />
      <circle cx="210" cy="210" r="64" stroke="#FFD100" strokeWidth="1" />
      <path
        d="M210 14v392M14 210h392M71 71l278 278M349 71 71 349"
        stroke="#FFD100"
        strokeWidth="0.75"
      />
    </svg>
  );
}

export default function FooterSection() {
  return (
    <footer
      aria-label="Site Footer"
      className={`${editorialSerif.variable} mt-4 w-full`}
    >
      <div
        className="relative mx-auto w-full overflow-hidden rounded-[20px] border border-[#FFD100]/30 px-[4.8%] pb-8 pt-12 text-[#F8FAFC] shadow-[0_26px_70px_rgba(0,0,0,0.28)] sm:pb-10 sm:pt-14 lg:pt-16"
        style={{
          background:
            "radial-gradient(ellipse 46% 58% at 10% 8%, rgba(255, 209, 0, 0.14) 0%, transparent 72%), radial-gradient(ellipse 42% 52% at 92% 92%, rgba(251, 191, 36, 0.08) 0%, transparent 70%), linear-gradient(145deg, #13161C 0%, #090B0E 58%, #07080A 100%)",
          boxShadow:
            "inset 0 1px 0 rgba(255, 209, 0, 0.14), 0 26px 70px rgba(0, 0, 0, 0.28)",
        }}
      >
        <TurbineBlueprintWatermark />

        {/* Upper Brand + Columns Grid */}
        <div className="relative z-10 grid grid-cols-1 gap-10 border-b border-white/[0.08] pb-10 lg:grid-cols-12 lg:gap-10 lg:pb-12">
          {/* Left Identity & Information Column */}
          <div className="lg:col-span-4">
            <div className="flex flex-wrap items-center gap-4">
              <Link href="/" className="inline-flex items-center">
                <Image
                  src="/images/modus-logo.png"
                  alt="Modus Turbo Machineering Pvt. Ltd."
                  width={300}
                  height={96}
                  className="h-16 w-auto object-contain sm:h-20"
                />
              </Link>
              <span className="text-[11.5px] font-medium tracking-[0.04em] text-[#FFD100]">
                ISO 9001:2015 Certified
              </span>
            </div>

            <p className="mt-5 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#FFD100]">
              Information
            </p>
            <p className="mt-2.5 max-w-[380px] text-[14px] leading-[1.7] text-[#E2E8F0]">
              We successfully cope with tasks of varying complexity, provide
              long-term guarantees and regularly master new technologies.
            </p>

            <div className="mt-5 inline-flex items-center gap-2 rounded-full border border-[#FFD100]/35 bg-[#FFD100]/10 px-3.5 py-1.5 text-[11px] font-medium tracking-[0.04em] text-[#FDE68A]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#FFD100]" />
              <span>Est. 2008 · Vadodara &amp; Orlando</span>
            </div>
          </div>

          {/* Right Columns: Navigation + India + USA */}
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-12 lg:col-span-8">
            <div className="sm:col-span-3">
              <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#FFD100]">
                Navigation
              </p>
              <ul className="mt-4 space-y-2.5 text-[13.5px] text-[#CBD5E1]">
                {NAV_LINKS.map((item) => (
                  <li key={item.label}>
                    <Link
                      href={item.href}
                      className="transition-colors duration-200 hover:text-[#FFD100]"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact - INDIA */}
            <div className="sm:col-span-5">
              <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#FFD100]">
                Contact - INDIA
              </p>
              <div className="mt-4 space-y-3.5 text-[13px] leading-[1.6] text-[#E2E8F0]">
                <div className="flex items-start gap-3">
                  <MapPinIcon />
                  <p>
                    324 - Orchid plaza, Sama Savli road, B/H MC donald, Gujarat,
                    Vadodara, India - 390024.
                  </p>
                </div>

                <div className="flex items-start gap-3">
                  <PhoneIcon />
                  <div className="space-y-1.5">
                    <p>
                      <a
                        href="tel:+919825382130"
                        className="font-medium text-white transition-colors hover:text-[#FFD100]"
                      >
                        +91 982 538 2130
                      </a>{" "}
                      <span className="block text-[12px] text-[#94A3B8]">
                        (For GT &amp; ST Area)
                      </span>
                    </p>
                    <p>
                      <a
                        href="tel:+919825111894"
                        className="font-medium text-white transition-colors hover:text-[#FFD100]"
                      >
                        +91 982 511 1894
                      </a>{" "}
                      <span className="block text-[12px] text-[#94A3B8]">
                        (For Instrumentation)
                      </span>
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <MailIcon />
                  <div className="flex flex-col space-y-1">
                    <a
                      href="mailto:info@modusmachineering.net"
                      className="text-white transition-colors hover:text-[#FFD100]"
                    >
                      info@modusmachineering.net
                    </a>
                    <a
                      href="mailto:binda@modusmachineering.net"
                      className="text-white transition-colors hover:text-[#FFD100]"
                    >
                      binda@modusmachineering.net
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Contact - USA */}
            <div className="sm:col-span-4">
              <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#FFD100]">
                Contact - USA
              </p>
              <div className="mt-4 space-y-3.5 text-[13px] leading-[1.6] text-[#E2E8F0]">
                <div className="flex items-start gap-3">
                  <MapPinIcon />
                  <p>
                    13574 Village park Dr, Suite 145, Orlando, Florida, USA.
                  </p>
                </div>

                <div className="flex items-start gap-3">
                  <PhoneIcon />
                  <p>
                    <a
                      href="tel:+14077779618"
                      className="font-medium text-white transition-colors hover:text-[#FFD100]"
                    >
                      +1 407-777-9618
                    </a>{" "}
                    <span className="block text-[12px] text-[#94A3B8]">
                      (For GT &amp; ST Area)
                    </span>
                  </p>
                </div>

                <div className="flex items-start gap-3">
                  <MailIcon />
                  <a
                    href="mailto:info@modusmachineering.net"
                    className="text-white transition-colors hover:text-[#FFD100]"
                  >
                    info@modusmachineering.net
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Monumental Architectural Wordmark Stage */}
        <div
          aria-hidden="true"
          className="relative z-10 overflow-hidden py-4 text-center sm:py-6"
        >
          <p
            className="select-none bg-gradient-to-b from-[#FFD100]/26 via-[#FBBF24]/10 to-transparent bg-clip-text text-[clamp(2.4rem,9.2vw,8.6rem)] font-semibold uppercase leading-[0.88] tracking-[-0.03em] text-transparent"
            style={{
              fontFamily: "var(--font-display), system-ui, sans-serif",
            }}
          >
            MODUS
          </p>
        </div>

        {/* Bottom Copyright & Back-to-Top Row */}
        <div className="relative z-10 flex flex-col items-start justify-between gap-4 border-t border-white/[0.08] pt-6 text-[12px] text-[#94A3B8] sm:flex-row sm:items-center">
          <p>Modus Engineering Company © 2012 All rights reserved.</p>

          <div className="flex flex-wrap items-center gap-4 sm:gap-6">
            <span>Oil &amp; Gas · Power Gen · Aerospace · Marine · Defence</span>
            <a
              href="#"
              className="inline-flex items-center gap-1.5 rounded-full border border-[#FFD100]/45 bg-[#FFD100] px-3.5 py-1.5 text-[11.5px] font-semibold text-[#090B0E] transition-all hover:brightness-105"
            >
              <span>Top</span>
              <span aria-hidden="true">↑</span>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
