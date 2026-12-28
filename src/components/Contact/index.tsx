"use client";
import { useEffect, useRef, useState } from "react";
import {
  RiArrowDownSLine,
  RiArrowLeftLine,
  RiArrowRightLine,
  RiCheckLine,
  RiFileCopyLine,
} from "react-icons/ri";
import Reveal from "../Shared/Reveal";
import { catalog } from "../Header/catalog";

const serviceOptions = catalog.map((group) => group.title);

const budgetOptions = [
  "Under $2,500",
  "$2,500 – $5,000",
  "$5,000 – $10,000",
  "$10,000 – $25,000",
  "$25,000+",
  "Not finalized yet",
] as const;

const companySizeOptions = [
  "1–10 employees",
  "11–50 employees",
  "51–200 employees",
  "201–500 employees",
  "500+ employees",
] as const;

const steps = [
  {
    number: "1",
    title: "Contact Us",
    body: "Fill out our brief contact form, and we'll be in touch with you soon to learn more about your business.",
  },
  {
    number: "2",
    title: "Launch Targeted Campaigns",
    body: "Our digital marketing experts will work closely with you to implement data-driven strategies that drive business growth.",
  },
  {
    number: "3",
    title: "Achieve Lasting Growth",
    body: "Solidify your digital presence, expand your brand reach and see outstanding results month-over-month.",
  },
] as const;

const fieldClass =
  "mt-0! w-full rounded-lg! border-slate-200! bg-white! px-3.5! py-3! text-sm! font-medium! text-slate-900 placeholder:text-slate-400 focus:border-primary! focus:outline-none focus:ring-2 focus:ring-orange-100 transition";

export default function Contact() {
  const [selectedServices, setSelectedServices] = useState<string[]>([]);
  const [serviceError, setServiceError] = useState(false);
  const [brief, setBrief] = useState("");
  const [copied, setCopied] = useState(false);
  const websiteRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const website = new URLSearchParams(window.location.search).get("website");
    if (website && websiteRef.current && !websiteRef.current.value) {
      websiteRef.current.value = website;
    }
  }, []);

  function toggleService(service: string) {
    setBrief("");
    setServiceError(false);
    setSelectedServices((prev) =>
      prev.includes(service)
        ? prev.filter((item) => item !== service)
        : [...prev, service],
    );
  }

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (selectedServices.length === 0) {
      setServiceError(true);
      return;
    }
    const formData = new FormData(e.currentTarget);
    const firstName = String(formData.get("FirstName") ?? "").trim();
    const lastName = String(formData.get("LastName") ?? "").trim();
    const phone = String(formData.get("Phone") ?? "").trim();

    const lines = [
      `Name: ${firstName} ${lastName}`.trim(),
      `Company/Organization: ${String(formData.get("Company") ?? "").trim()}`,
      `Website: ${String(formData.get("Website") ?? "").trim() || "Not provided"}`,
      `Email: ${String(formData.get("Email") ?? "").trim()}`,
      `Phone: ${phone || "Not provided"}`,
      `Services Needed: ${selectedServices.join(", ")}`,
      `Monthly Marketing Budget: ${String(formData.get("Budget") ?? "").trim()}`,
      `Company Size: ${String(formData.get("CompanySize") ?? "").trim()}`,
      `How they heard about Bayshore: ${String(formData.get("Source") ?? "").trim() || "Not provided"}`,
      `Consent to notifications: ${formData.get("Consent") ? "Yes" : "No"}`,
      `About their business:\n${String(formData.get("Business") ?? "").trim() || "Not provided"}`,
    ];

    setBrief(lines.join("\n"));
    setCopied(false);
  }

  async function copyBrief() {
    if (!brief) return;
    try {
      await navigator.clipboard.writeText(brief);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  }

  return (
    <section className="relative overflow-hidden bg-[#19152b] text-white py-12 lg:py-18">
      {/* Subtle organic brand-colored corner shapes */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-32 -top-28 size-[420px] rounded-full bg-primary/15 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 -bottom-36 size-[460px] rounded-full bg-primary/20 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-12 -bottom-24 size-72 rounded-full border border-primary/25 bg-primary/10"
      />

      <div className="wrap relative z-10">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Left Column: Crisp White Form Card */}
          <Reveal direction="left" className="lg:col-span-6">
            <form
              onChange={() => setBrief("")}
              onSubmit={handleSubmit}
              className="rounded-[28px] bg-white p-6 sm:p-9 text-slate-900 shadow-[0_24px_60px_-15px_rgba(0,0,0,0.45)] ring-1 ring-white/20"
            >
              <h1 className="text-3xl sm:text-[36px] font-black tracking-tight text-[#df4504] leading-tight">
                Experience Real Results
              </h1>
              <p className="mt-1.5 mb-6 text-sm font-medium text-slate-700">
                Partner with Bayshore Communication and scale your business.
              </p>

              <div className="space-y-3.5">
                {/* Row 1: First & Last Name */}
                <div className="grid sm:grid-cols-2 gap-3.5">
                  <input
                    name="FirstName"
                    required
                    autoComplete="given-name"
                    aria-label="First Name"
                    placeholder="First Name*"
                    className={fieldClass}
                  />
                  <input
                    name="LastName"
                    required
                    autoComplete="family-name"
                    aria-label="Last Name"
                    placeholder="Last Name*"
                    className={fieldClass}
                  />
                </div>

                {/* Row 2: Company & Website */}
                <div className="grid sm:grid-cols-2 gap-3.5">
                  <input
                    name="Company"
                    required
                    autoComplete="organization"
                    aria-label="Company or Organization"
                    placeholder="Company/Organization*"
                    className={fieldClass}
                  />
                  <input
                    ref={websiteRef}
                    name="Website"
                    type="text"
                    aria-label="Website"
                    placeholder="Website"
                    className={fieldClass}
                  />
                </div>

                {/* Row 3: Email & Phone with country code */}
                <div className="grid sm:grid-cols-2 gap-3.5">
                  <input
                    name="Email"
                    type="email"
                    required
                    autoComplete="email"
                    aria-label="Email Address"
                    placeholder="Email Address*"
                    className={fieldClass}
                  />
                  <input
                    name="Phone"
                    type="tel"
                    autoComplete="tel"
                    aria-label="Phone Number"
                    placeholder="Phone Number"
                    className={fieldClass}
                  />
                </div>

                {/* Row 4: Monthly Marketing Budget & Company Size */}
                <div className="grid sm:grid-cols-2 gap-3.5">
                  <div className="relative">
                    <select
                      name="Budget"
                      required
                      defaultValue=""
                      aria-label="Monthly Marketing Budget"
                      className="w-full appearance-none rounded-lg border border-slate-200 bg-white pl-3.5 pr-9 py-3 text-sm font-medium text-slate-700 focus:border-primary focus:outline-none focus:ring-2 focus:ring-orange-100 transition cursor-pointer"
                    >
                      <option value="" disabled>
                        Monthly Marketing Budget*
                      </option>
                      {budgetOptions.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                    <RiArrowDownSLine
                      size={17}
                      aria-hidden="true"
                      className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-slate-400"
                    />
                  </div>

                  <div className="relative">
                    <select
                      name="CompanySize"
                      required
                      defaultValue=""
                      aria-label="Company Size"
                      className="w-full appearance-none rounded-lg border border-slate-200 bg-white pl-3.5 pr-9 py-3 text-sm font-medium text-slate-700 focus:border-primary focus:outline-none focus:ring-2 focus:ring-orange-100 transition cursor-pointer"
                    >
                      <option value="" disabled>
                        Company Size*
                      </option>
                      {companySizeOptions.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                    <RiArrowDownSLine
                      size={17}
                      aria-hidden="true"
                      className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-slate-400"
                    />
                  </div>
                </div>

                {/* Row 5: Services Needed */}
                <fieldset className="pt-1">
                  <legend className="mb-2 text-xs font-extrabold uppercase tracking-wider text-slate-700">
                    Services You Need <span className="text-[#df4504]">*</span>
                  </legend>
                  <div className="flex flex-wrap gap-2">
                    {serviceOptions.map((service) => {
                      const active = selectedServices.includes(service);
                      return (
                        <button
                          key={service}
                          type="button"
                          aria-pressed={active}
                          onClick={() => toggleService(service)}
                          className={`inline-flex items-center gap-1.5 rounded-full border px-3.5 py-2 text-xs font-bold transition cursor-pointer ${active
                              ? "border-[#df4504] bg-orange-50 text-[#df4504] shadow-xs"
                              : "border-slate-200 bg-slate-50/70 text-slate-700 hover:border-orange-300 hover:bg-orange-50/50 hover:text-orange-800"
                            }`}
                        >
                          {active && (
                            <RiCheckLine size={14} className="text-[#df4504]" />
                          )}
                          {service}
                        </button>
                      );
                    })}
                  </div>
                  {serviceError && (
                    <p className="mt-2 text-xs font-bold text-red-600">
                      Please select at least one service.
                    </p>
                  )}
                </fieldset>

                {/* Row 6: How did you hear about Bayshore? */}
                <input
                  name="Source"
                  type="text"
                  aria-label="How did you hear about Bayshore?"
                  placeholder="How did you hear about Bayshore?"
                  className={fieldClass}
                />

                {/* Row 6: Tell us about your business */}
                <textarea
                  name="Business"
                  rows={3}
                  aria-label="Tell us about your business"
                  placeholder="Tell us about your business"
                  className={`${fieldClass} resize-y`}
                />

                {/* Row 7: Consent Checkbox */}
                <label className="flex items-start gap-2.5 pt-1 text-xs font-medium text-slate-700 cursor-pointer">
                  <input
                    type="checkbox"
                    name="Consent"
                    value="Yes"
                    className="mt-0.5! size-4! shrink-0 rounded border-slate-300 accent-[#df4504] cursor-pointer"
                  />
                  <span>
                    I consent to receive notifications and promotional messages
                  </span>
                </label>

                {/* Submit / Ready Brief */}
                {brief ? (
                  <div className="mt-3 rounded-2xl border border-orange-200 bg-orange-50/70 p-4 space-y-3">
                    <div className="flex items-center justify-between gap-2">
                      <p className="text-sm font-extrabold text-slate-900">
                        Your proposal brief is ready
                      </p>
                      <button
                        type="button"
                        onClick={copyBrief}
                        className="inline-flex items-center gap-1.5 rounded-lg border border-orange-200 bg-white px-3 py-1.5 text-xs font-bold text-slate-700 hover:border-primary hover:text-orange-800 cursor-pointer transition"
                      >
                        {copied ? (
                          <RiCheckLine size={13} />
                        ) : (
                          <RiFileCopyLine size={13} />
                        )}
                        {copied ? "Copied" : "Copy brief"}
                      </button>
                    </div>
                    <textarea
                      aria-label="Proposal brief"
                      readOnly
                      rows={5}
                      onFocus={(e) => e.target.select()}
                      value={brief}
                      className="mt-0! w-full rounded-xl! border-orange-200! bg-white! px-3! py-2.5! text-xs! font-mono text-slate-700"
                    />
                    <a
                      href={
                        "mailto:info@bayshorecommunication.com?subject=Free%20Proposal%20Request&body=" +
                        encodeURIComponent(brief)
                      }
                      className="flex w-full items-center justify-center gap-2 rounded-full bg-[#df4504] py-3.5 px-6 text-sm font-extrabold uppercase tracking-wider text-white ring-1 ring-inset ring-white/25 shadow-[0_0_24px_rgba(254,96,26,0.52),0_10px_24px_-6px_rgba(254,96,26,0.65)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#eb4e09] hover:shadow-[0_0_34px_rgba(254,96,26,0.85)]"
                    >
                      Open in Email App <RiArrowRightLine size={17} />
                    </a>
                  </div>
                ) : (
                  <div className="pt-2">
                    <button
                      type="submit"
                      className="flex w-full items-center justify-center gap-2 rounded-full bg-[#df4504] py-4 px-6 text-sm font-extrabold uppercase tracking-wider text-white ring-1 ring-inset ring-white/25 shadow-[0_0_24px_rgba(254,96,26,0.52),0_10px_24px_-6px_rgba(254,96,26,0.65)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#eb4e09] hover:shadow-[0_0_34px_rgba(254,96,26,0.85)] cursor-pointer"
                    >
                      Send My Free Proposal
                    </button>
                    <p className="mt-4 text-center text-xs sm:text-sm font-medium text-slate-700">
                      In a hurry? Give us a call now at{" "}
                      <a
                        href="tel:+15095921745"
                        className="font-extrabold text-[#df4504] underline hover:text-orange-700 tabular-nums"
                      >
                        +1 (509) 592-1745
                      </a>
                    </p>
                  </div>
                )}
              </div>
            </form>
          </Reveal>

          {/* Right Column: Exact Same-to-Same 3-Step Guide & Office Details */}
          <Reveal direction="right" delay={120} className="lg:col-span-6 lg:pl-4">
            <div>
              <div className="flex items-start gap-4">
                <span
                  aria-hidden="true"
                  className="mt-1 grid size-10 shrink-0 place-items-center rounded-full bg-white text-[#19152b] shadow-md"
                >
                  <RiArrowLeftLine size={20} />
                </span>
                <div>
                  <h2 className="my-0! text-3xl! sm:text-[38px]! font-extrabold tracking-tight text-white leading-[1.15]">
                    Ready to Dominate Your Market?
                  </h2>
                  <p className="mt-2 text-sm sm:text-base text-slate-300">
                    Jumpstart your business growth in 3 easy steps.
                  </p>
                </div>
              </div>

              {/* Vertical Connected 3 Steps */}
              <ol className="relative mt-9 space-y-8">
                <span
                  aria-hidden="true"
                  className="absolute left-4.5 top-5 bottom-12 w-px bg-white/20"
                />
                {steps.map((step) => (
                  <li
                    key={step.number}
                    className="relative flex items-start gap-5"
                  >
                    <span className="relative z-10 grid size-9 shrink-0 place-items-center rounded-full border border-primary/50 bg-primary/25 font-extrabold text-sm text-white shadow-[0_0_16px_rgba(254,96,26,0.35)]">
                      {step.number}
                    </span>
                    <div>
                      <h3 className="text-xl sm:text-2xl font-extrabold tracking-tight text-white">
                        {step.title}
                      </h3>
                      <p className="mt-1.5 max-w-md text-sm sm:text-[15px] leading-relaxed text-slate-200">
                        {step.body}
                      </p>
                    </div>
                  </li>
                ))}
              </ol>

              {/* Bottom Divider + Tampa HQ & Office Hours */}
              <div className="mt-10 pt-7 border-t border-white/15 grid sm:grid-cols-2 gap-6 text-sm">
                <div>
                  <div className="font-extrabold text-white">Headquarters:</div>
                  <address className="mt-1.5 not-italic text-slate-300 leading-6">
                    1211 Tech Blvd
                    <br />
                    Suite 120
                    <br />
                    Tampa, FL 33619
                  </address>
                </div>
                <div>
                  <div className="font-extrabold text-white">Office Hours:</div>
                  <p className="mt-1 text-slate-300">
                    Mon–Fri, 9:00 AM – 6:00 PM EST
                  </p>
                  <div className="mt-3.5 font-extrabold text-white">
                    Main Phone:
                  </div>
                  <a
                    href="tel:+15095921745"
                    className="mt-1 inline-block font-extrabold text-orange-400 underline hover:text-orange-300 tabular-nums"
                  >
                    +1 (509) 592-1745
                  </a>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
