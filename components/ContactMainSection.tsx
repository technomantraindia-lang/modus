"use client";

import { useState, type FormEvent } from "react";

const INQUIRY_TOPICS = [
  "Gas & Steam Turbine Spare Parts",
  "GT / ST Overhaul, Erection & Commissioning",
  "Precision CNC Machining",
  "Boiler Repair & Maintenance",
  "Instrumentation & Control Systems",
  "Used Turbines & Equipment",
];

function MapPinIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-5 w-5 shrink-0 text-[#B45309]"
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
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-5 w-5 shrink-0 text-[#B45309]"
      aria-hidden="true"
    >
      <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.4 2.1L8.1 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7A2 2 0 0 1 22 16.9Z" />
    </svg>
  );
}

function MailIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-5 w-5 shrink-0 text-[#B45309]"
      aria-hidden="true"
    >
      <rect x="2" y="4" width="20" height="16" rx="2.5" />
      <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
    </svg>
  );
}

export default function ContactMainSection() {
  const [formState, setFormState] = useState({
    name: "",
    mobile: "",
    email: "",
    topic: INQUIRY_TOPICS[0],
    subject: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitted(true);
  }

  function handleReset() {
    setFormState({
      name: "",
      mobile: "",
      email: "",
      topic: INQUIRY_TOPICS[0],
      subject: "",
      message: "",
    });
    setSubmitted(false);
  }

  return (
    <section
      id="contact-form"
      aria-labelledby="contact-form-heading"
      className="py-12 sm:py-16 lg:py-20"
    >
      <div className="mx-auto max-w-[1440px] px-2 sm:px-4 lg:px-6">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Left Column — Contact Form */}
          <div className="lg:col-span-7">
            <div className="rounded-[20px] border border-[#0B3B68]/10 bg-white p-6 shadow-[0_18px_45px_rgba(6,21,36,0.06)] sm:p-9">
              <div className="flex items-center gap-3.5">
                <span className="inline-flex items-center rounded-full border border-[#F59E0B]/50 bg-[#FBBF24] px-4 py-1 text-[12px] font-semibold text-[#061527] shadow-[0_4px_12px_rgba(251,191,36,0.22)]">
                  Get in Touch
                </span>
                <span
                  className="h-[1.5px] w-10 bg-[#F59E0B]"
                  aria-hidden="true"
                />
              </div>

              <h2
                id="contact-form-heading"
                className="mt-3 text-[28px] font-semibold leading-[1.15] tracking-[-0.03em] text-[#0A1E33] sm:text-[34px]"
                style={{
                  fontFamily: "var(--font-display), system-ui, sans-serif",
                }}
              >
                Send an Engineering{" "}
                <span className="text-[#B45309]">Inquiry</span>
              </h2>
              <p className="mt-2.5 text-[14.5px] leading-[1.6] text-[#475569]">
                Have questions or need a spare parts / MRO quotation? Fill out
                the form below and we will connect you with the right regional
                engineering specialist.
              </p>

              {submitted ? (
                <div className="mt-8 rounded-[16px] border border-[#F59E0B]/40 bg-[#FEF3C7]/60 p-6">
                  <h3
                    className="text-[20px] font-semibold text-[#0A1E33]"
                    style={{
                      fontFamily: "var(--font-display), system-ui, sans-serif",
                    }}
                  >
                    Inquiry Ready — Thank You, {formState.name || "Partner"}
                  </h3>
                  <p className="mt-2 text-[14px] leading-[1.6] text-[#475569]">
                    Your request regarding{" "}
                    <span className="font-semibold text-[#0A1E33]">
                      {formState.topic}
                    </span>{" "}
                    has been prepared. For immediate dispatch, you can also send
                    it directly via email or WhatsApp below:
                  </p>
                  <div className="mt-5 flex flex-wrap items-center gap-3">
                    <a
                      href={`mailto:info@modusmachineering.net?subject=${encodeURIComponent(
                        formState.subject || formState.topic
                      )}&body=${encodeURIComponent(
                        `Name: ${formState.name}\nMobile: ${formState.mobile}\nEmail: ${formState.email}\nTopic: ${formState.topic}\n\n${formState.message}`
                      )}`}
                      className="inline-flex h-11 items-center rounded-[10px] bg-[#061527] px-5 text-[13.5px] font-semibold text-white transition-colors hover:bg-[#0D315C]"
                    >
                      Open in Email Client
                    </a>
                    <button
                      type="button"
                      onClick={handleReset}
                      className="inline-flex h-11 cursor-pointer items-center rounded-[10px] border border-[#0B3B68]/15 px-5 text-[13.5px] font-medium text-[#0A1E33] hover:bg-[#F4F7FA]"
                    >
                      Send Another Message
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="mt-7 space-y-5">
                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block text-[13px] font-semibold text-[#0A1E33]"
                      >
                        Full Name *
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        required
                        value={formState.name}
                        onChange={(e) =>
                          setFormState((s) => ({ ...s, name: e.target.value }))
                        }
                        placeholder="Your full name"
                        className="mt-2 h-11 w-full rounded-[10px] border border-[#CBD5E1] bg-[#F8FAFC] px-4 text-[14px] text-[#0A1E33] placeholder:text-[#64748B] focus:border-[#F59E0B] focus:bg-white focus:outline-none"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="contact-mobile"
                        className="block text-[13px] font-semibold text-[#0A1E33]"
                      >
                        Mobile / Telephone *
                      </label>
                      <input
                        id="contact-mobile"
                        type="tel"
                        required
                        value={formState.mobile}
                        onChange={(e) =>
                          setFormState((s) => ({
                            ...s,
                            mobile: e.target.value,
                          }))
                        }
                        placeholder="+91 98253 82130"
                        className="mt-2 h-11 w-full rounded-[10px] border border-[#CBD5E1] bg-[#F8FAFC] px-4 text-[14px] text-[#0A1E33] placeholder:text-[#64748B] focus:border-[#F59E0B] focus:bg-white focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block text-[13px] font-semibold text-[#0A1E33]"
                      >
                        Email Address *
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        required
                        value={formState.email}
                        onChange={(e) =>
                          setFormState((s) => ({ ...s, email: e.target.value }))
                        }
                        placeholder="you@company.com"
                        className="mt-2 h-11 w-full rounded-[10px] border border-[#CBD5E1] bg-[#F8FAFC] px-4 text-[14px] text-[#0A1E33] placeholder:text-[#64748B] focus:border-[#F59E0B] focus:bg-white focus:outline-none"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="contact-topic"
                        className="block text-[13px] font-semibold text-[#0A1E33]"
                      >
                        Department / Service
                      </label>
                      <select
                        id="contact-topic"
                        value={formState.topic}
                        onChange={(e) =>
                          setFormState((s) => ({ ...s, topic: e.target.value }))
                        }
                        className="mt-2 h-11 w-full rounded-[10px] border border-[#CBD5E1] bg-[#F8FAFC] px-4 text-[14px] text-[#0A1E33] focus:border-[#F59E0B] focus:bg-white focus:outline-none"
                      >
                        {INQUIRY_TOPICS.map((topic) => (
                          <option key={topic} value={topic}>
                            {topic}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-subject"
                      className="block text-[13px] font-semibold text-[#0A1E33]"
                    >
                      Subject *
                    </label>
                    <input
                      id="contact-subject"
                      type="text"
                      required
                      value={formState.subject}
                      onChange={(e) =>
                        setFormState((s) => ({ ...s, subject: e.target.value }))
                      }
                      placeholder="Part number, turbine frame, or service requirement"
                      className="mt-2 h-11 w-full rounded-[10px] border border-[#CBD5E1] bg-[#F8FAFC] px-4 text-[14px] text-[#0A1E33] placeholder:text-[#64748B] focus:border-[#F59E0B] focus:bg-white focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block text-[13px] font-semibold text-[#0A1E33]"
                    >
                      Message *
                    </label>
                    <textarea
                      id="contact-message"
                      rows={4}
                      required
                      value={formState.message}
                      onChange={(e) =>
                        setFormState((s) => ({ ...s, message: e.target.value }))
                      }
                      placeholder="Share equipment details, OEM part numbers, quantities, or target shutdown dates..."
                      className="mt-2 w-full rounded-[10px] border border-[#CBD5E1] bg-[#F8FAFC] p-4 text-[14px] text-[#0A1E33] placeholder:text-[#64748B] focus:border-[#F59E0B] focus:bg-white focus:outline-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="btn-shimmer inline-flex h-12 cursor-pointer items-center gap-2.5 rounded-[10px] px-7 text-[14px] font-semibold text-[#061527] shadow-[0_10px_28px_rgba(251,191,36,0.34)] transition-all duration-200 hover:-translate-y-0.5 hover:brightness-105"
                    style={{
                      background:
                        "linear-gradient(135deg, #FCD34D 0%, #FBBF24 55%, #F59E0B 100%)",
                    }}
                  >
                    <span>Send Message</span>
                    <span aria-hidden="true">→</span>
                  </button>
                </form>
              )}
            </div>
          </div>

          {/* Right Column — India & USA Offices + Direct Emails */}
          <div className="flex flex-col gap-6 lg:col-span-5">
            {/* Contact — INDIA */}
            <div className="rounded-[20px] border border-[#0B3B68]/10 bg-white p-6 shadow-[0_18px_45px_rgba(6,21,36,0.06)] transition-colors hover:border-[#FBBF24] sm:p-7">
              <div className="flex items-center justify-between">
                <h3
                  className="text-[20px] font-semibold tracking-[-0.02em] text-[#0A1E33]"
                  style={{
                    fontFamily: "var(--font-display), system-ui, sans-serif",
                  }}
                >
                  Contact — India (HQ)
                </h3>
                <span className="rounded-full bg-[#FBBF24] px-3 py-1 text-[11.5px] font-semibold text-[#061527]">
                  Vadodara
                </span>
              </div>

              <div className="mt-5 space-y-4 text-[14px] leading-[1.6] text-[#475569]">
                <div className="flex items-start gap-3">
                  <MapPinIcon />
                  <p>
                    324 - Orchid Plaza, Sama Savli Road, B/H McDonald&apos;s,
                    Vadodara, Gujarat, India - 390024
                  </p>
                </div>

                <div className="flex items-start gap-3">
                  <PhoneIcon />
                  <div className="space-y-1">
                    <div>
                      <a
                        href="tel:+919825382130"
                        className="font-semibold text-[#0A1E33] hover:text-[#B45309]"
                      >
                        +91 982 538 2130
                      </a>{" "}
                      <span className="text-[12.5px] text-[#64748B]">
                        (For GT &amp; ST Area)
                      </span>
                    </div>
                    <div>
                      <a
                        href="tel:+919825111894"
                        className="font-semibold text-[#0A1E33] hover:text-[#B45309]"
                      >
                        +91 982 511 1894
                      </a>{" "}
                      <span className="text-[12.5px] text-[#64748B]">
                        (For Instrumentation)
                      </span>
                    </div>
                    <div>
                      <a
                        href="tel:02654600104"
                        className="font-medium text-[#0A1E33] hover:text-[#B45309]"
                      >
                        0265-4600104
                      </a>{" "}
                      <span className="text-[12.5px] text-[#64748B]">
                        (Office Landline)
                      </span>
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <MailIcon />
                  <div className="space-y-1">
                    <div>
                      <a
                        href="mailto:info@modusmachineering.net"
                        className="font-medium text-[#0A1E33] hover:text-[#B45309]"
                      >
                        info@modusmachineering.net
                      </a>
                    </div>
                    <div>
                      <a
                        href="mailto:binda@modusmachineering.net"
                        className="font-medium text-[#0A1E33] hover:text-[#B45309]"
                      >
                        binda@modusmachineering.net
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Contact — USA */}
            <div className="rounded-[20px] border border-[#0B3B68]/10 bg-white p-6 shadow-[0_18px_45px_rgba(6,21,36,0.06)] transition-colors hover:border-[#FBBF24] sm:p-7">
              <div className="flex items-center justify-between">
                <h3
                  className="text-[20px] font-semibold tracking-[-0.02em] text-[#0A1E33]"
                  style={{
                    fontFamily: "var(--font-display), system-ui, sans-serif",
                  }}
                >
                  Contact — USA
                </h3>
                <span className="rounded-full bg-[#FBBF24] px-3 py-1 text-[11.5px] font-semibold text-[#061527]">
                  Orlando, FL
                </span>
              </div>

              <div className="mt-5 space-y-4 text-[14px] leading-[1.6] text-[#475569]">
                <div className="flex items-start gap-3">
                  <MapPinIcon />
                  <p>13574 Village Park Dr, Suite 145, Orlando, Florida, USA</p>
                </div>

                <div className="flex items-start gap-3">
                  <PhoneIcon />
                  <div>
                    <a
                      href="tel:+14077779618"
                      className="font-semibold text-[#0A1E33] hover:text-[#B45309]"
                    >
                      +1 407-777-9618
                    </a>{" "}
                    <span className="text-[12.5px] text-[#64748B]">
                      (For GT &amp; ST Area)
                    </span>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <MailIcon />
                  <a
                    href="mailto:info@modusmachineering.net"
                    className="font-medium text-[#0A1E33] hover:text-[#B45309]"
                  >
                    info@modusmachineering.net
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
