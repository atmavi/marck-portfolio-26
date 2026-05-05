import { Chapter } from "../components/Chapter";
import Hero from "../components/Hero";
import Manifesto from "../components/Manifesto";
import Metrics from "../components/Metrix";
import Shell from "../components/Shell";
import Skills from "../components/Skills";
import Experience from "../components/chapters/Experience";

export default function Home() {
  return (
    <div className="flex flex-col flex-1 items-center justify-center">
      <Shell>
        <Hero />
        <Manifesto />
        <Metrics />

        <section className="flex flex-col gap-[72px] mb-24">
          <Experience />
          <Skills />
        </section>
      </Shell>
    </div>
  );
}
