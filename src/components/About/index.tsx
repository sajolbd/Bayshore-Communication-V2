import type { IconType } from "react-icons";
import {
  RiTeamLine,
  RiSpeedUpLine,
  RiShieldCheckLine,
  RiKey2Line,
  RiCheckLine,
  RiShoppingBag3Line,
  RiCloudLine,
  RiScales3Line,
  RiHeartPulseLine,
  RiBriefcase4Line,
  RiGraduationCapLine,
  RiHome4Line,
  RiPlaneLine,
  RiCodeSSlashLine,
  RiLineChartLine,
  RiMegaphoneLine,
  RiLockPasswordLine,
} from "react-icons/ri";
import { CtaBanner, Section } from "../Shared";
import Reveal from "../Shared/Reveal";
type Feature = [IconType, string, string, string];
const reasons: Feature[] = [
  [
    RiTeamLine,
    "One project team",
    "Designers, developers and marketers work from one plan and share a point of contact.",
    "Shared roadmap",
  ],
  [
    RiSpeedUpLine,
    "Fast on mobile",
    "We check load time, image size and layout stability on smaller screens.",
    "Performance checks",
  ],
  [
    RiShieldCheckLine,
    "Safer launches",
    "Access reviews, backups and form tests are part of launch preparation.",
    "Launch checklist",
  ],
  [
    RiKey2Line,
    "Your accounts",
    "We document where your code, assets and analytics live and how to access them.",
    "Clear handover",
  ],
];
const sectors: Feature[] = [
  [
    RiShoppingBag3Line,
    "Retail & e-commerce",
    "Help shoppers compare products and finish checkout on a phone.",
    "Online sales",
  ],
  [
    RiCloudLine,
    "SaaS & startups",
    "Show how the product works and guide teams into a trial.",
    "Product demos",
  ],
  [
    RiScales3Line,
    "Law firms",
    "Connect prospective clients with practice areas, attorney profiles and case reviews.",
    "Case reviews",
  ],
  [
    RiHeartPulseLine,
    "Healthcare",
    "Explain care options and make the first appointment easy to find.",
    "Patient booking",
  ],
  [
    RiBriefcase4Line,
    "Professional services",
    "Organize legal and financial services around client questions.",
    "Consultations",
  ],
  [
    RiGraduationCapLine,
    "Education & nonprofits",
    "Bring courses, applications and events together in one place.",
    "Registration",
  ],
  [
    RiHome4Line,
    "Real estate",
    "Let buyers explore properties and schedule a viewing.",
    "Property listings",
  ],
  [
    RiPlaneLine,
    "Travel & hospitality",
    "Connect destination guides with availability and reservations.",
    "Direct bookings",
  ],
];
function Features({ items }: { items: Feature[] }) {
  return (
    <div className="feature-grid">
      {items.map(([Icon, title, body, tag], i) => (
        <Reveal
          key={title}
          direction={i % 2 === 0 ? "left" : "right"}
          delay={(i % 4) * 80}
          className="h-full"
        >
          <article className="card h-full">
            <Icon className="icon" />
            <h3>{title}</h3>
            <p>{body}</p>
            <small className="mt-auto pt-3 border-t border-slate-100">
              {tag}
            </small>
          </article>
        </Reveal>
      ))}
    </div>
  );
}
export default function About() {
  return (
    <Section
      label="Why Bayshore"
      title="One team from first draft to launch."
    >
      <Features items={reasons} />
      <CtaBanner
        eyebrow="Ready to build?"
        title="Have a website or an idea to build on?"
        description="Share your goals or existing site—we’ll map out a clear roadmap from first draft to launch."
        primaryLabel="Start your project"
        primaryHref="/contact"
        secondaryLabel="View case studies"
        secondaryHref="/case-studies"
      />
    </Section>
  );
}
export function Industries() {
  return (
    <Section
      label="Who we work with"
      title="Industries we design and develop for."
    >
      <Features items={sectors} />
    </Section>
  );
}
export function Tools() {
  return (
    <Section
      label="Under the hood"
      title="The tools behind each project."
    >
      <div className="feature-grid">
        {(
          [
            [
              RiCodeSSlashLine,
              "Development",
              ["React & Next.js", "TypeScript", "Tailwind CSS", "WordPress"],
            ],
            [
              RiLineChartLine,
              "SEO & analytics",
              [
                "Google Search Console",
                "Google Analytics 4",
                "PageSpeed Insights",
                "Google Tag Manager",
              ],
            ],
            [
              RiMegaphoneLine,
              "Marketing",
              [
                "Google Ads",
                "Meta Ads Manager",
                "Email automation",
                "CRM integrations",
              ],
            ],
            [
              RiLockPasswordLine,
              "Site protection",
              [
                "Managed backups",
                "HTTPS configuration",
                "Access controls",
                "Uptime monitoring",
              ],
            ],
          ] as const
        ).map(([Icon, title, list], i) => (
          <Reveal
            key={title}
            direction={i % 2 === 0 ? "left" : "right"}
            delay={i * 80}
            className="h-full"
          >
            <article className="card h-full">
              <Icon className="icon" />
              <h3>{title}</h3>
              {list.map((t) => (
                <div
                  key={t}
                  className="flex gap-2 text-slate-600 items-center text-sm"
                >
                  <RiCheckLine className="text-teal-700" size={16} />
                  {t}
                </div>
              ))}
            </article>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
export function Commitment() {
  return (
    <Section
      label="Our commitment"
      title="What you can expect from Bayshore."
    >
      <Features
        items={[
          [
            RiKey2Line,
            "Ownership",
            "Get the agreed project files and access to your accounts at handover.",
            "Project files",
          ],
          [
            RiLineChartLine,
            "Useful reporting",
            "See which channels brought visitors, calls and completed forms.",
            "Measurable goals",
          ],
          [
            RiSpeedUpLine,
            "Clear timelines",
            "Review milestones and dependencies before development begins.",
            "Delivery plan",
          ],
          [
            RiTeamLine,
            "A smooth transition",
            "Give your team the training and documentation to manage daily updates.",
            "Team walkthrough",
          ],
        ]}
      />
    </Section>
  );
}
