import type { Metadata } from "next";
import About, { Commitment, Industries } from "@/components/About";

export const metadata: Metadata = {
  title: "About | Bayshore Communication",
  description:
    "Learn about Bayshore Communication in Tampa, FL—one team from first draft to launch across healthcare, law firms, finance and growing businesses.",
};

export default function AboutPage() {
  return (
    <main>
      <div className="hero">
        <div className="wrap py-12 lg:py-16">
          <div className="label">About Bayshore</div>
          <h1 className="mt-4 text-4xl sm:text-5xl xl:text-6xl font-black tracking-tight text-slate-900">
            One accountable team from strategy to launch.
          </h1>
          <p className="mt-4 max-w-2xl text-base sm:text-lg text-slate-600">
            Since 2016, our Tampa-headquartered team has partnered with clinics,
            law firms and growing businesses to build fast, measurable websites
            and software.
          </p>
        </div>
      </div>
      <About />
      <Industries />
      <Commitment />
    </main>
  );
}
