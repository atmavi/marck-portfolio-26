export default function Hero() {
  return (
    <section className="grid grid-cols-1 lg:grid-cols-[1.45fr_0.55fr] gap-9 lg:gap-16 items-end mb-24">
      {/* Main Copy */}
      <div className="hero-copy">
        <h1 className="font-serif font-medium text-[46px] lg:text-[clamp(60px,7.4vw,106px)] leading-[1.05] tracking-[-0.6px] lg:tracking-[-1.2px] text-near-black mb-7">
          Building interfaces on warm <span className="text-brand">paper</span>.
        </h1>
        <p className="font-serif font-medium text-[17px] lg:text-[21px] leading-relaxed text-olive max-w-[38ch]">
          Front-End Engineer crafting responsive, accessible web applications with modern frameworks and a focus on clean code.
        </p>
      </div>

      {/* Decorative Status Tokens */}
      <div className="flex flex-row flex-wrap lg:flex-col gap-3.5 items-start lg:items-end font-mono text-[11px] tracking-wider text-stone uppercase">
        <TokenRow value="8" label="Languages" />
        <TokenRow value="6" label="Frameworks" />
        <TokenRow value="2" label="Roles · Active" />
      </div>
    </section>
  );
}

function TokenRow({ value, label }: { value: string; label: string }) {
  return (
    <span className="inline-flex items-center gap-2.5 bg-ivory border border-warm-sand rounded-md px-3.5 py-2.5 tabular-nums">
      <b className="text-brand font-medium font-serif text-sm">{value}</b>
      <span className="font-sans lowercase first-letter:uppercase">{label}</span>
    </span>
  );
}