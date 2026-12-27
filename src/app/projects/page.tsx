import type { Metadata } from "next";
import Work from "@/components/Work";
import Stories from "@/components/Stories";

export const metadata: Metadata = {
  title: "Projects | Bayshore Communication",
  description:
    "Browse recent websites and digital growth projects built by Bayshore Communication across healthcare, law and finance.",
};

export default function ProjectsPage() {
  return (
    <main>
      <div className="hero">
        <div className="wrap py-12 lg:py-16">
          <div className="label">Our work · Projects</div>
          <h1 className="mt-4 text-4xl sm:text-5xl xl:text-6xl font-black tracking-tight text-slate-900">
            Selected websites built to convert.
          </h1>
          <p className="mt-4 max-w-2xl text-base sm:text-lg text-slate-600">
            Filter recent launches across healthcare, legal and financial
            services, preview live sites or dive into step-by-step case studies.
          </p>
        </div>
      </div>
      <Work />
      <Stories />
    </main>
  );
}
