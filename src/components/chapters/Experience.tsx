import { Chapter } from "../Chapter";
import { experienceData } from "../../data/portfolio";

export default function Experience() {
  return (
    <Chapter 
      num="01" 
      title="Experience" 
      lede="Enterprise engineering and freelance development in parallel."
    >
      <div id="experience" className="flex flex-col gap-8">
        {experienceData.map((job, index) => (
          <div key={index}>
            <p className="mb-2">
              <strong className="text-near-black font-medium">{job.role}</strong> — <strong className="text-near-black font-medium">{job.company}</strong> · {job.period}
            </p>
            <ul className="space-y-2">
              {job.highlights.map((bullet, i) => (
                <li 
                  key={i} 
                  className="relative pl-4 before:content-['–'] before:absolute before:left-0 before:text-brand"
                >
                  {bullet}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="bg-ivory border border-warm-sand rounded-lg p-5.5 mt-5 flex flex-col gap-3.5 hover:shadow-[0_4px_24px_rgba(0,0,0,0.05)] transition-shadow">
        <div className="font-sans text-[12px] font-medium tracking-[0.4px] uppercase text-stone">
          Contact
        </div>
        <pre className="font-mono text-[12px] text-near-black bg-parchment border border-border-soft rounded-md p-3 px-3.5 leading-[1.65] overflow-x-auto whitespace-pre">
          morttpc1@gmail.com{"\n"}
          +63 993 925 9177{"\n"}
          San Fernando, Pampanga, Philippines
        </pre>
      </div>
    </Chapter>
  );
}