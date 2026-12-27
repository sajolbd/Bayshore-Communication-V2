"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useRef, useState, useEffect } from "react";
import {
  RiArrowDownSLine,
  RiArrowRightLine,
  RiLineChartLine,
  RiSparkling2Line,
} from "react-icons/ri";
import { catalog } from "./catalog";
import { serviceIcons } from "./serviceIcons";

export default function ServiceMenu({ mobileOpen }: { mobileOpen: boolean }) {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [website, setWebsite] = useState("");
  const root = useRef<HTMLDivElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    function close(e: Event) {
      if (!root.current?.contains(e.target as Node)) setOpen(false);
    }
    document.addEventListener("pointerdown", close);
    document.addEventListener("focusin", close);
    return () => {
      document.removeEventListener("pointerdown", close);
      document.removeEventListener("focusin", close);
    };
  }, []);

  function handleAuditSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const cleaned = website.trim();
    setOpen(false);
    setWebsite("");
    router.push(
      cleaned ? `/contact?website=${encodeURIComponent(cleaned)}` : "/contact",
    );
  }

  return (
    <div
      ref={root}
      className="lg:flex lg:items-center"
      onMouseEnter={() => {
        if (
          !mobileOpen &&
          matchMedia("(hover:hover) and (min-width:1024px)").matches
        )
          setOpen(true);
      }}
      onMouseLeave={() => {
        if (
          !mobileOpen &&
          !(
            document.activeElement instanceof HTMLInputElement &&
            root.current?.contains(document.activeElement)
          )
        ) {
          setOpen(false);
        }
      }}
      onKeyDown={(e) => {
        if (open && e.key === "Escape") {
          e.stopPropagation();
          setOpen(false);
          trigger.current?.focus();
        }
      }}
    >
      <button
        ref={trigger}
        type="button"
        aria-expanded={open}
        aria-controls="service-menu"
        className="flex w-full justify-between items-center gap-1 cursor-pointer py-3 hover:text-orange-700 transition-colors"
        onClick={(e) =>
          setOpen(
            e.detail > 0 &&
              matchMedia("(hover:hover) and (min-width:1024px)").matches
              ? true
              : !open,
          )
        }
      >
        Services{" "}
        <RiArrowDownSLine
          size={17}
          className={`transition-transform duration-300 ${
            open ? "rotate-180 text-primary" : ""
          }`}
        />
      </button>

      <div
        id="service-menu"
        hidden={!open}
        className="lg:absolute lg:inset-x-0 lg:top-[calc(50%+20px)] lg:pt-6 lg:px-6"
      >
        <div
          className="mx-auto max-w-7xl bg-white pb-3 lg:border border-slate-100 lg:shadow-2xl lg:rounded-2xl lg:p-7 lg:max-h-[calc(100dvh-110px)] lg:overflow-auto"
          onClick={(e) => {
            if ((e.target as Element).closest("a")) setOpen(false);
          }}
        >
          <div className="grid lg:grid-cols-[290px_1fr] lg:gap-8">
            {/* Left Featured Free Audit Dark Card */}
            <aside className="hidden lg:flex flex-col justify-between relative overflow-hidden rounded-2xl bg-[#0e1526] p-6 text-white shadow-lg">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-16 -right-16 size-48 rounded-full bg-primary/25 blur-3xl"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-16 -left-16 size-44 rounded-full bg-teal-500/15 blur-3xl"
              />

              <div className="relative">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-orange-500/35 bg-orange-500/15 px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-widest text-orange-400">
                  <RiSparkling2Line size={12} />
                  Free Audit
                </span>

                <h3 className="mt-4 text-[22px] font-extrabold tracking-tight text-white leading-snug">
                  Experience Real Results
                </h3>
                <p className="mt-2 text-xs font-normal leading-relaxed text-slate-300">
                  Partner with Bayshore Communication to build &amp; scale your
                  business online.
                </p>

                <form onSubmit={handleAuditSubmit} className="mt-5 space-y-3">
                  <input
                    type="text"
                    value={website}
                    onChange={(e) => setWebsite(e.target.value)}
                    aria-label="Enter Your Website Address"
                    placeholder="Enter Your Website Address"
                    className="mt-0! w-full rounded-xl! border-white/15! bg-[#090e1a]! px-4! py-3! text-xs! font-medium! text-white placeholder:text-slate-400 focus:border-primary! focus:outline-none focus:ring-2 focus:ring-primary/25 transition"
                  />
                  <button
                    type="submit"
                    className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#df4504] px-4 py-3 text-[11px] font-extrabold uppercase tracking-wider text-white ring-1 ring-inset ring-white/20 shadow-[0_0_22px_rgba(254,96,26,0.55),0_8px_20px_-4px_rgba(254,96,26,0.65)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#eb4e09] hover:shadow-[0_0_32px_rgba(254,96,26,0.85)] cursor-pointer"
                  >
                    Send My Free Proposal <RiArrowRightLine size={15} />
                  </button>
                </form>
              </div>

              <div className="relative mt-8 pt-5 border-t border-white/10 flex items-center gap-3">
                <div className="grid size-9 shrink-0 place-items-center rounded-full border border-emerald-500/25 bg-emerald-500/15 text-emerald-400">
                  <RiLineChartLine size={17} />
                </div>
                <div>
                  <div className="text-xs font-extrabold text-white">
                    220+ Sites Launched
                  </div>
                  <div className="text-[11px] font-normal text-slate-400">
                    Guaranteed Technical Audit
                  </div>
                </div>
              </div>
            </aside>

            {/* Right 3-Column Services Grid */}
            <div className="flex flex-col">
              <div className="grid lg:grid-cols-3 lg:gap-7">
                {[
                  [0, 1],
                  [2, 3],
                  [4, 5],
                ].map((col) => (
                  <div key={col[0]} className="space-y-4 py-2">
                    {col.map((i) => {
                      const group = catalog[i],
                        Icon = serviceIcons[i];
                      return (
                        <div key={group.slug}>
                          <Link
                            href={"/services/" + group.slug}
                            className="flex items-center gap-2 pb-2 border-b border-orange-100 hover:text-orange-700"
                          >
                            <Icon size={17} className="text-primary" />
                            {group.title}
                          </Link>
                          {group.items.map((item) => (
                            <Link
                              key={item.name}
                              className="block py-2 lg:py-1 pl-6 text-[13px] text-slate-600 font-semibold hover:text-orange-700 hover:bg-orange-50 rounded"
                              href={"/services/" + group.slug}
                            >
                              {item.name}
                            </Link>
                          ))}
                        </div>
                      );
                    })}
                  </div>
                ))}
              </div>
              <Link
                className="mt-auto block pt-3 border-t border-slate-100 text-orange-700"
                href="/services"
              >
                Explore all services →
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
