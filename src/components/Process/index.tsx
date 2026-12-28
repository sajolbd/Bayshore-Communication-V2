import { Section } from "../Shared";
import AnimatedCounter from "../Shared/AnimatedCounter";
import Reveal from "../Shared/Reveal";
import {
  RiCompass3Line,
  RiPencilRuler2Line,
  RiCodeSSlashLine,
  RiRocket2Line,
  RiLineChartLine,
} from "react-icons/ri";
export default function Process() {
  return (
    <Section
      className="process-band"
      label="How we work"
      title="From the first conversation to launch."
    >
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-5">
        {(
          [
            [
              RiCompass3Line,
              "Discovery",
              "Define the audience, goals and scope together.",
              "Project brief",
            ],
            [
              RiPencilRuler2Line,
              "Design",
              "Review page layouts and try the key interactions.",
              "Prototype",
            ],
            [
              RiCodeSSlashLine,
              "Development",
              "Connect the interface, content and business tools.",
              "Staging site",
            ],
            [
              RiRocket2Line,
              "Test & launch",
              "Check devices, forms, tracking and redirects.",
              "Live website",
            ],
            [
              RiLineChartLine,
              "Growth",
              "Review search traffic and test improvements.",
              "Growth report",
            ],
          ] as const
        ).map(([Icon, t, d, m], i) => (
          <Reveal
            key={t}
            direction={i % 2 === 0 ? "left" : "right"}
            delay={i * 80}
            className="h-full"
          >
            <article className="card h-full">
              <div className="flex items-center justify-between">
                <Icon className="icon" />
                <small>
                  Step{" "}
                  <AnimatedCounter value={i + 1} padZero={2} duration={700} />
                </small>
              </div>
              <h3>{t}</h3>
              <p>{d}</p>
              <b className="mt-auto text-sm border-t border-slate-100 pt-4">
                {m}
              </b>
            </article>
          </Reveal>
        ))}
      </div>
      <p className="mt-6 text-center font-bold">
        Review each milestone before the next stage begins.
      </p>
    </Section>
  );
}
