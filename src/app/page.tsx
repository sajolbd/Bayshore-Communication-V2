import Stories from "@/components/Stories";
import Hero from "@/components/Hero";
import Services from "@/components/Services";
import Work from "@/components/Work";
import Process from "@/components/Process";
import FAQ from "@/components/FAQ";
import Plans from "@/components/Plans";
import About, { Industries, Tools, Commitment } from "@/components/About";

export default function Home() {
  return (
    <div>
      <main>
        <Hero />
        <Services />
        <Stories />
        <Work />
        <About />
        <Process />
        <Industries />
        <Tools />
        <Plans />
        <Commitment />
        <FAQ />
      </main>
    </div>
  );
}
