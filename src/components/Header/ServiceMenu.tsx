"use client";
import Link from "next/link";
import { useRef, useState, useEffect } from "react";
import { RiArrowDownSLine } from "react-icons/ri";
import { catalog } from "./catalog";
import { serviceIcons } from "./serviceIcons";

export default function ServiceMenu({ mobileOpen }: { mobileOpen: boolean }) {
  const [open, setOpen] = useState(false);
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
        if (!mobileOpen) setOpen(false);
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
          className="mx-auto max-w-6xl bg-white pb-3 lg:border border-slate-100 lg:shadow-xl lg:rounded-2xl lg:p-7 lg:max-h-[calc(100dvh-110px)] lg:overflow-auto"
          onClick={(e) => {
            if ((e.target as Element).closest("a")) setOpen(false);
          }}
        >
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
            className="block pt-3 border-t border-slate-100 text-orange-700"
            href="/services"
          >
            Explore all services →
          </Link>
        </div>
      </div>
    </div>
  );
}
