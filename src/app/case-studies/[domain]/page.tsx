import Image from "next/image";
import Link from "next/link";
import type { IconType } from "react-icons";
import {
  RiArrowLeftLine,
  RiArrowRightLine,
  RiArrowRightUpLine,
  RiBarChart2Line,
  RiCheckLine,
  RiCheckboxCircleLine,
  RiCompass3Line,
  RiStackLine,
  RiRouteLine,
  RiFocus3Line,
  RiTeamLine,
} from "react-icons/ri";
import { notFound } from "next/navigation";
import { CtaBanner } from "@/components/Shared";
import Reveal from "@/components/Shared/Reveal";
import { projects } from "@/components/Work/projects";
import { studies } from "../studies";
import StepOutline from "./StepOutline";

type Props = { params: Promise<{ domain: string }> };

const stepIcons: readonly IconType[] = [
  RiCompass3Line,
  RiStackLine,
  RiRouteLine,
  RiCheckboxCircleLine,
];

export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map(({ domain }) => ({ domain }));
}

function findProject(domain: string) {
  const index = projects.findIndex((p) => p.domain === domain);
  if (index < 0) notFound();
  const project = projects[index];
  const prev = projects[(index - 1 + projects.length) % projects.length];
  const next = projects[(index + 1) % projects.length];
  return {
    project,
    study: studies[project.domain],
    prev,
    next,
  };
}

export async function generateMetadata({ params }: Props) {
  const { project, study } = findProject((await params).domain);
  return {
    title: project.name + " Case Study | Bayshore Communication",
    description: study.headline + ". " + study.summary,
  };
}

export default async function CaseStudy({ params }: Props) {
  const { project, study, prev, next } = findProject((await params).domain);
  const measureStepNumber = String(study.steps.length + 1).padStart(2, "0");

  return (
    <main>
      <article>
        {/* Hero */}
        <div className="hero">
          <div className="wrap py-10 lg:py-16 grid gap-10 lg:grid-cols-2 items-center">
            <Reveal direction="left">
              <div>
                <Link
                  href="/case-studies"
                  className="inline-flex items-center gap-2 text-sm font-bold mb-8 text-slate-700 hover:text-orange-800 transition-colors"
                >
                  <RiArrowLeftLine size={16} />
                  All case studies
                </Link>
                <div className="label">{project.category} · Case study</div>
                <h1 className="my-4 text-4xl sm:text-5xl xl:text-6xl tracking-tight font-black text-slate-900">
                  {project.name}
                </h1>
                <p className="text-xl sm:text-2xl font-bold text-slate-800 mb-4 leading-snug">
                  {study.headline}
                </p>
                <p className="text-base sm:text-lg text-slate-600 mb-7 max-w-xl">
                  {study.summary}
                </p>
                <div className="flex flex-wrap gap-3">
                  <a
                    href={"https://www." + project.domain + ".com"}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn dark-btn"
                  >
                    Visit live site <RiArrowRightUpLine size={18} />
                  </a>
                  <Link href="/contact" className="btn">
                    Start a similar project <RiArrowRightLine size={18} />
                  </Link>
                </div>
              </div>
            </Reveal>

            <Reveal direction="right" delay={120}>
              <div className="rounded-2xl overflow-hidden shadow-xl border border-slate-200 bg-white">
                <div className="flex items-center gap-2 px-4 py-2.5 bg-slate-50 border-b border-slate-200">
                  <span className="size-2.5 rounded-full bg-slate-300" />
                  <span className="size-2.5 rounded-full bg-slate-300" />
                  <span className="size-2.5 rounded-full bg-slate-300" />
                  <span className="ml-2 text-xs font-mono text-slate-500 truncate">
                    www.{project.domain}.com
                  </span>
                </div>
                <Image
                  src={"/projects/" + project.domain + ".webp"}
                  alt={project.name + " homepage"}
                  width={1088}
                  height={680}
                  unoptimized
                  loading="eager"
                  className="w-full block"
                />
              </div>
            </Reveal>
          </div>
        </div>

        {/* Project Snapshot */}
        <section
          aria-label="Project overview"
          className="border-b border-slate-100 bg-white"
        >
          <div className="wrap py-8 grid md:grid-cols-3 gap-5">
            <div className="rounded-2xl border border-slate-200/80 bg-slate-50/70 p-5 flex flex-col gap-2">
              <div className="flex items-center gap-2 text-orange-800 font-mono text-xs font-bold uppercase tracking-widest">
                <RiTeamLine size={15} />
                Audience
              </div>
              <p className="text-sm sm:text-[15px] font-semibold text-slate-800">
                {study.audience}
              </p>
            </div>
            <div className="rounded-2xl border border-slate-200/80 bg-slate-50/70 p-5 flex flex-col gap-2">
              <div className="flex items-center gap-2 text-orange-800 font-mono text-xs font-bold uppercase tracking-widest">
                <RiFocus3Line size={15} />
                Primary goal
              </div>
              <p className="text-sm sm:text-[15px] font-semibold text-slate-800">
                {study.primaryGoal}
              </p>
            </div>
            <div className="rounded-2xl border border-slate-200/80 bg-slate-50/70 p-5 flex flex-col gap-2.5">
              <div className="flex items-center gap-2 text-orange-800 font-mono text-xs font-bold uppercase tracking-widest">
                <RiStackLine size={15} />
                Key focus areas
              </div>
              <div className="flex flex-wrap gap-2">
                {study.focusAreas.map((area) => (
                  <span
                    key={area}
                    className="inline-flex items-center rounded-full bg-white border border-slate-200 px-3 py-1 text-xs font-bold text-slate-700"
                  >
                    {area}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Step-by-step Walkthrough */}
        <div className="wrap py-12 lg:py-16">
          <div className="max-w-2xl mb-10">
            <div className="label">Step-by-step walkthrough</div>
            <h2 className="mb-3!">How the experience comes together.</h2>
            <p className="text-base sm:text-lg">
              Follow the project from initial visitor friction to the final site
              structure and what to measure next.
            </p>
          </div>

          <div className="grid lg:grid-cols-[270px_1fr] gap-8 lg:gap-12 items-start">
            {/* Sticky Step Index */}
            <aside className="lg:sticky lg:top-28 space-y-5">
              <StepOutline
                items={[
                  ...study.steps.map((step, i) => ({
                    key: step.id,
                    number: String(i + 1).padStart(2, "0"),
                    label: step.phase,
                  })),
                  {
                    key: "measure",
                    number: measureStepNumber,
                    label: "What to measure next",
                  },
                ]}
              />

              <div className="rounded-2xl border border-slate-200 bg-white p-5 space-y-3">
                <small>{project.focus}</small>
                <p className="text-sm text-slate-600">{project.detail}</p>
                <a
                  href={"https://www." + project.domain + ".com"}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-sm font-bold text-orange-800 hover:underline"
                >
                  Open live website <RiArrowRightUpLine size={15} />
                </a>
              </div>
            </aside>

            {/* Step Cards */}
            <div className="space-y-6">
              {study.steps.map((step, i) => {
                const Icon = stepIcons[i % stepIcons.length];
                const stepNumber = String(i + 1).padStart(2, "0");

                return (
                  <Reveal
                    key={step.id}
                    direction={i % 2 === 0 ? "left" : "right"}
                    delay={60}
                  >
                    <section
                      data-step={step.id}
                      className="card p-6 sm:p-8 scroll-mt-28"
                    >
                      <div className="flex items-center justify-between gap-4">
                        <div className="flex items-center gap-3">
                          <span className="inline-flex items-center justify-center rounded-lg bg-slate-900 px-2.5 py-1 font-mono text-xs font-bold tracking-wider text-white">
                            STEP {stepNumber}
                          </span>
                          <small>{step.phase}</small>
                        </div>
                        <Icon className="icon shrink-0" />
                      </div>

                      <h3 className="text-2xl! sm:text-[26px]! leading-snug text-slate-900">
                        {step.title}
                      </h3>
                      <p className="text-base sm:text-[17px] leading-relaxed text-slate-600">
                        {step.body}
                      </p>

                      <div className="mt-1 rounded-xl bg-slate-50 border border-slate-100 p-4 sm:p-5">
                        <p className="font-mono text-[11px] font-bold uppercase tracking-widest text-slate-500 mb-3">
                          Key takeaways
                        </p>
                        <ul className="space-y-2.5">
                          {step.points.map((point) => (
                            <li
                              key={point}
                              className="flex items-start gap-2.5 text-sm sm:text-[15px] text-slate-700 leading-relaxed"
                            >
                              <RiCheckLine
                                size={17}
                                className="text-orange-700 shrink-0 mt-1"
                              />
                              <span>{point}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </section>
                  </Reveal>
                );
              })}

              {/* Step 05: Measurement */}
              <Reveal direction="right" delay={80}>
                <section
                  data-step="measure"
                  className="rounded-2xl border border-orange-200 border-l-4 border-l-primary bg-orange-50/70 p-6 sm:p-8 shadow-sm scroll-mt-28 flex flex-col gap-4"
                >
                <div className="flex items-center justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <span className="inline-flex items-center justify-center rounded-lg bg-primary px-2.5 py-1 font-mono text-xs font-bold tracking-wider text-slate-950">
                      STEP {measureStepNumber}
                    </span>
                    <small>What to measure next</small>
                  </div>
                  <div className="size-12 p-3 bg-white text-orange-700 rounded-xl border border-orange-100 shrink-0 flex items-center justify-center">
                    <RiBarChart2Line size={24} />
                  </div>
                </div>

                <h3 className="font-extrabold text-2xl sm:text-[26px] tracking-tight text-slate-900 leading-snug">
                  {study.measure.title}
                </h3>
                <p className="text-base sm:text-[17px] leading-relaxed text-slate-700">
                  {study.measure.body}
                </p>

                <div className="rounded-xl bg-white/85 border border-orange-100 p-4 sm:p-5">
                  <p className="font-mono text-[11px] font-bold uppercase tracking-widest text-orange-800 mb-3">
                    Recommended checkpoints
                  </p>
                  <ul className="space-y-2.5">
                    {study.measure.checkpoints.map((checkpoint) => (
                      <li
                        key={checkpoint}
                        className="flex items-start gap-2.5 text-sm sm:text-[15px] text-slate-700 leading-relaxed"
                      >
                        <RiCheckLine
                          size={17}
                          className="text-orange-700 shrink-0 mt-1"
                        />
                        <span>{checkpoint}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </section>
              </Reveal>
            </div>
          </div>
        </div>
      </article>

      {/* CTA Banner + Prev/Next Navigation */}
      <div className="wrap pb-16 space-y-8">
        <CtaBanner
          className="mt-0"
          eyebrow="Work with Bayshore"
          title="Planning a similar website or redesign?"
          description="Share your goals and audience, and we’ll map out a clear step-by-step plan for your project."
          primaryLabel="Discuss your project"
          primaryHref="/contact"
          secondaryLabel="All case studies"
          secondaryHref="/case-studies"
        />

        <nav
          aria-label="Case study navigation"
          className="grid sm:grid-cols-2 gap-4"
        >
          <Link
            href={"/case-studies/" + prev.domain}
            className="group rounded-2xl border border-slate-200 bg-white p-5 hover:border-orange-200 hover:shadow-sm transition flex flex-col gap-1"
          >
            <small className="text-slate-500!">
              <RiArrowLeftLine size={14} /> Previous case study
            </small>
            <span className="font-extrabold text-lg text-slate-900 group-hover:text-orange-800 transition-colors">
              {prev.name}
            </span>
            <span className="text-sm text-slate-500">{prev.category}</span>
          </Link>
          <Link
            href={"/case-studies/" + next.domain}
            className="group rounded-2xl border border-slate-200 bg-white p-5 hover:border-orange-200 hover:shadow-sm transition flex flex-col sm:items-end gap-1 sm:text-right"
          >
            <small className="text-slate-500!">
              Next case study <RiArrowRightLine size={14} />
            </small>
            <span className="font-extrabold text-lg text-slate-900 group-hover:text-orange-800 transition-colors">
              {next.name}
            </span>
            <span className="text-sm text-slate-500">{next.category}</span>
          </Link>
        </nav>
      </div>
    </main>
  );
}
