"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

export type RevealDirection = "left" | "right" | "up";

type RevealProps = {
  children: ReactNode;
  direction?: RevealDirection;
  delay?: number;
  className?: string;
};

const hiddenClasses: Record<RevealDirection, string> = {
  left: "opacity-0 -translate-x-10",
  right: "opacity-0 translate-x-10",
  up: "opacity-0 translate-y-7",
};

export default function Reveal({
  children,
  direction = "left",
  delay = 0,
  className = "",
}: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (prefersReducedMotion) {
      const frame = requestAnimationFrame(() => setVisible(true));
      return () => cancelAnimationFrame(frame);
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          setVisible(entry.isIntersecting);
        }
      },
      { threshold: 0.08, rootMargin: "0px 0px -20px 0px" },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      style={visible && delay ? { transitionDelay: `${delay}ms` } : undefined}
      className={`transition-[opacity,translate] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] will-change-[opacity,translate] ${
        visible ? "opacity-100 translate-x-0 translate-y-0" : hiddenClasses[direction]
      } ${className}`.trim()}
    >
      {children}
    </div>
  );
}
