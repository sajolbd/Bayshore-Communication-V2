"use client";
import Image from "next/image";
import Link from "next/link";
import ServiceMenu from "./ServiceMenu";
import { useState } from "react";
import {
  RiArrowRightLine,
  RiArrowDownSLine,
  RiPhoneLine,
} from "react-icons/ri";

type NavItem = {
  label: string;
  href: string;
  isServiceMenu?: boolean;
  children?: readonly { label: string; href: string }[];
};

const links: readonly NavItem[] = [
  { label: "Services", href: "/services", isServiceMenu: true },
  { label: "About", href: "/about" },
  {
    label: "Our Work",
    href: "/projects",
    children: [
      { label: "Projects", href: "/projects" },
      { label: "Case Studies", href: "/case-studies" },
    ],
  },
  { label: "Why Us", href: "/why-us" },
  { label: "Blog", href: "/blog" },
  { label: "Contact", href: "/contact" },
];

export function Logo({
  variant = "light",
  className = "h-10 sm:h-12 lg:h-13 xl:h-15 w-auto",
}: {
  variant?: "light" | "dark";
  className?: string;
}) {
  return (
    <Link href="/" className="inline-flex items-center shrink-0">
      <Image
        src={variant === "dark" ? "/logo-dark.png" : "/logo.png"}
        alt="Bayshore Communication"
        width={1158}
        height={322}
        unoptimized
        loading="eager"
        className={className}
      />
    </Link>
  );
}

export default function Header() {
  const [open, show] = useState(false);
  const [openSubmenu, setOpenSubmenu] = useState<string | null>(null);

  function closeMenu() {
    show(false);
    setOpenSubmenu(null);
  }

  return (
    <header
      className="sticky top-0 z-50 bg-white/95 backdrop-blur border-b border-slate-100"
      onKeyDown={(e) => {
        if (e.key === "Escape") closeMenu();
      }}
    >
      {/* Mobile dimmed backdrop anchored right below header */}
      <div
        aria-hidden="true"
        onClick={closeMenu}
        className={`absolute inset-x-0 top-full h-dvh bg-slate-950/35 backdrop-blur-[2px] transition-opacity duration-300 lg:hidden ${
          open
            ? "opacity-100 pointer-events-auto"
            : "opacity-0 pointer-events-none"
        }`}
      />

      {/* Mobile top utility bar: phone left, Get a Proposal right */}
      <div className="border-b border-slate-100 bg-white lg:hidden">
        <div className="wrap flex items-center justify-between gap-2 py-2.5">
          <a
            href="tel:+15095921745"
            className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-extrabold text-slate-900 tabular-nums whitespace-nowrap hover:text-primary transition-colors"
          >
            <RiPhoneLine size={16} className="text-primary shrink-0" />
            +1 (509) 592-1745
          </a>
          <Link
            href="/contact"
            onClick={closeMenu}
            className="inline-flex items-center gap-1.5 rounded-full bg-[#df4504] px-4 py-2 text-[11px] sm:text-xs font-extrabold uppercase tracking-wide text-white whitespace-nowrap ring-1 ring-inset ring-white/25 shadow-[0_0_18px_rgba(254,96,26,0.52),0_6px_16px_-4px_rgba(254,96,26,0.6)] transition-all duration-300 hover:bg-[#eb4e09] hover:shadow-[0_0_26px_rgba(254,96,26,0.8)]"
          >
            Get a proposal <RiArrowRightLine size={15} />
          </Link>
        </div>
      </div>

      {/* Main navbar row */}
      <div className="wrap flex items-center justify-between h-16 sm:h-18 lg:h-22">
        <Logo />

        {/* Animated mobile drawer + pure static desktop nav */}
        <nav
          onClick={(e) => {
            if ((e.target as Element).closest("a")) closeMenu();
          }}
          className={`max-lg:absolute max-lg:top-full max-lg:inset-x-0 max-lg:z-10 max-lg:grid max-lg:transition-[grid-template-rows,opacity,translate] max-lg:duration-300 max-lg:ease-out max-lg:bg-white max-lg:shadow-xl max-lg:border-b max-lg:border-slate-100 ${
            open
              ? "max-lg:grid-rows-[1fr] max-lg:opacity-100 max-lg:translate-y-0 max-lg:pointer-events-auto"
              : "max-lg:grid-rows-[0fr] max-lg:opacity-0 max-lg:-translate-y-2 max-lg:pointer-events-none"
          }`}
        >
          <div className="max-lg:overflow-hidden">
            <div className="flex flex-col max-h-[72dvh] overflow-y-auto px-5 py-4 divide-y divide-slate-100 lg:max-h-none lg:overflow-visible lg:flex-row lg:items-center lg:p-0 lg:divide-y-0 lg:gap-5 xl:gap-8 text-sm font-bold">
              {links.map((item) => {
                if (item.isServiceMenu) {
                  return <ServiceMenu key={String(open)} mobileOpen={open} />;
                }

                const hasChildren = !!item.children?.length;
                const subOpen = openSubmenu === item.label;

                return (
                  <div key={item.label} className="group relative py-3">
                    {hasChildren ? (
                      <>
                        {/* Mobile accordion trigger */}
                        <button
                          type="button"
                          aria-expanded={subOpen}
                          onClick={() =>
                            setOpenSubmenu(subOpen ? null : item.label)
                          }
                          className="flex w-full items-center justify-between gap-1 cursor-pointer hover:text-primary lg:hidden"
                        >
                          {item.label}
                          <RiArrowDownSLine
                            size={18}
                            className={`transition-transform duration-300 ${
                              subOpen ? "rotate-180 text-primary" : ""
                            }`}
                          />
                        </button>

                        {/* Desktop link */}
                        <Link
                          className="hidden lg:flex items-center gap-1 hover:text-primary"
                          href={item.href}
                        >
                          {item.label}
                          <RiArrowDownSLine
                            size={16}
                            className="transition-transform duration-200 group-hover:rotate-180"
                          />
                        </Link>

                        {/* Mobile animated accordion submenu */}
                        <div
                          className={`grid transition-[grid-template-rows,opacity] duration-300 ease-out lg:hidden ${
                            subOpen
                              ? "grid-rows-[1fr] opacity-100"
                              : "grid-rows-[0fr] opacity-0"
                          }`}
                        >
                          <div className="overflow-hidden">
                            <div className="flex flex-col gap-2 pl-4 pt-2.5 pb-1 text-slate-600">
                              {item.children?.map((sub) => (
                                <Link
                                  className="hover:text-primary transition-colors py-1"
                                  key={sub.label}
                                  href={sub.href}
                                >
                                  {sub.label}
                                </Link>
                              ))}
                            </div>
                          </div>
                        </div>

                        {/* Desktop animated dropdown */}
                        <div className="hidden lg:flex lg:flex-col lg:gap-2.5 lg:absolute lg:top-full lg:left-0 lg:w-48 lg:rounded-xl lg:border lg:border-slate-100 lg:bg-white lg:p-4 lg:shadow-lg lg:text-slate-600 lg:opacity-0 lg:translate-y-2 lg:pointer-events-none lg:transition-all lg:duration-200 lg:group-hover:opacity-100 lg:group-hover:translate-y-0 lg:group-hover:pointer-events-auto lg:group-focus-within:opacity-100 lg:group-focus-within:translate-y-0 lg:group-focus-within:pointer-events-auto">
                          {item.children?.map((sub) => (
                            <Link
                              className="hover:text-primary transition-colors"
                              key={sub.label}
                              href={sub.href}
                            >
                              {sub.label}
                            </Link>
                          ))}
                        </div>
                      </>
                    ) : (
                      <Link
                        className="flex items-center gap-1 hover:text-primary transition-colors"
                        href={item.href}
                      >
                        {item.label}
                      </Link>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </nav>

        {/* Desktop right cluster: phone left of Get a Proposal */}
        <div className="hidden lg:flex items-center gap-4 xl:gap-5">
          <a
            href="tel:+15095921745"
            className="inline-flex items-center gap-1.5 text-[13px] xl:text-sm font-extrabold text-slate-900 tabular-nums whitespace-nowrap hover:text-primary transition-colors"
          >
            <RiPhoneLine size={17} className="text-primary shrink-0" />
            +1 (509) 592-1745
          </a>

          <Link
            href="/contact"
            onClick={closeMenu}
            className="flex bg-[#df4504] text-white rounded-full items-center gap-2 font-extrabold text-xs xl:text-sm tracking-wide uppercase px-5 xl:px-6 py-3 whitespace-nowrap ring-1 ring-inset ring-white/25 shadow-[0_0_20px_rgba(254,96,26,0.5),0_8px_22px_-6px_rgba(254,96,26,0.6)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#eb4e09] hover:shadow-[0_0_32px_rgba(254,96,26,0.82),0_12px_28px_-6px_rgba(254,96,26,0.75)]"
          >
            Get a proposal <RiArrowRightLine size={17} />
          </Link>
        </div>

        {/* Mobile smooth morphing hamburger <-> X button */}
        <button
          type="button"
          aria-label="Toggle navigation"
          aria-expanded={open}
          className="lg:hidden relative grid size-10 place-items-center rounded-xl text-slate-900 hover:bg-slate-100 transition-colors cursor-pointer"
          onClick={() => {
            if (open) {
              closeMenu();
            } else {
              show(true);
            }
          }}
        >
          <span className="sr-only">
            {open ? "Close menu" : "Open menu"}
          </span>
          <span
            aria-hidden="true"
            className={`absolute h-0.5 w-5 rounded-full bg-current transition-all duration-300 ease-out ${
              open ? "translate-y-0 rotate-45" : "-translate-y-1.5 rotate-0"
            }`}
          />
          <span
            aria-hidden="true"
            className={`absolute h-0.5 w-5 rounded-full bg-current transition-all duration-200 ease-out ${
              open ? "scale-x-0 opacity-0" : "scale-x-100 opacity-100"
            }`}
          />
          <span
            aria-hidden="true"
            className={`absolute h-0.5 w-5 rounded-full bg-current transition-all duration-300 ease-out ${
              open ? "translate-y-0 -rotate-45" : "translate-y-1.5 rotate-0"
            }`}
          />
        </button>
      </div>
    </header>
  );
}
