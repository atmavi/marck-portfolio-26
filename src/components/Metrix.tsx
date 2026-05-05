export default function Metrics() {
  const stats = [
    {
      value: "2+",
      label: "Years Experience",
      sub: "freelance since 2021, enterprise since 2024.",
    },
    {
      value: "8",
      label: "Languages",
      sub: "JS, TS, Java, C, Python, Kotlin, SQL, HTML/CSS.",
    },
    {
      value: "6",
      label: "Frameworks",
      sub: "React, Angular, Next.js, Nuxt.js, Node.js, Spring Boot.",
    },
    {
      value: "3",
      label: "Featured Projects",
      sub: "task management, sustainability tracking, productivity tools.",
    },
  ];

  return (
    <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 border-t border-b border-warm-sand mb-22">
      {stats.map((stat, index) => (
        <div
          key={index}
          className={`padding-box p-7 lg:px-5.5 lg:py-7 flex flex-col gap-1.5 border-warm-sand 
            ${index !== stats.length - 1 ? "lg:border-r" : ""} 
            ${index % 2 === 0 ? "md:border-r lg:border-r" : "md:border-r-0 lg:border-r"} 
            ${index < 2 ? "border-b md:border-b lg:border-b-0" : "border-b md:border-b-0"} 
            last:border-b-0`}
        >
          <div className="font-serif font-medium text-[36px] leading-none text-brand tabular-nums tracking-[-0.5px]">
            {stat.value}
          </div>
          <div className="font-serif font-medium text-[13px] text-near-black mt-2">
            {stat.label}
          </div>
          <div className="font-serif text-[12px] text-olive leading-relaxed max-w-[28ch]">
            {stat.sub}
          </div>
        </div>
      ))}
    </section>
  );
}