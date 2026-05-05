import { Chapter } from "../Chapter";
import { skillsData } from "../../data/portfolio";

export default function Skills() {
  return (
    <Chapter 
      num="02" 
      title="Technical Skills" 
      lede="A full-stack toolkit, front-end focused."
    >
      <div id="skills" className="flex flex-col gap-6">
        {skillsData.categories.map((cat, idx) => (
          <div key={idx}>
            <p className="mb-3">
              <strong className="text-near-black font-medium">{cat.label}</strong>
            </p>
            <div className="flex flex-wrap gap-2">
              {cat.skills.map((skill) => (
                <span 
                  key={skill} 
                  className="bg-[#E4ECF5] text-brand px-2 py-0.5 rounded-sm font-sans text-[12px] font-medium tracking-wide uppercase"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* Methodology Aside */}
      <div className="bg-ivory border border-warm-sand rounded-lg p-5.5 mt-5 flex flex-col gap-3.5 hover:shadow-[0_4px_24px_rgba(0,0,0,0.05)] transition-shadow">
        <div className="font-sans text-[12px] font-medium tracking-[0.4px] uppercase text-stone">
          {skillsData.methodology.title}
        </div>
        <pre className="font-mono text-[12px] text-near-black bg-parchment border border-border-soft rounded-md p-3 px-3.5 leading-[1.65] overflow-x-auto">
          {skillsData.methodology.lines.map((line, i) => (
            <div key={i} className={line.highlight ? "text-brand" : "text-stone"}>
              {line.text}
            </div>
          ))}
        </pre>
      </div>
    </Chapter>
  );
}