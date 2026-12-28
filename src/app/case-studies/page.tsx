import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { RiArrowRightLine, RiArrowRightUpLine } from "react-icons/ri";
import { CtaBanner } from "@/components/Shared";
import AnimatedCounter from "@/components/Shared/AnimatedCounter";
import Reveal from "@/components/Shared/Reveal";
import { projects } from "@/components/Work/projects";
import { studies } from "./studies";

export const metadata: Metadata = {
  title: "Case Studies | Bayshore Communication",
  description:
    "Step-by-step case studies showing how Bayshore Communication designs, structures and measures client websites across healthcare, law and finance.",
};

export default function CaseStudiesPage() {
  return (
    <main>
      <div className="hero">
        <div className="wrap py-12 lg:py-16">
          <div className="label">Our work · Case studies</div>
          <h1 className="mt-4 text-4xl sm:text-5xl xl:text-6xl font-black tracking-tight text-slate-900">
            Step-by-step client case studies.
          </h1>
          <p className="mt-4 max-w-2xl text-base sm:text-lg text-slate-600">
            See the real visitor challenges, design decisions, page journeys and
            measurement plans behind our recent healthcare, legal and finance
            projects.
          </p>
        </div>
      </div>

      <section className="wrap py-12 lg:py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-7">
          {projects.map((project, i) => {
            const study = studies[project.domain];
            return (
              <Reveal
                key={project.domain}
                direction={i % 2 === 0 ? "left" : "right"}
                delay={(i % 3) * 90}
                className="h-full"
              >
                <article className="group card h-full overflow-hidden p-0! hover:border-orange-300 hover:shadow-lg transition-all duration-300">
                  <Link
                    href={"/case-studies/" + project.domain}
                    className="block overflow-hidden border-b border-slate-100"
                  >
                    <Image
                      src={"/projects/" + project.domain + ".webp"}
                      alt={project.name + " homepage"}
                      width={1088}
                      height={680}
                      unoptimized
                      className="w-full block motion-safe:transition-transform duration-500 group-hover:scale-105"
                    />
                  </Link>

                  <div className="p-6 flex flex-1 flex-col gap-3">
                    <div className="flex items-center justify-between gap-2">
                      <small>{project.category}</small>
                      <span className="font-mono text-[11px] font-bold text-slate-400">
                        <AnimatedCounter
                          value={study.steps.length + 1}
                          suffix=" steps"
                          duration={750}
                        />
                      </span>
                    </div>

                    <h2 className="my-0! text-2xl! font-extrabold tracking-tight text-slate-900 group-hover:text-orange-800 transition-colors">
                      <Link href={"/case-studies/" + project.domain}>
                        {project.name}
                      </Link>
                    </h2>

                    <p className="text-sm font-bold text-slate-800">
                      {study.headline}
                    </p>
                    <p className="text-sm text-slate-600 leading-relaxed">
                      {study.summary}
                    </p>

                    <div className="mt-2 flex flex-wrap gap-1.5">
                      {study.focusAreas.map((area) => (
                        <span
                          key={area}
                          className="rounded-lg border border-slate-200/80 bg-slate-50 px-2.5 py-1 text-xs font-semibold text-slate-700"
                        >
                          {area}
                        </span>
                      ))}
                    </div>

                    <div className="mt-auto pt-4 border-t border-slate-100 flex items-center justify-between gap-3 text-sm">
                      <Link
                        href={"/case-studies/" + project.domain}
                        className="inline-flex items-center gap-1.5 font-extrabold text-slate-900 hover:text-orange-700 transition-colors"
                      >
                        Read case study <RiArrowRightLine size={16} />
                      </Link>
                      <a
                        href={"https://www." + project.domain + ".com"}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 font-bold text-orange-800 hover:underline"
                      >
                        Live site <RiArrowRightUpLine size={15} />
                      </a>
                    </div>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>

        <CtaBanner
          className="mt-12"
          eyebrow="Start your project"
          title="Want a clear plan for your website?"
          description="Share your goals and audience, and our Tampa team will prepare a tailored proposal within 24 business hours."
          primaryLabel="Discuss your project"
          primaryHref="/contact"
          secondaryLabel="Explore services"
          secondaryHref="/services"
        />
      </section>
    </main>
  );
}
