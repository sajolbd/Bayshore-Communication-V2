import type { Metadata } from "next";
import Contact from "@/components/Contact";

export const metadata: Metadata = {
  title: "Contact | Bayshore Communication",
  description:
    "Send your project details, goals and timeline to get a clear estimate from Bayshore Communication in Tampa, FL.",
};

export default function ContactPage() {
  return (
    <main>
      <div className="hero">
        <div className="wrap py-12 lg:py-16">
          <div className="label">Contact Bayshore</div>
          <h1 className="mt-4 text-4xl sm:text-5xl font-black tracking-tight text-slate-900">
            Let’s talk about your project.
          </h1>
          <p className="mt-3 max-w-2xl text-base sm:text-lg text-slate-600">
            Share what you’re building, what you want to improve and the
            services you need. Our Tampa team reviews every inquiry within 24
            business hours.
          </p>
        </div>
      </div>
      <Contact />
    </main>
  );
}
