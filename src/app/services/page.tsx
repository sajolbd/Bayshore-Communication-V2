import type { Metadata } from "next";
import Services from "@/components/Services";

export const metadata: Metadata = {
  title: "Services | Bayshore Communication",
  description:
    "Explore Bayshore Communication’s Search Engine Optimization, AI search optimization, website design, custom software, mobile app and digital marketing services.",
};

export default function ServicesPage() {
  return (
    <main>
      <div className="hero">
        <div className="wrap py-12 lg:py-16">
          <div className="label">Bayshore services</div>
          <h1 className="mt-4 text-4xl sm:text-5xl xl:text-6xl font-black tracking-tight text-slate-900">
            Design, engineering and growth under one roof.
          </h1>
          <p className="mt-4 max-w-2xl text-base sm:text-lg text-slate-600">
            From Search Engine Optimization and AI search visibility to custom
            web apps and conversion-focused websites—choose the capabilities
            that fit your stage.
          </p>
        </div>
      </div>
      <Services />
    </main>
  );
}
