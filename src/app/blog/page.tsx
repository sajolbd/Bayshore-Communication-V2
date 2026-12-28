import type { Metadata } from "next";
import Link from "next/link";
import { RiArrowRightLine, RiBookOpenLine, RiTimeLine } from "react-icons/ri";
import { CtaBanner } from "@/components/Shared";
import AnimatedCounter from "@/components/Shared/AnimatedCounter";
import Reveal from "@/components/Shared/Reveal";
import { posts } from "./posts";

export const metadata: Metadata = {
  title: "Blog | Bayshore Communication",
  description:
    "Practical guides on Search Engine Optimization, AI search visibility, high-converting website design, software stacks and privacy-safe analytics from Bayshore Communication.",
};

export default function BlogPage() {
  const [featured, ...rest] = posts;

  return (
    <main>
      <div className="hero">
        <div className="wrap py-12 lg:py-16">
          <div className="label">Bayshore journal · Blog</div>
          <h1 className="mt-4 text-4xl sm:text-5xl xl:text-6xl font-black tracking-tight text-slate-900">
            Practical notes on SEO, design &amp; digital growth.
          </h1>
          <p className="mt-4 max-w-2xl text-base sm:text-lg text-slate-600">
            Clear, no-fluff guides written from our real client work across
            healthcare, law firms, SaaS and growing businesses.
          </p>
        </div>
      </div>

      <section className="wrap py-12 lg:py-16 space-y-10">
        {/* Featured Article */}
        <Reveal direction="left">
          <article className="group rounded-3xl border border-slate-200/90 bg-white p-7 sm:p-10 shadow-sm transition-all duration-300 hover:border-orange-300 hover:shadow-lg">
          <div className="grid lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-8">
              <div className="flex flex-wrap items-center gap-3">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-orange-50 border border-orange-200 px-3 py-1 font-mono text-[11px] font-bold uppercase tracking-widest text-orange-800">
                  Featured · {featured.category}
                </span>
                <span className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-slate-500">
                  <RiTimeLine size={14} className="text-primary" />
                  {featured.readTime} · {featured.published}
                </span>
              </div>
              <h2 className="mt-4! mb-3! text-2xl! sm:text-4xl! font-extrabold tracking-tight text-slate-900 group-hover:text-orange-800 transition-colors">
                <Link href={"/blog/" + featured.slug}>{featured.title}</Link>
              </h2>
              <p className="text-base sm:text-lg text-slate-600">
                {featured.excerpt}
              </p>
              <Link
                href={"/blog/" + featured.slug}
                className="btn mt-6"
              >
                Read article <RiArrowRightLine size={18} />
              </Link>
            </div>

            <div className="lg:col-span-4 rounded-2xl bg-slate-50 border border-slate-100 p-6 space-y-3">
              <p className="font-mono text-[11px] font-bold uppercase tracking-widest text-slate-500">
                Key takeaways
              </p>
              <ul className="space-y-2.5 text-sm text-slate-700 font-medium">
                {featured.takeaways.map((point, idx) => (
                  <li key={point} className="flex items-start gap-2.5">
                    <span className="font-mono text-xs font-extrabold text-orange-700 mt-0.5">
                      <AnimatedCounter
                        value={idx + 1}
                        padZero={2}
                        duration={700}
                      />
                    </span>
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </article>
        </Reveal>

        {/* All Articles Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {rest.map((post, i) => (
            <Reveal
              key={post.slug}
              direction={i % 2 === 0 ? "left" : "right"}
              delay={(i % 3) * 90}
              className="h-full"
            >
              <article className="group card h-full p-7 hover:-translate-y-1 hover:border-orange-300 hover:shadow-[0_18px_40px_-16px_rgba(254,96,26,0.2)] transition-all duration-300">
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-orange-50 border border-orange-100 px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-wider text-orange-800">
                    <RiBookOpenLine size={12} />
                    {post.category}
                  </span>
                  <span className="font-mono text-xs font-bold text-slate-400">
                    <AnimatedCounter
                      value={i + 2}
                      padZero={2}
                      duration={700}
                    />
                  </span>
                </div>

                <h3 className="text-xl! sm:text-[22px]! leading-snug text-slate-900 group-hover:text-orange-800 transition-colors">
                  <Link href={"/blog/" + post.slug}>{post.title}</Link>
                </h3>

                <p className="text-sm sm:text-[15px] text-slate-600">
                  {post.excerpt}
                </p>

                <div className="mt-auto pt-5 border-t border-slate-100 flex items-center justify-between gap-3 text-xs font-bold text-slate-500">
                  <span className="inline-flex items-center gap-1 font-mono">
                    <RiTimeLine size={14} className="text-primary" />
                    {post.readTime}
                  </span>
                  <Link
                    href={"/blog/" + post.slug}
                    className="inline-flex items-center gap-1 text-sm font-extrabold text-slate-900 group-hover:text-orange-700 transition-colors"
                  >
                    Read more <RiArrowRightLine size={16} />
                  </Link>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        <CtaBanner
          className="mt-6"
          eyebrow="Have a project in mind?"
          title="Turn these strategies into results for your website."
          description="Share your goals and website address, and our Tampa team will send a written proposal within 1 business day."
          primaryLabel="Get a proposal"
          primaryHref="/contact"
          secondaryLabel="View case studies"
          secondaryHref="/case-studies"
        />
      </section>
    </main>
  );
}
