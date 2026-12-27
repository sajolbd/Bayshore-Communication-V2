"use client";

import { useEffect, useRef, useState } from "react";

type AnimatedCounterProps = {
  value: number;
  from?: number;
  prefix?: string;
  suffix?: string;
  padZero?: number;
  duration?: number;
  className?: string;
};

function formatNumber(n: number, padZero?: number) {
  const rounded = Math.round(n);
  return padZero ? String(rounded).padStart(padZero, "0") : String(rounded);
}

export default function AnimatedCounter({
  value,
  from = 0,
  prefix = "",
  suffix = "",
  padZero,
  duration = 1200,
  className = "",
}: AnimatedCounterProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const animatedRef = useRef(false);
  const [display, setDisplay] = useState(value);

  useEffect(() => {
    const el = ref.current;
    if (!el || animatedRef.current) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (prefersReducedMotion) {
      animatedRef.current = true;
      return;
    }

    let frameId = 0;

    function startAnimation() {
      if (animatedRef.current) return;
      animatedRef.current = true;

      const startTime = performance.now();
      const delta = value - from;

      function tick(now: number) {
        const elapsed = now - startTime;
        const progress = Math.min(1, elapsed / duration);
        // Smooth cubic ease-out
        const eased = 1 - Math.pow(1 - progress, 3);
        setDisplay(from + delta * eased);

        if (progress < 1) {
          frameId = requestAnimationFrame(tick);
        } else {
          setDisplay(value);
        }
      }

      setDisplay(from);
      frameId = requestAnimationFrame(tick);
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          observer.disconnect();
          startAnimation();
        }
      },
      { threshold: 0.2 },
    );

    observer.observe(el);

    return () => {
      observer.disconnect();
      if (frameId) cancelAnimationFrame(frameId);
    };
  }, [value, from, duration]);

  return (
    <span ref={ref} className={`tabular-nums ${className}`.trim()}>
      {prefix}
      {formatNumber(display, padZero)}
      {suffix}
    </span>
  );
}
