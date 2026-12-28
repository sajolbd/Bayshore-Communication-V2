"use client";
import Link from "next/link";
import Image from "next/image";
import { useState, useRef } from "react";
import {
  RiArrowRightUpLine,
  RiArrowRightLine,
  RiCloseLine,
} from "react-icons/ri";
import { Section } from "../Shared";
import AnimatedCounter from "../Shared/AnimatedCounter";
import Reveal from "../Shared/Reveal";
import { projects } from "./projects";

type Project = (typeof projects)[number];
const categories = ["All", ...new Set(projects.map((p) => p.category))];
function Visit({ project }: { project: Project }) {
  return (
    <a
      className="inline-flex gap-1 items-center font-bold text-orange-800 hover:underline"
      href={`https://www.${project.domain}.com`}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={"Live site for " + project.name}
    >
      Live site <RiArrowRightUpLine size={17} />
    </a>
  );
}
export default function Work() {
  const [filter, setFilter] = useState("All");
  const [expanded, expand] = useState(false);
  const [selected, select] = useState<Project>(projects[0]);
  const dialog = useRef<HTMLDialogElement>(null);
  const sectionTop = useRef<HTMLDivElement>(null);
  const results = projects.filter(
    (p) => filter === "All" || p.category === filter,
  );
  return (
    <Section
      label="Selected projects"
      title="Recent work across healthcare, law and finance."
    >
      <div ref={sectionTop} className="flex gap-2 sm:gap-3 flex-wrap mb-8">
        {categories.map((c) => (
          <button
            key={c}
            aria-pressed={filter === c}
            onClick={() => {
              setFilter(c);
              expand(false);
            }}
            className="cursor-pointer border border-slate-200 rounded-full px-4 py-2 text-sm font-bold hover:border-primary aria-pressed:bg-slate-900 aria-pressed:text-white"
          >
            {c}{" "}
            <span className="ml-1 opacity-80">
              <AnimatedCounter
                value={
                  c === "All"
                    ? projects.length
                    : projects.filter((p) => p.category === c).length
                }
                duration={750}
              />
            </span>
          </button>
        ))}
      </div>
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {results.slice(0, expanded ? results.length : 3).map((p, i) => (
          <Reveal
            key={p.domain}
            direction={i % 2 === 0 ? "left" : "right"}
            delay={(i % 3) * 90}
            className="h-full"
          >
            <article className="card h-full overflow-hidden group hover:shadow-lg transition-shadow">
              <button
                aria-label={"Preview " + p.name}
                className="-mx-6 -mt-6 overflow-hidden cursor-pointer border-b border-slate-100"
                onClick={() => {
                  select(p);
                  dialog.current?.showModal();
                }}
              >
                <Image
                  src={"/projects/" + p.domain + ".webp"}
                  width={1088}
                  height={680}
                  unoptimized
                  alt={p.name + " homepage"}
                  className="w-full motion-safe:transition-transform duration-500 group-hover:scale-105"
                />
              </button>
              <small>{p.category}</small>
              <h3>{p.name}</h3>
              <p>{p.description}</p>
              <div className="flex flex-wrap items-center justify-between gap-3 mt-auto pt-4 border-t border-slate-100 text-sm">
                <Link
                  href={"/case-studies/" + p.domain}
                  className="font-bold flex gap-2 items-center hover:text-orange-700"
                  aria-label={"Case study for " + p.name}
                >
                  Case study <RiArrowRightLine size={16} />
                </Link>
                <Visit project={p} />
              </div>
            </article>
          </Reveal>
        ))}
      </div>
      {results.length > 3 && (
        <div className="text-center mt-8">
          <button
            className="btn dark-btn"
            aria-expanded={expanded}
            onClick={() => {
              expand(!expanded);
              if (expanded) sectionTop.current?.scrollIntoView();
            }}
          >
            {expanded ? "Show fewer projects" : "View all projects"}{" "}
            <RiArrowRightLine size={18} />
          </button>
        </div>
      )}
      <dialog
        ref={dialog}
        aria-label={selected.name}
        className="m-auto rounded-2xl w-[92%] max-w-2xl backdrop:bg-slate-950/70"
        onClick={(e) => {
          if (e.target === dialog.current) dialog.current.close();
        }}
      >
        <div className="relative">
          <button
            className="absolute right-3 top-3 p-2 shadow bg-white rounded-full cursor-pointer"
            aria-label="Close preview"
            onClick={() => dialog.current?.close()}
          >
            <RiCloseLine size={22} />
          </button>
          <Image
            src={"/projects/" + selected.domain + ".webp"}
            width={1088}
            height={680}
            alt=""
            unoptimized
          />
          <div className="p-6 grid gap-3">
            <small>{selected.focus}</small>
            <h3 className="font-bold text-2xl">{selected.name}</h3>
            <p>{selected.detail}</p>
            <div className="flex justify-between gap-3 flex-wrap">
              <Link
                className="font-bold hover:text-orange-700"
                href={"/case-studies/" + selected.domain}
                onClick={() => dialog.current?.close()}
              >
                Read case study →
              </Link>
              <Visit project={selected} />
            </div>
          </div>
        </div>
      </dialog>
    </Section>
  );
}
