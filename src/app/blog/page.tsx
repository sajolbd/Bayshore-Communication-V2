import type { Metadata } from "next";
import Image from "next/image";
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
  return (
    <main>
      <div className="hero">
        <div className="wrap py-12 lg:py-16">
          <Reveal direction="left">
            <div className="label">Bayshore journal · Blog</div>
            <h1 className="mt-4 text-4xl sm:text-5xl xl:text-6xl font-black tracking-tight text-slate-900">
              Practical notes on SEO, design &amp; digital growth.
            </h1>
            <p className="mt-4 max-w-2xl text-base sm:text-lg text-slate-600">
              Clear, no-fluff guides written from our real client work across
              healthcare, law firms, SaaS and growing businesses.
            </p>
          </Reveal>
        </div>
      </div>

      <section className="wrap py-12 lg:py-16 space-y-12">
        {/* All Articles Grid with Featured Cover Images */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-7">
          {posts.map((post, i) => (
            <Reveal
              key={post.slug}
              direction={i % 2 === 0 ? "left" : "right"}
              delay={(i % 3) * 90}
              className="h-full"
            >
              <article className="group card h-full overflow-hidden p-0! hover:-translate-y-1 hover:border-primary hover:shadow-[0_18px_40px_-16px_rgba(254,96,26,0.3)] transition-all duration-300">
                <Link
                  href={"/blog/" + post.slug}
                  className="block overflow-hidden border-b border-slate-100 bg-slate-100 aspect-video"
                >
                  <Image
                    src={post.image}
                    alt={post.imageAlt}
                    width={1200}
                    height={675}
                    unoptimized
                    className="h-full w-full object-cover motion-safe:transition-transform duration-500 group-hover:scale-105"
                  />
                </Link>

                <div className="p-6 flex flex-1 flex-col gap-3.5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-orange-50 border border-orange-100 px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-wider text-orange-800 transition-colors group-hover:border-primary group-hover:bg-primary group-hover:text-white">
                      <RiBookOpenLine size={12} />
                      {post.category}
                    </span>
                    <span className="font-mono text-xs font-bold text-slate-400 transition-colors group-hover:text-primary">
                      <AnimatedCounter
                        value={i + 1}
                        padZero={2}
                        duration={700}
                      />
                    </span>
                  </div>

                  <h2 className="my-0! text-xl! sm:text-[22px]! font-extrabold tracking-tight leading-snug text-slate-900 group-hover:text-primary transition-colors">
                    <Link href={"/blog/" + post.slug}>{post.title}</Link>
                  </h2>

                  <p className="text-sm sm:text-[15px] text-slate-600">
                    {post.excerpt}
                  </p>

                  <div className="mt-auto pt-4 border-t border-slate-100 flex items-center justify-between gap-3 text-xs font-bold text-slate-500">
                    <span className="inline-flex items-center gap-1 font-mono">
                      <RiTimeLine size={14} className="text-primary" />
                      {post.readTime}
                    </span>
                    <Link
                      href={"/blog/" + post.slug}
                      className="inline-flex items-center gap-1 text-sm font-extrabold text-slate-900 group-hover:text-primary transition-colors"
                    >
                      Read more <RiArrowRightLine size={16} />
                    </Link>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        <CtaBanner
          className="mt-4"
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
