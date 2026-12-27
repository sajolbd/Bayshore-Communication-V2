import type { Metadata } from "next";
import Process from "@/components/Process";
import Plans from "@/components/Plans";
import { Commitment, Tools } from "@/components/About";

export const metadata: Metadata = {
  title: "Why Us | Bayshore Communication",
  description:
    "See our 5-step process, technology stack, transparent engagement plans and handover commitments at Bayshore Communication.",
};

export default function WhyUsPage() {
  return (
    <main>
      <div className="hero">
        <div className="wrap py-12 lg:py-16">
          <div className="label">Why Bayshore</div>
          <h1 className="mt-4 text-4xl sm:text-5xl xl:text-6xl font-black tracking-tight text-slate-900">
            Clear process, modern tools and full ownership.
          </h1>
          <p className="mt-4 max-w-2xl text-base sm:text-lg text-slate-600">
            Review every milestone before the next stage begins—with documented
            handover, full account ownership and reporting tied to real
            enquiries.
          </p>
        </div>
      </div>
      <Process />
      <Tools />
      <Plans />
      <Commitment />
    </main>
  );
}
