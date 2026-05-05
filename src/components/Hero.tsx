export default function Hero() {
  return (
    <section className="pt-20 pb-16">
      {/* Title & Name Group */}
      <div className="flex flex-col gap-2 mb-8">
        <span className="font-sans text-[13px] font-medium tracking-[1.5px] uppercase text-stone">
          Fullstack Developer
        </span>
        <h1 className="font-serif font-medium text-5xl md:text-7xl lg:text-8xl leading-[0.95] tracking-[-2px] text-near-black">
          Marck <br />
          <span className="text-brand">Atanante.</span>
        </h1>
      </div>

      {/* The CTA Group */}
      <div className="flex flex-wrap gap-4 items-center">
        <a 
          href="#projects" 
          className="bg-brand text-white px-8 py-4 rounded-sm font-sans text-[13px] font-semibold uppercase tracking-[1.5px] hover:bg-brand-light hover:-translate-y-0.5 transition-all shadow-md active:translate-y-0"
        >
          View Projects
        </a>
        
        <a 
          href="mailto:morttpc1@gmail.com" 
          className="border border-warm-sand text-near-black px-8 py-4 rounded-sm font-sans text-[13px] font-semibold uppercase tracking-[1.5px] hover:bg-ivory transition-all"
        >
          Get in Touch
        </a>
      </div>
    </section>
  );
}