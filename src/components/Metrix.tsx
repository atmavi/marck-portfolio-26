import { metricsData } from "../data/portfolio";

export default function Metrics() {
  return (
    <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 border-t border-b border-warm-sand mb-22">
      {metricsData.map((stat, index) => (
        <div
          key={index}
          className={`p-7 lg:px-5.5 lg:py-7 flex flex-col gap-1.5 border-warm-sand 
            /* Vertical borders logic */
            ${index !== metricsData.length - 1 ? "lg:border-r" : ""} 
            ${index % 2 === 0 ? "md:border-r" : "md:border-r-0 lg:border-r"} 
            /* Horizontal borders logic */
            ${index < 2 ? "border-b" : "border-b md:border-b-0"} 
            lg:border-b-0 last:border-b-0`}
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