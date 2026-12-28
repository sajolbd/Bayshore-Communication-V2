import { RiAddLine } from "react-icons/ri";
import { CtaBanner, Section } from "../Shared";
import AnimatedCounter from "../Shared/AnimatedCounter";
import Reveal from "../Shared/Reveal";
const questions = [
  [
    "Should I choose WordPress or a custom website?",
    "WordPress works well for teams that edit pages frequently. A custom build can suit complex account features, dashboards or integrations. We compare both against your editing needs and budget.",
  ],
  [
    "How much does a website cost?",
    "Page count, design complexity, integrations and content all affect cost. Share an example and your must-have features so we can prepare an estimate.",
  ],
  [
    "How long will my project take?",
    "We map design, development, review and testing milestones after discovery. Content readiness and the number of integrations affect the launch date.",
  ],
  [
    "Can you redesign my existing website?",
    "Yes. We review current traffic and important URLs before planning the new structure, redirects and content migration.",
  ],
  [
    "Will the website work on phones?",
    "We design for smaller screens and test navigation, forms, images and key actions across phone, tablet and laptop sizes.",
  ],
  [
    "What does SEO include?",
    "Technical checks, search intent research, content planning and measurement of qualified enquiries. We agree on priorities after reviewing your site.",
  ],
  [
    "Can AI work with our current tools?",
    "We check your CRM and application APIs, then test one workflow with sample data before connecting live accounts.",
  ],
  [
    "Can you maintain the website after launch?",
    "Yes. Choose support for updates and monitoring or combine it with search and marketing work.",
  ],
  [
    "Can our team edit content?",
    "We can set up editable pages and provide a walkthrough so your team can publish changes.",
  ],
  [
    "How do we get started?",
    "Send your website address, main goal, preferred timeline and any examples you like using the project form below.",
  ],
];
export default function FAQ() {
  return (
    <Section
      label="Common questions"
      title="Frequently asked questions"
    >
      <div className="mx-auto max-w-5xl space-y-3">
        {questions.map(([q, a], i) => (
          <Reveal
            key={q}
            direction={i % 2 === 0 ? "left" : "right"}
            delay={(i % 4) * 50}
          >
            <details
              name="faq"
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
        <CtaBanner
          className="mt-10"
          eyebrow="Still have a question?"
          title="Let’s talk through your project."
          description="Ask about timelines, pricing, WordPress vs. custom builds or anything else—our Tampa team replies within 24 business hours."
          primaryLabel="Ask us directly"
          primaryHref="/contact"
          secondaryLabel="Explore services"
          secondaryHref="/services"
        />
      </div>
    </Section>
  );
}
