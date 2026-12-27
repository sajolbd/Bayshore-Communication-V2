import type { Metadata } from "next";
import FAQ from "@/components/FAQ";

export const metadata: Metadata = {
  title: "FAQ | Bayshore Communication",
  description:
    "Answers to common questions about website pricing, timelines, WordPress vs. custom builds, SEO, AI integrations and ongoing support.",
};

export default function FaqPage() {
  return (
    <main>
      <div className="hero">
        <div className="wrap py-12 lg:py-16">
          <div className="label">Common questions</div>
          <h1 className="mt-4 text-4xl sm:text-5xl xl:text-6xl font-black tracking-tight text-slate-900">
            Answers before we get started.
          </h1>
          <p className="mt-4 max-w-2xl text-base sm:text-lg text-slate-600">
            Everything you need to know about timelines, budgets, ownership, SEO
            and how our team works with yours.
          </p>
        </div>
      </div>
      <FAQ />
    </main>
  );
}
