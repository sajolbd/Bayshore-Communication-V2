"use client";

import { useEffect, useState } from "react";
import { RiArrowUpLine } from "react-icons/ri";

const RADIUS = 22;
const CIRCUMFERENCE = 2 * Math.PI * RADIUS;

function scrollWindowToTop() {
  const prefersReducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)",
  ).matches;

  window.scrollTo({
    top: 0,
    behavior: prefersReducedMotion ? "auto" : "smooth",
  });
}

export function FooterTopButton() {
  return (
    <button
      type="button"
      onClick={scrollWindowToTop}
      aria-label="Back to top"
      className="grid place-items-center size-9 bg-[#df4504] text-white! rounded-full shadow-[0_0_18px_rgba(254,96,26,0.55)] transition-all duration-300 cursor-pointer hover:-translate-y-0.5 hover:bg-[#eb4e09] hover:shadow-[0_0_28px_rgba(254,96,26,0.85)] hover:text-white!"
    >
      <RiArrowUpLine size={18} />
    </button>
  );
}

export default function ScrollToTop() {
  const [visible, setVisible] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    function updateScroll() {
      const scrollTop = window.scrollY;
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      const ratio =
        docHeight > 0 ? Math.min(1, Math.max(0, scrollTop / docHeight)) : 0;

      setVisible(scrollTop > 280);
      setProgress(ratio);
    }

    updateScroll();
    window.addEventListener("scroll", updateScroll, { passive: true });
    window.addEventListener("resize", updateScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", updateScroll);
      window.removeEventListener("resize", updateScroll);
    };
  }, []);

  function jumpToTop() {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    window.scrollTo({
      top: 0,
      behavior: prefersReducedMotion ? "auto" : "smooth",
    });
  }

  const dashOffset = CIRCUMFERENCE * (1 - progress);

  return (
    <button
      type="button"
      onClick={jumpToTop}
      aria-label="Jump to top"
      title="Back to top"
      aria-hidden={!visible}
      tabIndex={visible ? 0 : -1}
      className={`group fixed bottom-6 right-6 z-40 grid size-13 place-items-center rounded-full bg-slate-900 text-white shadow-[0_0_22px_rgba(254,96,26,0.4),0_12px_28px_-6px_rgba(15,23,42,0.55)] transition-all duration-300 cursor-pointer hover:-translate-y-1 hover:bg-[#df4504] hover:text-white hover:shadow-[0_0_34px_rgba(254,96,26,0.82),0_14px_30px_-6px_rgba(254,96,26,0.65)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary ${
        visible
          ? "translate-y-0 opacity-100 pointer-events-auto"
          : "translate-y-4 opacity-0 pointer-events-none"
      }`}
    >
      <svg
        aria-hidden="true"
        viewBox="0 0 52 52"
        className="pointer-events-none absolute inset-0 size-full -rotate-90"
      >
        <circle
          cx="26"
          cy="26"
          r={RADIUS}
          fill="none"
          stroke="currentColor"
          strokeOpacity="0.18"
          strokeWidth="2.5"
        />
        <circle
          cx="26"
          cy="26"
          r={RADIUS}
          fill="none"
          stroke="#fe601a"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeDasharray={CIRCUMFERENCE}
          strokeDashoffset={dashOffset}
          className="transition-[stroke-dashoffset] duration-100 group-hover:stroke-white"
        />
      </svg>
      <RiArrowUpLine
        size={21}
        className="relative transition-transform duration-200 group-hover:-translate-y-0.5"
      />
    </button>
  );
}
