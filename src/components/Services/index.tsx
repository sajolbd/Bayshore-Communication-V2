import Link from "next/link";
import { RiArrowRightUpLine } from "react-icons/ri";
import { catalog } from "../Header/catalog";
import { serviceIcons } from "../Header/serviceIcons";
import { CtaBanner, Steps } from "../Shared";
import AnimatedCounter from "../Shared/AnimatedCounter";

export default function Services() {
  return (
    <>
      <section className="band">
        <div className="wrap">
          <div className="label mb-7">What makes us different</div>
          <Steps
            items={[
              "One team for design, engineering and growth",
              "Performance checks before every launch",
              "Access to your accounts and source files",
              "Reports that connect clicks to enquiries",
            ]}
          />
        </div>
      </section>

      <section className="band">
        <div className="wrap">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-10">
            <div>
              <div className="label">What we do</div>
              <h2 className="mb-0!">Explore our services.</h2>
            </div>
            <p className="max-w-md text-slate-600 lg:text-right">
              Everything needed to design, build and grow your digital
              presence—delivered by one accountable team.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {catalog.map(({ title, slug, summary, items }, i) => {
              const Icon = serviceIcons[i];
              const url = "/services/" + slug;
              const previewItems = items.slice(0, 3);
              const remainingCount = items.length - previewItems.length;

              return (
                <Link
                  key={slug}
                  href={url}
                  className="group relative flex flex-col overflow-hidden rounded-2xl border border-slate-200/90 bg-white p-7 shadow-xs transition-all duration-300 hover:-translate-y-1 hover:border-orange-300 hover:shadow-[0_18px_40px_-16px_rgba(254,96,26,0.22)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
                >
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 top-0 h-1 bg-linear-to-r from-primary via-orange-400 to-amber-300 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                  />

                  <div className="flex items-start justify-between gap-4">
                    <div className="grid size-13 shrink-0 place-items-center rounded-2xl border border-orange-100 bg-orange-50 text-orange-700 transition-all duration-300 group-hover:border-primary group-hover:bg-primary group-hover:text-white group-hover:shadow-md group-hover:shadow-orange-500/25">
                      <Icon size={24} />
                    </div>
                    <div className="flex items-center gap-2 pt-1">
                      <span className="rounded-full border border-slate-200 bg-slate-50 px-2.5 py-0.5 font-mono text-[11px] font-bold text-slate-600 transition-colors group-hover:border-orange-200 group-hover:bg-orange-50 group-hover:text-orange-800">
                        <AnimatedCounter
                          value={items.length}
                          suffix=" services"
                          duration={850}
                        />
                      </span>
                      <span className="font-mono text-xs font-bold text-slate-400 transition-colors group-hover:text-orange-700">
                        <AnimatedCounter
                          value={i + 1}
                          padZero={2}
                          duration={700}
                        />
                      </span>
                    </div>
                  </div>

                  <h3 className="mt-6 text-xl sm:text-[22px] font-extrabold tracking-tight text-slate-900 transition-colors group-hover:text-orange-800">
                    {title}
                  </h3>

                  <p className="mt-2.5 text-sm sm:text-[15px] leading-relaxed text-slate-600">
                    {summary}
                  </p>

                  <div className="mt-5 flex flex-wrap gap-1.5 border-t border-slate-100 pt-4">
                    {previewItems.map((item) => (
                      <span
                        key={item.name}
                        className="rounded-lg border border-slate-200/80 bg-slate-50 px-2.5 py-1 text-xs font-semibold text-slate-700 transition-colors group-hover:border-orange-100 group-hover:bg-orange-50/50"
                      >
                        {item.name}
                      </span>
                    ))}
                    {remainingCount > 0 && (
                      <span className="rounded-lg border border-orange-100 bg-orange-50/70 px-2.5 py-1 text-xs font-bold text-orange-800">
                        +{remainingCount} more
                      </span>
                    )}
                  </div>

                  <div className="mt-auto flex items-center justify-between pt-6">
                    <span className="text-sm font-extrabold text-slate-900 transition-colors group-hover:text-orange-700">
                      Explore service
                    </span>
                    <span className="grid size-9 place-items-center rounded-full bg-slate-100 text-slate-700 transition-all duration-300 group-hover:bg-primary group-hover:text-slate-950">
                      <RiArrowRightUpLine
                        size={18}
                        aria-hidden="true"
                        className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      />
                    </span>
                  </div>
                </Link>
              );
            })}
          </div>

          <CtaBanner
            eyebrow="Not sure where to start?"
            title="Which services fit your project?"
            description="Share your goals and we’ll recommend the right mix of design, SEO and engineering."
            primaryLabel="Explore engagement options"
            primaryHref="/why-us"
            secondaryLabel="Talk to our team"
            secondaryHref="/contact"
          />
        </div>
      </section>
    </>
  );
}
