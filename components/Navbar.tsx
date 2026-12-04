import Image from "next/image";
import Link from "next/link";

export interface NavbarProps {
  active?: "home" | "about" | "services" | "products" | "contact";
  variant?: "hero" | "solid";
}

const BUTTON_GLASS_STYLE = {
  background:
    "var(--hm-btn-bg, linear-gradient(180deg, rgba(0, 150, 214, 0.24) 0%, rgba(7, 22, 38, 0.88) 54%, rgba(0, 150, 214, 0.16) 100%))",
  color: "var(--hm-btn-text, #F1F7FC)",
  borderColor: "var(--hm-btn-border, rgba(0, 150, 214, 0.6))",
  boxShadow:
    "var(--hm-btn-shadow, inset 0 1px 0 rgba(168, 226, 255, 0.26), 0 10px 26px rgba(0, 0, 0, 0.48))",
};

const SOLID_HEADER_STYLE = {
  background:
    "radial-gradient(ellipse 36% 140% at 8% 50%, #0D2D4D 0%, #071626 42%, #050A10 82%)",
};

function DiagonalArrowIcon({ className = "h-3.5 w-3.5" }) {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M4.5 11.5 11.5 4.5" />
      <path d="M6 4.5h5.5V10" />
    </svg>
  );
}

function QuoteAction({
  href,
  compact = false,
}: {
  href: string;
  compact?: boolean;
}) {
  return (
    <Link
      href={href}
      className={`inline-flex items-center gap-2 rounded-[10px] border border-[#0096D6]/60 font-medium text-[#F1F7FC] backdrop-blur-md transition-all duration-200 hover:-translate-y-0.5 hover:border-[#38BDF8] hover:brightness-110 ${
        compact ? "h-10 px-4 text-[13.5px]" : "h-[46px] px-6 text-[15px]"
      }`}
      style={BUTTON_GLASS_STYLE}
    >
      <span>Request a Quote</span>
      <DiagonalArrowIcon className={compact ? "h-3.5 w-3.5" : "h-4 w-4"} />
    </Link>
  );
}

export function Navbar({ active = "home", variant = "solid" }: NavbarProps) {
  const isHero = variant === "hero";

  const navLinks = [
    { label: "Home", href: "/", key: "home" as const },
    { label: "About Us", href: "/about", key: "about" as const },
    { label: "Services", href: "/services", key: "services" as const },
    { label: "Products", href: "/products", key: "products" as const },
    { label: "Contact Us", href: "/contact", key: "contact" as const },
  ];

  const quoteHref = "/contact#contact-form";

  const innerContent = (
    <div
      className={
        isHero
          ? "flex w-full flex-col gap-3 px-[4.8%] pt-6 sm:pt-7 md:flex-row md:items-center md:justify-between lg:pt-8"
          : "mx-auto flex w-full max-w-[1440px] flex-col gap-3 px-5 py-4 sm:px-8 md:flex-row md:items-center md:justify-between lg:px-[4.8%]"
      }
    >
      <div className="flex items-center justify-between md:flex-1">
        <Link
          href="/"
          className="inline-flex items-center transition-transform duration-200 hover:scale-[1.02]"
        >
          <Image
            src="/images/modus-logo.png"
            alt="Modus Turbo Machineering Pvt. Ltd."
            width={280}
            height={90}
            priority
            className="h-14 w-auto object-contain sm:h-16 md:h-[72px]"
          />
        </Link>

        <div className="md:hidden">
          <QuoteAction href={quoteHref} compact />
        </div>
      </div>

      <nav
        aria-label="Primary Navigation"
        className="flex flex-wrap items-center gap-x-6 gap-y-2 text-[14px] font-medium text-white/85 md:justify-center md:gap-9 md:text-[15.5px] lg:gap-11 lg:text-[16px]"
      >
        {navLinks.map((item) => {
          const isActive = item.key !== null && item.key === active;
          return (
            <Link
              key={item.label}
              href={item.href}
              className={`relative py-1 transition-colors duration-200 hover:text-white ${
                isActive
                  ? "font-semibold text-white after:absolute after:bottom-0 after:left-0 after:right-0 after:h-[2px] after:bg-[#FBBF24]"
                  : ""
              }`}
            >
              {item.label}
            </Link>
          );
        })}
      </nav>

      <div className="hidden md:flex md:flex-1 md:justify-end">
        <QuoteAction href={quoteHref} />
      </div>
    </div>
  );

  if (isHero) {
    return <header className="relative z-20 w-full">{innerContent}</header>;
  }

  return (
    <header
      className="sticky top-0 z-40 w-full border-b border-white/[0.08] shadow-[0_10px_30px_rgba(0,0,0,0.18)]"
      style={SOLID_HEADER_STYLE}
    >
      {innerContent}
    </header>
  );
}
