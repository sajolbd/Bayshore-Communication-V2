"use client";

export type StepOutlineItem = {
  key: string;
  number: string;
  label: string;
};

export default function StepOutline({
  items,
}: {
  items: readonly StepOutlineItem[];
}) {
  function scrollToStep(key: string) {
    const target = document.querySelector<HTMLElement>(
      `[data-step="${key}"]`,
    );
    if (!target) return;
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    target.scrollIntoView({
      behavior: prefersReducedMotion ? "auto" : "smooth",
      block: "start",
    });
  }

  return (
    <nav
      aria-label="Case study steps"
      className="rounded-2xl border border-slate-200 bg-slate-50/80 p-5"
    >
      <p className="font-mono text-xs font-bold uppercase tracking-widest text-slate-500 mb-4">
        In this case study
      </p>
      <ol className="space-y-1.5">
        {items.map((item) => (
          <li key={item.key}>
            <button
              type="button"
              onClick={() => scrollToStep(item.key)}
              className="w-full text-left flex items-baseline gap-3 rounded-xl px-3 py-2 text-sm font-bold text-slate-700 hover:bg-white hover:text-orange-800 transition-colors cursor-pointer"
            >
              <span className="font-mono text-xs text-orange-700">
                {item.number}
              </span>
              <span>{item.label}</span>
            </button>
          </li>
        ))}
      </ol>
    </nav>
  );
}
