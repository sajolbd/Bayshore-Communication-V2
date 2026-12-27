"use client";
import { useEffect, useRef, useState } from "react";
import {
  RiArrowRightLine,
  RiCheckLine,
  RiTimeLine,
  RiFileCopyLine,
  RiMailLine,
  RiMapPin2Line,
  RiChat3Line,
  RiPhoneLine,
  RiSparkling2Line,
} from "react-icons/ri";
import { catalog } from "../Header/catalog";

const serviceOptions = catalog.map((group) => group.title);

const timelineOptions = [
  "ASAP (2–4 weeks)",
  "1–2 months",
  "3+ months",
  "Flexible / Not sure yet",
] as const;

const budgetOptions = [
  "Under $3k",
  "$3k – $8k",
  "$8k – $15k",
  "$15k+",
  "Not finalized yet",
] as const;

export default function Contact() {
  const [selectedServices, setSelectedServices] = useState<string[]>([]);
  const [timeline, setTimeline] = useState<string>("");
  const [budget, setBudget] = useState<string>("");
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
    setSelectedServices((prev) =>
      prev.includes(service)
        ? prev.filter((item) => item !== service)
        : [...prev, service],
    );
  }

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const lines = [
      `Name: ${String(formData.get("Name") ?? "").trim()}`,
      `Email: ${String(formData.get("Email") ?? "").trim()}`,
      `Phone: ${String(formData.get("Phone") ?? "").trim() || "Not provided"}`,
      `Website: ${String(formData.get("Website") ?? "").trim() || "Not provided"}`,
      `Services: ${selectedServices.length ? selectedServices.join(", ") : "Not specified"}`,
      `Target Timeline: ${timeline || "Not specified"}`,
      `Estimated Budget: ${budget || "Not specified"}`,
      `Project Message:\n${String(formData.get("Project") ?? "").trim()}`,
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
    <section className="bg-[#f8fafc] py-12 lg:py-16 border-t border-slate-100">
      <div className="wrap">
        <div className="grid lg:grid-cols-12 gap-7 items-start">
          {/* Left Column: Contact Info Cards */}
          <div className="lg:col-span-5 space-y-5 lg:sticky lg:top-28">
            {/* Direct Email Inquiry */}
            <div className="rounded-3xl bg-white border border-slate-200/80 p-7 shadow-[0_8px_30px_rgb(15,23,42,0.04)]">
              <div className="size-12 rounded-2xl bg-orange-50 text-primary grid place-items-center mb-5">
                <RiMailLine size={20} />
              </div>
              <p className="font-mono text-[11px] font-bold uppercase tracking-widest text-slate-400">
                Direct Email Inquiry
              </p>
              <a
                href="mailto:info@bayshorecommunication.com"
                className="mt-1.5 block text-lg sm:text-[19px] font-extrabold text-slate-900 hover:text-primary transition-colors break-all"
              >
                info@bayshorecommunication.com
              </a>
              <p className="mt-1.5 text-sm text-slate-500">
                For proposals, RFPs &amp; direct quotes
              </p>
            </div>

            {/* Phone & Direct Line */}
            <div className="rounded-3xl bg-white border border-slate-200/80 p-7 shadow-[0_8px_30px_rgb(15,23,42,0.04)]">
              <div className="size-12 rounded-2xl bg-emerald-50 text-emerald-600 grid place-items-center mb-5">
                <RiPhoneLine size={20} />
              </div>
              <p className="font-mono text-[11px] font-bold uppercase tracking-widest text-slate-400">
                Phone &amp; Direct Line
              </p>
              <div className="mt-1.5 flex flex-wrap items-center gap-2.5">
                <a
                  href="tel:+15095921745"
                  className="text-lg sm:text-[19px] font-extrabold text-slate-900 hover:text-emerald-700 transition-colors tabular-nums"
                >
                  +1 (509) 592-1745
                </a>
                <span aria-hidden="true" className="text-slate-200">
                  |
                </span>
                <a
                  href="tel:+15095921745"
                  className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1 text-xs font-bold text-emerald-700 hover:bg-emerald-100 transition-colors"
                >
                  <RiChat3Line size={13} />
                  Call Direct
                </a>
              </div>
              <p className="mt-1.5 text-sm text-slate-500">
                Available Mon–Fri, 9:00 AM – 6:00 PM (EST)
              </p>
            </div>

            {/* Headquarter Office */}
            <div className="rounded-3xl bg-white border border-slate-200/80 p-7 shadow-[0_8px_30px_rgb(15,23,42,0.04)]">
              <div className="size-12 rounded-2xl bg-blue-50 text-blue-600 grid place-items-center mb-5">
                <RiMapPin2Line size={20} />
              </div>
              <p className="font-mono text-[11px] font-bold uppercase tracking-widest text-slate-400">
                Headquarter Office
              </p>
              <p className="mt-1.5 text-lg sm:text-[19px] font-extrabold text-slate-900 leading-snug">
                1211 Tech Blvd, Suite 120
              </p>
              <p className="mt-1.5 text-sm text-slate-500">
                Tampa, FL 33619, USA
              </p>
            </div>

            {/* Guaranteed Response Dark Card */}
            <div className="rounded-3xl bg-[#0b1222] p-6 sm:p-7 flex items-center gap-4 shadow-lg">
              <div className="size-12 shrink-0 rounded-2xl bg-primary/15 text-primary grid place-items-center">
                <RiTimeLine size={21} />
              </div>
              <div>
                <h3 className="text-base font-extrabold text-white">
                  Guaranteed Response
                </h3>
                <p className="mt-0.5 text-sm text-slate-300">
                  Every brief is reviewed by our Tampa team within 1 business
                  day — no automated bots.
                </p>
              </div>
            </div>
          </div>

          {/* Right Column: Project Details Form Card */}
          <form
            onChange={() => setBrief("")}
            onSubmit={handleSubmit}
            className="lg:col-span-7 rounded-3xl bg-white border border-slate-200/80 p-7 sm:p-10 shadow-[0_12px_40px_rgb(15,23,42,0.05)]"
          >
            <div className="flex items-start justify-between gap-4 pb-6 mb-7 border-b border-slate-100">
              <div>
                <h2 className="m-0! text-2xl! sm:text-[28px]! font-extrabold tracking-tight text-slate-900">
                  Send Project Details
                </h2>
                <p className="mt-1 text-sm text-slate-500">
                  Takes ~3 minutes · Get a written scope, timeline &amp;
                  estimate
                </p>
              </div>
              <div className="size-11 shrink-0 rounded-2xl bg-orange-50 text-primary grid place-items-center">
                <RiSparkling2Line size={20} />
              </div>
            </div>

            <div className="space-y-6">
              <div className="grid sm:grid-cols-2 gap-5">
                <label className="block text-[11px] font-extrabold uppercase tracking-wider text-slate-700">
                  Your Name <span className="text-primary">*</span>
                  <input
                    name="Name"
                    required
                    autoComplete="name"
                    placeholder="Full Name"
                    className="mt-2! w-full rounded-xl! border-slate-200/70! bg-slate-50/90! px-4! py-3.5! text-sm! font-medium! text-slate-900 placeholder:text-slate-400 focus:border-primary! focus:bg-white! focus:outline-none focus:ring-2 focus:ring-orange-100 transition"
                  />
                </label>
                <label className="block text-[11px] font-extrabold uppercase tracking-wider text-slate-700">
                  Email Address <span className="text-primary">*</span>
                  <input
                    name="Email"
                    type="email"
                    required
                    autoComplete="email"
                    placeholder="you@company.com"
                    className="mt-2! w-full rounded-xl! border-slate-200/70! bg-slate-50/90! px-4! py-3.5! text-sm! font-medium! text-slate-900 placeholder:text-slate-400 focus:border-primary! focus:bg-white! focus:outline-none focus:ring-2 focus:ring-orange-100 transition"
                  />
                </label>
              </div>

              <div className="grid sm:grid-cols-2 gap-5">
                <label className="block text-[11px] font-extrabold uppercase tracking-wider text-slate-700">
                  Phone / Direct Number
                  <input
                    type="tel"
                    name="Phone"
                    autoComplete="tel"
                    placeholder="+1 (509) 592-1745"
                    className="mt-2! w-full rounded-xl! border-slate-200/70! bg-slate-50/90! px-4! py-3.5! text-sm! font-medium! text-slate-900 placeholder:text-slate-400 focus:border-primary! focus:bg-white! focus:outline-none focus:ring-2 focus:ring-orange-100 transition"
                  />
                </label>
                <label className="block text-[11px] font-extrabold uppercase tracking-wider text-slate-700">
                  Current Website (Optional)
                  <input
                    ref={websiteRef}
                    type="text"
                    name="Website"
                    placeholder="https://yourcompany.com"
                    className="mt-2! w-full rounded-xl! border-slate-200/70! bg-slate-50/90! px-4! py-3.5! text-sm! font-medium! text-slate-900 placeholder:text-slate-400 focus:border-primary! focus:bg-white! focus:outline-none focus:ring-2 focus:ring-orange-100 transition"
                  />
                </label>
              </div>

              <fieldset>
                <legend className="text-[11px] font-extrabold uppercase tracking-wider text-slate-700 mb-3">
                  Services You Need <span className="text-primary">*</span>
                </legend>
                <div className="flex flex-wrap gap-2.5">
                  {serviceOptions.map((service) => {
                    const active = selectedServices.includes(service);
                    return (
                      <button
                        key={service}
                        type="button"
                        aria-pressed={active}
                        onClick={() => toggleService(service)}
                        className={`inline-flex items-center gap-1.5 rounded-full border px-4 py-2 text-xs sm:text-[13px] font-bold transition cursor-pointer ${
                          active
                            ? "border-primary bg-orange-50 text-orange-800 shadow-xs"
                            : "border-slate-200 bg-white text-slate-700 hover:border-orange-300 hover:text-orange-800"
                        }`}
                      >
                        {active && (
                          <RiCheckLine size={14} className="text-primary" />
                        )}
                        {service}
                      </button>
                    );
                  })}
                </div>
              </fieldset>

              <fieldset>
                <legend className="text-[11px] font-extrabold uppercase tracking-wider text-slate-700 mb-3">
                  Target Timeline
                </legend>
                <div className="flex flex-wrap gap-2">
                  {timelineOptions.map((option) => {
                    const active = timeline === option;
                    return (
                      <button
                        key={option}
                        type="button"
                        aria-pressed={active}
                        onClick={() => {
                          setBrief("");
                          setTimeline(active ? "" : option);
                        }}
                        className={`inline-flex items-center gap-1.5 rounded-full border px-3.5 py-2 text-xs font-bold transition cursor-pointer ${
                          active
                            ? "border-slate-900 bg-slate-900 text-white"
                            : "border-slate-200 bg-slate-50/70 text-slate-700 hover:border-slate-400"
                        }`}
                      >
                        {option}
                      </button>
                    );
                  })}
                </div>
              </fieldset>

              <fieldset>
                <legend className="text-[11px] font-extrabold uppercase tracking-wider text-slate-700 mb-3">
                  Estimated Budget
                </legend>
                <div className="flex flex-wrap gap-2">
                  {budgetOptions.map((option) => {
                    const active = budget === option;
                    return (
                      <button
                        key={option}
                        type="button"
                        aria-pressed={active}
                        onClick={() => {
                          setBrief("");
                          setBudget(active ? "" : option);
                        }}
                        className={`inline-flex items-center gap-1.5 rounded-full border px-3.5 py-2 text-xs font-bold transition cursor-pointer ${
                          active
                            ? "border-slate-900 bg-slate-900 text-white"
                            : "border-slate-200 bg-slate-50/70 text-slate-700 hover:border-slate-400"
                        }`}
                      >
                        {option}
                      </button>
                    );
                  })}
                </div>
              </fieldset>

              <label className="block text-[11px] font-extrabold uppercase tracking-wider text-slate-700">
                Project Message <span className="text-primary">*</span>
                <textarea
                  name="Project"
                  rows={5}
                  required
                  placeholder="Tell us about your project requirements, goals, or current website issues..."
                  className="mt-2! w-full rounded-xl! border-slate-200/70! bg-slate-50/90! px-4! py-3.5! text-sm! font-medium! text-slate-900 placeholder:text-slate-400 focus:border-primary! focus:bg-white! focus:outline-none focus:ring-2 focus:ring-orange-100 transition resize-y"
                />
              </label>

              {brief ? (
                <div className="rounded-2xl border border-orange-200 bg-orange-50/60 p-5 space-y-4">
                  <div className="flex items-center justify-between gap-2">
                    <p className="text-sm font-extrabold text-slate-900">
                      Your project brief is ready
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
                    aria-label="Project brief"
                    readOnly
                    rows={6}
                    onFocus={(e) => e.target.select()}
                    value={brief}
                    className="mt-0! w-full rounded-xl! border-orange-200! bg-white! px-3.5! py-3! text-xs! font-mono text-slate-700"
                  />
                  <a
                    href={
                      "mailto:info@bayshorecommunication.com?subject=Project%20Proposal%20Inquiry&body=" +
                      encodeURIComponent(brief)
                    }
                    className="w-full rounded-xl bg-[#df4504] py-4 px-6 text-white font-extrabold text-sm uppercase tracking-wider ring-1 ring-inset ring-white/25 shadow-[0_0_22px_rgba(254,96,26,0.5),0_12px_28px_-6px_rgba(254,96,26,0.65)] hover:-translate-y-0.5 hover:bg-[#eb4e09] hover:shadow-[0_0_34px_rgba(254,96,26,0.82),0_16px_34px_-6px_rgba(254,96,26,0.75)] transition-all duration-300 flex items-center justify-center gap-2"
                  >
                    Open in Email App <RiArrowRightLine size={17} />
                  </a>
                </div>
              ) : (
                <div>
                  <button
                    type="submit"
                    className="w-full rounded-xl bg-[#df4504] py-4 px-6 text-white font-extrabold text-sm uppercase tracking-wider ring-1 ring-inset ring-white/25 shadow-[0_0_22px_rgba(254,96,26,0.5),0_12px_28px_-6px_rgba(254,96,26,0.65)] hover:-translate-y-0.5 hover:bg-[#eb4e09] hover:shadow-[0_0_34px_rgba(254,96,26,0.82),0_16px_34px_-6px_rgba(254,96,26,0.75)] transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer"
                  >
                    Submit Project Details <RiArrowRightLine size={17} />
                  </button>
                  <p className="mt-3 text-center text-xs text-slate-400">
                    We respect your privacy. No spam &amp; 0% obligation
                    guaranteed.
                  </p>
                </div>
              )}
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
