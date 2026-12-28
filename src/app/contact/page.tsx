import type { Metadata } from "next";
import {
  RiAddLine,
  RiCalendarCheckLine,
  RiChatCheckLine,
  RiCheckDoubleLine,
  RiFileList3Line,
  RiMailSendLine,
  RiPriceTag3Line,
  RiUserSearchLine,
} from "react-icons/ri";
import Contact from "@/components/Contact";
import AnimatedCounter from "@/components/Shared/AnimatedCounter";
import Reveal from "@/components/Shared/Reveal";
import { CtaBanner } from "@/components/Shared";

export const metadata: Metadata = {
  title: "Contact & Get a Proposal | Bayshore Communication",
  description:
    "Experience real results with Bayshore Communication. Submit your project brief and get a written proposal with scope, milestones and transparent pricing within 1 business day.",
};

const proposalHighlights = [
  {
    value: 3,
    suffix: " min",
    label: "Quick brief",
    detail: "Plain-English project questions",
  },
  {
    value: 1,
    suffix: " day",
    label: "Written turnaround",
    detail: "Delivered within 24 business hours",
  },
  {
    value: 0,
    suffix: "%",
    label: "Obligation",
    detail: "Review freely with your team",
  },
  {
    value: 100,
    suffix: "%",
    label: "Human review",
    detail: "Scoped manually in Tampa, FL",
  },
] as const;

const includedItems = [
  {
    Icon: RiFileList3Line,
    title: "Exactly what gets built",
    body: "Every page, feature, integration and content responsibility is spelled out up front so there is zero guesswork about what is included.",
    points: [
      "Full page & feature scope breakdown",
      "Integrations, forms & analytics setup",
      "Clear content & handover ownership",
    ],
  },
  {
    Icon: RiCalendarCheckLine,
    title: "Real delivery dates",
    body: "Instead of vague “4–6 weeks” placeholders, your proposal maps out concrete milestones across discovery, design, build and launch.",
    points: [
      "Milestone schedule tailored to your scope",
      "Built-in review & feedback checkpoints",
      "Pre-launch speed & device QA checklist",
    ],
  },
  {
    Icon: RiPriceTag3Line,
    title: "Fixed or phased pricing",
    body: "Get a clear, definitive number for a one-time build—or a structured phased plan when combining launch with ongoing SEO and support.",
    points: [
      "Transparent fixed-scope build options",
      "Optional monthly growth & maintenance tiers",
      "No hidden retainers or vendor lock-in",
    ],
  },
] as const;

const nextSteps = [
  {
    Icon: RiUserSearchLine,
    stage: "Manual team review",
    timing: "Same business day",
    body: "A senior strategist and engineer on our Tampa team read your brief carefully—never an automated template bot—to understand your real goals.",
  },
  {
    Icon: RiChatCheckLine,
    stage: "Quick clarification (if needed)",
    timing: "Focused & async",
    body: "If anything vital is missing to give you an accurate quote, we send 2–3 concise follow-up questions by email—no forced discovery sales call.",
  },
  {
    Icon: RiMailSendLine,
    stage: "Written proposal delivered",
    timing: "Within 1 business day",
    body: "You receive a structured scope, timeline and pricing breakdown straight in your inbox to review with your team at your own pace.",
  },
] as const;

const proposalFaqs = [
  [
    "Do I need to book a sales call before getting a proposal?",
    "No. Share your project details using the form above and we’ll review everything first. We only suggest a quick call if it genuinely helps clarify complex integrations or requirements.",
  ],
  [
    "What if my budget or timeline isn’t completely finalized yet?",
    "That’s completely fine—many clients reach out while still exploring options. Select “Not finalized yet” and we’ll outline realistic tiers so you can compare.",
  ],
  [
    "Is there any cost or obligation for the written proposal?",
    "None at all. The proposal is free and carries 0% obligation. You can share the scope, schedule and pricing internally before deciding whether to move forward.",
  ],
  [
    "Will we own our website, accounts and source code?",
    "Yes. Every project includes full ownership of your source code, design assets, CMS admin access and analytics accounts—documented clearly at handover with zero lock-in.",
  ],
  [
    "Can you work with an existing website or redesign?",
    "Yes. Include your current URL in the form above and we’ll audit existing pages, search traffic, redirects and speed opportunities as part of your proposal.",
  ],
] as const;

export default function ContactPage() {
  return (
    <main>
      {/* Top Hero Contact Form + Right-Side 3-Step Guide */}
      <Contact />

      {/* Reassurance Stats Strip */}
      <section className="border-b border-slate-100 bg-white">
        <div className="wrap py-8 grid grid-cols-2 lg:grid-cols-4 gap-4">
          {proposalHighlights.map((item, i) => (
            <Reveal
              key={item.label}
              direction={i % 2 === 0 ? "left" : "right"}
              delay={i * 80}
              className="h-full"
            >
              <div className="h-full rounded-2xl border border-slate-200/80 bg-slate-50/70 p-5">
                <strong className="text-3xl font-black text-[#e54d09]">
                  <AnimatedCounter
                    value={item.value}
                    suffix={item.suffix}
                    duration={900}
                  />
                </strong>
                <div className="mt-1.5 font-extrabold text-sm text-slate-900">
                  {item.label}
                </div>
                <p className="mt-0.5 text-xs text-slate-500">{item.detail}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Section 1: What's Included in Your Proposal */}
      <section className="band bg-white!">
        <div className="wrap">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-10">
            <Reveal direction="left">
              <div className="label">What’s included</div>
              <h2 className="mb-0!">
                A concrete plan — not a napkin estimate.
              </h2>
            </Reveal>
            <Reveal direction="right" delay={100}>
              <p className="max-w-md text-slate-600 lg:text-right">
                Every proposal is written specifically for your project so you
                know what gets built, when it ships and what it costs.
              </p>
            </Reveal>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {includedItems.map(({ Icon, title, body, points }, i) => (
              <Reveal
                key={title}
                direction={i % 2 === 0 ? "left" : "right"}
                delay={i * 100}
                className="h-full"
              >
                <article className="card h-full p-7 hover:border-orange-300 hover:shadow-md transition-all">
                  <div className="flex items-center justify-between">
                    <div className="grid size-12 place-items-center rounded-2xl bg-orange-50 text-orange-700 border border-orange-100">
                      <Icon size={23} />
                    </div>
                    <span className="font-mono text-xs font-bold text-slate-400">
                      <AnimatedCounter
                        value={i + 1}
                        padZero={2}
                        duration={700}
                      />
                    </span>
                  </div>
                  <h3 className="text-xl! sm:text-2xl! mt-1">{title}</h3>
                  <p className="text-sm sm:text-[15px]">{body}</p>
                  <ul className="mt-auto pt-4 border-t border-slate-100 space-y-2">
                    {points.map((pt) => (
                      <li
                        key={pt}
                        className="flex items-start gap-2 text-sm text-slate-700 font-semibold"
                      >
                        <RiCheckDoubleLine
                          size={17}
                          className="text-orange-700 shrink-0 mt-0.5"
                        />
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Section 2: What Happens Next */}
      <section className="band">
        <div className="wrap">
          <Reveal direction="left" className="max-w-2xl mb-10">
            <div className="label">What happens next</div>
            <h2 className="mb-3!">
              From your brief to a clear proposal in 3 simple steps.
            </h2>
            <p>
              No automated bots or endless back-and-forth—just a clear, human
              review from our Tampa team.
            </p>
          </Reveal>

          <div className="grid md:grid-cols-3 gap-6">
            {nextSteps.map(({ Icon, stage, timing, body }, i) => (
              <Reveal
                key={stage}
                direction={i % 2 === 0 ? "left" : "right"}
                delay={i * 100}
                className="h-full"
              >
                <article className="card h-full p-7">
                  <div className="flex items-center justify-between gap-3">
                    <div className="grid size-12 place-items-center rounded-2xl bg-orange-50 text-orange-700 border border-orange-100">
                      <Icon size={22} />
                    </div>
                    <small>
                      Step{" "}
                      <AnimatedCounter
                        value={i + 1}
                        padZero={2}
                        duration={700}
                      />
                    </small>
                  </div>
                  <h3 className="text-xl! mt-1">{stage}</h3>
                  <p className="text-sm sm:text-[15px]">{body}</p>
                  <div className="mt-auto pt-4 border-t border-slate-100 font-mono text-xs font-bold uppercase tracking-wider text-orange-800">
                    {timing}
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Section 3: Proposal FAQs + Bottom CTA */}
      <section className="band bg-white!">
        <div className="wrap">
          <Reveal direction="left" className="max-w-2xl mb-8">
            <div className="label">Proposal questions</div>
            <h2 className="mb-0!">Common questions before you submit.</h2>
          </Reveal>

          <div className="max-w-4xl space-y-3">
            {proposalFaqs.map(([q, a], i) => (
              <Reveal
                key={q}
                direction={i % 2 === 0 ? "left" : "right"}
                delay={i * 60}
              >
                <details
                  name="proposal-faq"
                  className="group border border-slate-200 bg-white rounded-xl p-5 open:border-orange-300"
                >
                  <summary className="flex items-center gap-3 cursor-pointer font-extrabold sm:text-lg list-none">
                    <span className="text-sm text-orange-700 font-mono">
                      <AnimatedCounter
                        value={i + 1}
                        prefix="#"
                        padZero={2}
                        duration={700}
                      />
                    </span>
                    {q}
                    <RiAddLine
                      className="ml-auto shrink-0 text-primary transition-transform duration-200 group-open:rotate-45"
                      size={21}
                    />
                  </summary>
                  <p className="mt-4 sm:pl-10">{a}</p>
                </details>
              </Reveal>
            ))}
          </div>

          <CtaBanner
            className="mt-12"
            eyebrow="Prefer to browse first?"
            title="See our recent work & step-by-step case studies."
            description="Explore how we structure websites, search visibility and booking journeys for healthcare, legal and finance clients."
            primaryLabel="View case studies"
            primaryHref="/case-studies"
            secondaryLabel="Explore services"
            secondaryHref="/services"
          />
        </div>
      </section>
    </main>
  );
}
