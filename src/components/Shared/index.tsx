import type { ReactNode } from "react";
import Link from "next/link";
import { RiArrowRightLine } from "react-icons/ri";
import AnimatedCounter from "./AnimatedCounter";
import Reveal from "./Reveal";

export function Section({
  label,
  title,
  className,
  children,
}: {
  id?: string;
  label: string;
  title: string;
  className?: string;
  children: ReactNode;
}) {
  return (
    <section className={className ? `band ${className}` : "band"}>
      <div className="wrap">
        <Reveal direction="left">
          <div className="label">{label}</div>
          <h2>{title}</h2>
        </Reveal>
        {children}
      </div>
    </section>
  );
}

export function Steps({ items }: { items: string[] }) {
  return (
    <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
      {items.map((item, i) => (
        <Reveal
          key={item}
          direction={i % 2 === 0 ? "left" : "right"}
          delay={i * 80}
        >
          <div className="flex items-start font-bold gap-4">
            <span className="text-orange-700 font-black text-xl">
              <AnimatedCounter value={i + 1} padZero={2} duration={700} />
            </span>
            {item}
          </div>
        </Reveal>
      ))}
    </div>
  );
}

export function CtaBanner({
  eyebrow,
  title,
  description,
  primaryLabel,
  primaryHref,
  secondaryLabel,
  secondaryHref,
  className = "mt-8",
}: {
  eyebrow: string;
  title: string;
  description: string;
  primaryLabel: string;
  primaryHref: string;
  secondaryLabel?: string;
  secondaryHref?: string;
  className?: string;
}) {
  return (
    <section
      className={`relative overflow-hidden rounded-2xl bg-slate-900 p-7 sm:p-9 text-white ${className}`}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-20 -top-20 size-64 rounded-full bg-primary/20 blur-3xl"
      />
      <div className="relative flex flex-wrap items-center justify-between gap-6">
        <Reveal direction="left" className="max-w-xl">
          <p className="mb-2 font-mono text-xs font-bold uppercase tracking-widest text-orange-400">
            {eyebrow}
          </p>
          <h3 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white">
            {title}
          </h3>
          <p className="mt-2 text-sm sm:text-base text-slate-200">
            {description}
          </p>
        </Reveal>
        <Reveal direction="right" delay={100}>
          <div className="flex flex-wrap items-center gap-3">
            <Link className="btn" href={primaryHref}>
              {primaryLabel} <RiArrowRightLine size={18} />
            </Link>
            {secondaryLabel && secondaryHref && (
              <Link
                href={secondaryHref}
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/35 bg-white/10 px-6 py-4 text-sm font-extrabold text-white shadow-[0_0_16px_rgba(254,96,26,0.2)] transition-all duration-300 hover:-translate-y-0.5 hover:border-primary hover:bg-white/15 hover:text-white hover:shadow-[0_0_28px_rgba(254,96,26,0.55)]"
              >
                {secondaryLabel}
              </Link>
            )}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
