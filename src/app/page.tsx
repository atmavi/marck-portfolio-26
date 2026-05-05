import { Chapter } from "../components/Chapter";
import Hero from "../components/Hero";
import Manifesto from "../components/Manifesto";
import Metrics from "../components/Metrix";
import Shell from "../components/Shell";
import Skills from "../components/chapters/Skills";
import Experience from "../components/chapters/Experience";
import Projects from "../components/chapters/Projects";
import Education from "../components/chapters/Education";
import Footer from "../components/Footer";
import Navbar from "../components/Navbar";

export default function Home() {
  return (
    <div className="flex flex-col flex-1 items-center justify-center">
      <Shell>
        <Navbar />
        <Hero />
        <Manifesto />
        <Metrics />

        <section className="flex flex-col">
          <Experience />
          <Skills />
          <Projects />
          <Education />
        </section>
      </Shell>

      <Footer />
    </div>
  );
}
