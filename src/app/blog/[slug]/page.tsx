import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  RiArrowLeftLine,
  RiArrowRightLine,
  RiCheckLine,
  RiTimeLine,
} from "react-icons/ri";
import { CtaBanner } from "@/components/Shared";
import Reveal from "@/components/Shared/Reveal";
import { posts } from "../posts";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return posts.map(({ slug }) => ({ slug }));
}

function findPost(slug: string) {
  const index = posts.findIndex((p) => p.slug === slug);
  if (index < 0) notFound();
  return {
    post: posts[index],
    prev: posts[(index - 1 + posts.length) % posts.length],
    next: posts[(index + 1) % posts.length],
  };
}

export async function generateMetadata({ params }: Props) {
  const { post } = findPost((await params).slug);
  return {
    title: `${post.title} | Bayshore Communication`,
    description: post.excerpt,
    openGraph: {
      title: `${post.title} | Bayshore Communication`,
      description: post.excerpt,
      images: [
        {
          url: post.image,
          width: 1200,
          height: 675,
          alt: post.imageAlt,
        },
      ],
    },
  };
}

export default async function BlogArticlePage({ params }: Props) {
  const { post, prev, next } = findPost((await params).slug);

  return (
    <main>
      <article>
        {/* Hero Header */}
        <div className="hero">
          <div className="wrap py-10 lg:py-14">
            <Reveal direction="left" className="max-w-4xl">
              <Link
                href="/blog"
                className="inline-flex items-center gap-2 text-sm font-bold mb-7 text-slate-700 hover:text-orange-800 transition-colors"
              >
                <RiArrowLeftLine size={16} />
                All articles
              </Link>
              <div className="label">{post.category}</div>
              <h1 className="mt-4 text-3xl sm:text-5xl font-black tracking-tight leading-[1.14] text-slate-900">
                {post.title}
              </h1>
              <p className="mt-4 text-base sm:text-lg text-slate-600 max-w-3xl">
                {post.excerpt}
              </p>
              <div className="mt-5 inline-flex items-center gap-2 font-mono text-xs font-bold text-slate-500">
                <RiTimeLine size={15} className="text-primary" />
                {post.readTime} · {post.published} · Bayshore Communication
              </div>
            </Reveal>

            {/* Featured Cover Image at the start of the blog details page */}
            <Reveal direction="right" delay={100} className="mt-8 max-w-4xl">
              <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xl aspect-video">
                <Image
                  src={post.image}
                  alt={post.imageAlt}
                  width={1200}
                  height={675}
                  unoptimized
                  loading="eager"
                  className="h-full w-full object-cover block"
                />
              </div>
            </Reveal>
          </div>
        </div>

        {/* Article Content */}
        <div className="wrap py-12 lg:py-16">
          <div className="max-w-3xl space-y-8">
            <Reveal direction="left">
              <section className="rounded-2xl border border-orange-200 border-l-4 border-l-primary bg-orange-50/70 p-6 sm:p-7">
                <p className="font-mono text-xs font-bold uppercase tracking-widest text-orange-800 mb-3">
                  Key takeaways
                </p>
                <ul className="space-y-2.5">
                  {post.takeaways.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm sm:text-[15px] font-semibold text-slate-800"
                    >
                      <RiCheckLine
                        size={18}
                        className="text-orange-700 shrink-0 mt-0.5"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </section>
            </Reveal>

            {post.sections.map((section, idx) => (
              <Reveal
                key={section.heading}
                direction={idx % 2 === 0 ? "right" : "left"}
              >
                <section className="border-b border-slate-100 pb-8 last:border-0">
                  <p className="font-mono text-xs font-bold uppercase tracking-widest text-orange-700 mb-2">
                    0{idx + 1}
                  </p>
                  <h2 className="my-0! mb-3! text-2xl! sm:text-3xl! text-slate-900">
                    {section.heading}
                  </h2>
                  <p className="text-base sm:text-[17px] leading-8 text-slate-600">
                    {section.body}
                  </p>
                </section>
              </Reveal>
            ))}
          </div>
        </div>
      </article>

      <div className="wrap pb-16 space-y-8">
        <CtaBanner
          className="mt-0"
          eyebrow="Need help applying this?"
          title="Get a tailored plan for your website."
          description="Tell us what you’re building and our Tampa team will deliver a clear written proposal within 1 business day."
          primaryLabel="Get a proposal"
          primaryHref="/contact"
          secondaryLabel="Explore services"
          secondaryHref="/services"
        />

        <nav
          aria-label="Article navigation"
          className="grid sm:grid-cols-2 gap-4"
        >
          <Link
            href={"/blog/" + prev.slug}
            className="group rounded-2xl border border-slate-200 bg-white p-5 hover:border-primary hover:shadow-sm transition flex flex-col gap-1"
          >
            <small className="text-slate-500!">
              <RiArrowLeftLine size={14} /> Previous article
            </small>
            <span className="font-extrabold text-base sm:text-lg text-slate-900 group-hover:text-primary transition-colors">
              {prev.title}
            </span>
          </Link>
          <Link
            href={"/blog/" + next.slug}
            className="group rounded-2xl border border-slate-200 bg-white p-5 hover:border-primary hover:shadow-sm transition flex flex-col sm:items-end gap-1 sm:text-right"
          >
            <small className="text-slate-500!">
              Next article <RiArrowRightLine size={14} />
            </small>
            <span className="font-extrabold text-base sm:text-lg text-slate-900 group-hover:text-primary transition-colors">
              {next.title}
            </span>
          </Link>
        </nav>
      </div>
    </main>
  );
}
