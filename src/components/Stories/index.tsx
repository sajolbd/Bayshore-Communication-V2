"use client";
import { useState } from "react";
import {
  RiArrowLeftLine,
  RiArrowRightLine,
  RiBookOpenLine,
} from "react-icons/ri";
import { Section } from "../Shared";
const stories = [
  [
    "Trip Law",
    "Immigration law",
    "How can someone abroad find the right attorney?",
    "The website brings immigration services and consultation options together so visitors can start a conversation from another country.",
  ],
  [
    "Apex Advisor Group",
    "Accounting",
    "How do you introduce an advisory team online?",
    "The firm organizes services by task and industry so visitors can find relevant bookkeeping options before scheduling a meeting.",
  ],
  [
    "Catflix",
    "Pet care",
    "How do you reach new pet owners?",
    "Bayshore worked with Catflix on digital marketing from its early days, focusing on the interests of cat owners and ways to reach them online.",
  ],
];
export default function Stories() {
  const [start, set] = useState(0);
  return (
    <Section
      label="Client stories"
      title="The questions behind our projects."
    >
      <div className="flex gap-2 mb-5 justify-end">
        {[RiArrowLeftLine, RiArrowRightLine].map((Icon, i) => (
          <button
            key={i}
            aria-label={i ? "Next story" : "Previous story"}
            onClick={() =>
              set((start + (i ? 1 : -1) + stories.length) % stories.length)
            }
            className="p-3 bg-white border border-slate-200 rounded-full hover:border-primary cursor-pointer"
          >
            <Icon size={18} />
          </button>
        ))}
      </div>
      <div
        className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
        aria-live="polite"
      >
        {stories.map((_, i) => {
          const [client, industry, q, body] =
            stories[(start + i) % stories.length];
          return (
            <article
              className={
                "card " +
                (i === 2
                  ? "hidden! lg:flex!"
                  : i === 1
                    ? "hidden! md:flex!"
                    : "")
              }
              key={client}
            >
              <RiBookOpenLine className="text-primary" size={24} />
              <h3 className="text-xl!">{q}</h3>
              <p>{body}</p>
              <div className="mt-auto border-t border-slate-100 pt-4">
                <b>{client}</b>
                <p className="text-sm">{industry}</p>
              </div>
            </article>
          );
        })}
      </div>
    </Section>
  );
}
