import Link from "next/link";
import { catalog } from "@/components/Header/catalog";
import { CtaBanner } from "@/components/Shared";
import Reveal from "@/components/Shared/Reveal";
import { notFound } from "next/navigation";
export function generateStaticParams() {
  return catalog.map((g) => ({ category: g.slug }));
}
export default async function Category({
  params,
}: {
  params: Promise<{ category: string }>;
}) {
  const { category } = await params;
  const group = catalog.find((g) => g.slug === category);
  if (!group) notFound();
  return (
    <>
      <main className="hero">
        <div className="wrap py-14">
          <Link className="label" href="/services">
            Bayshore services
          </Link>
          <h1 className="my-7 font-extrabold tracking-tight text-4xl sm:text-6xl">
            {group.title}
          </h1>
          <div className="grid md:grid-cols-2 gap-5">
            {group.items.map((item, i) => (
              <Reveal
                key={item.name}
                direction={i % 2 === 0 ? "left" : "right"}
                delay={(i % 2) * 90}
                className="h-full"
              >
                <article className="card h-full">
                  <h2 className="text-2xl! my-0!">{item.name}</h2>
                  <p>{item.description}</p>
                  <Link href="/contact" className="link">
                    Get a proposal →
                  </Link>
                </article>
              </Reveal>
            ))}
          </div>
          <CtaBanner
            className="mt-10"
            eyebrow="Need help choosing?"
            title={"Ready to move forward with " + group.title + "?"}
            description="Share your goals and timeline, and our Tampa team will prepare a clear scope within 24 business hours."
            primaryLabel="Get a proposal"
            primaryHref="/contact"
            secondaryLabel="View case studies"
            secondaryHref="/case-studies"
          />
        </div>
      </main>
    </>
  );
}
