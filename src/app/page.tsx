import Hero from "../components/Hero";
import Manifesto from "../components/Manifesto";
import Shell from "../components/Shell";

export default function Home() {
  return (
    <div className="flex flex-col flex-1 items-center justify-center">
      <Shell>
        <Hero/>
        <Manifesto/>
      </Shell>
    </div>
  );
}
