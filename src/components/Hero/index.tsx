import Link from "next/link";
import { RiArrowRightLine } from "react-icons/ri";
import { catalog } from "../Header/catalog";
import AnimatedCounter from "../Shared/AnimatedCounter";
import Reveal from "../Shared/Reveal";

export default function Hero() {
  return (
    <>
      <section className="hero">
        <div className="wrap py-14 lg:py-24">
          <div className="mx-auto flex max-w-4xl flex-col items-center text-center">
            <Reveal direction="left">
              <div className="label justify-center">
                Web development, AI &amp; digital marketing
              </div>
              <h1 className="mt-5 text-[36px] sm:text-5xl xl:text-6xl font-extrabold tracking-tight leading-[1.12] text-slate-900">
                A website that brings in business{" "}
                <span className="italic font-medium text-[#e54d09]">
                  — with SEO, design and AI working together.
                </span>
              </h1>
            </Reveal>
            <Reveal direction="right" delay={100}>
              <p className="my-6 max-w-2xl text-base sm:text-lg">
                Bayshore Communication builds websites and software for clinics,
                law firms and growing businesses. We help customers find you in
                search, book a consultation and get a timely response through
                AI-assisted follow-up.
              </p>
            </Reveal>
            <Reveal direction="left" delay={180} className="w-full sm:w-auto">
              <div className="flex w-full flex-col justify-center gap-3.5 sm:w-auto sm:flex-row">
                <Link href="/contact" className="btn">
                  Get a Free Quote <RiArrowRightLine size={19} />
                </Link>
                <Link href="/services" className="btn dark-btn">
                  Explore Our Services
                </Link>
              </div>
              <div className="font-mono text-xs text-slate-500 mt-4 mb-7">
                Free initial consultation · No obligation
              </div>
            </Reveal>
            <Reveal direction="right" delay={240}>
              <div className="flex max-w-3xl flex-wrap justify-center gap-2">
                {catalog.map(({ title, slug }) => (
                  <Link
                    key={slug}
                    className="rounded-full bg-white border border-slate-200 px-3.5 py-1.5 text-xs font-bold text-slate-600 transition-colors hover:border-primary hover:text-orange-800"
                    href={"/services/" + slug}
                  >
                    {title}
                  </Link>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </section>
      <div className="wrap grid grid-cols-2 lg:grid-cols-4 py-10 gap-4 text-center">
        {[
          {
            key: "founded",
            value: 2016,
            from: 1996,
            suffix: "",
            title: "Founded",
            detail: "Bayshore Communication",
          },
          {
            key: "clients",
            value: 70,
            from: 0,
            suffix: "+",
            title: "Clients served",
            detail: "Across our agency",
          },
          {
            key: "websites",
            value: 220,
            from: 0,
            suffix: "+",
            title: "Websites launched",
            detail: "Design and development",
          },
        ].map((stat, idx) => (
          <Reveal
            key={stat.key}
            direction={idx % 2 === 0 ? "left" : "right"}
            delay={idx * 80}
          >
            <div>
              <strong className="text-[#e54d09] text-4xl">
                <AnimatedCounter
                  value={stat.value}
                  from={stat.from}
                  suffix={stat.suffix}
                  duration={1350}
                />
              </strong>
              <div className="font-bold mt-2">{stat.title}</div>
              <p className="text-xs">{stat.detail}</p>
            </div>
          </Reveal>
        ))}
        <Reveal direction="right" delay={240}>
          <div>
            <strong className="text-[#e54d09] text-4xl">Tampa</strong>
            <div className="font-bold mt-2">Headquarters</div>
            <p className="text-xs">Florida, USA</p>
          </div>
        </Reveal>
      </div>
    </>
  );
}
