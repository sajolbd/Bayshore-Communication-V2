import Link from "next/link";
import { Section } from "../Shared";
import AnimatedCounter from "../Shared/AnimatedCounter";
import Reveal from "../Shared/Reveal";
import { RiCheckboxCircleFill } from "react-icons/ri";
export default function Plans() {
  return (
    <Section
      label="Ways to work together"
      title="Choose the support your business needs."
    >
      <div className="grid lg:grid-cols-3 gap-6">
        {(
          [
            [
              "One-time build",
              "For a new site or a focused redesign.",
              [
                "Discovery and page design",
                "Responsive development",
                "Launch and handover",
              ],
              "Plan a build",
            ],
            [
              "Build & growth",
              "For teams that need marketing after launch.",
              [
                "Everything in the initial build",
                "SEO and campaign management",
                "Monthly performance reviews",
              ],
              "Discuss growth",
            ],
            [
              "Ongoing support",
              "For an existing website that needs care.",
              [
                "Technical audit and priority fixes",
                "Content and software updates",
                "Backup and uptime checks",
              ],
              "Request support",
            ],
          ] as const
        ).map(([t, d, list, cta], i) => (
          <Reveal
            key={t}
            direction={i === 0 ? "left" : i === 2 ? "right" : "up"}
            delay={i * 100}
            className="h-full"
          >
            <article
              className={
                "card h-full " +
                (i === 1 ? "border-primary! bg-orange-50/50!" : "")
              }
            >
              <small>
                Option{" "}
                <AnimatedCounter value={i + 1} padZero={2} duration={700} />
              </small>
              <h3>{t}</h3>
              <p>{d}</p>
              <ul className="grid gap-3 border-t border-slate-200 py-5">
                {list.map((v) => (
                  <li className="flex gap-2 items-center" key={v}>
                    <RiCheckboxCircleFill
                      className="text-teal-700 shrink-0"
                      size={18}
                    />
                    {v}
                  </li>
                ))}
              </ul>
              <Link
                className={"mt-auto btn " + (i === 1 ? "" : "dark-btn")}
                href="/contact"
              >
                {cta}
              </Link>
            </article>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
