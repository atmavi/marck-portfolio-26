export default function Manifesto() {
  return (
    <section className="border-t border-b border-warm-sand py-11 mb-22 grid grid-cols-1 lg:grid-cols-[1fr_1.85fr] gap-14 items-start">
     
      <span className="font-sans text-[12px] font-medium tracking-[1.2px] uppercase text-stone">
        Profile · Nº 01
      </span>

      <div>
        <p className="font-serif text-xl leading-[1.65] tracking-[0.05em] text-olive border-l-2 border-brand pl-6 py-1">
          Detail-oriented Front-End Engineer with experience designing and developing{" "}
          <strong className="text-near-black font-medium">
            scalable, user-focused web applications
          </strong>. Proficient in building responsive interfaces and optimizing performance 
          across platforms. Strong background in full-stack development with a focus on{" "}
          <strong className="text-near-black font-medium">
            clean code, accessibility, and collaborative problem-solving
          </strong>.
        </p>

        <div className="mt-5.5 font-serif font-medium text-sm text-[#3d3d3a] flex flex-col sm:flex-row sm:items-baseline gap-2.5">
          — Marck Atanante
          <span className="text-stone font-normal text-[13px]">
            San Fernando · Pampanga · Philippines · 15.0415° N · 120.6890° E
          </span>
        </div>
      </div>
    </section>
  );
}