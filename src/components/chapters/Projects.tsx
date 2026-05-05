import { Chapter } from "../Chapter";
import { projectsData } from "../../data/portfolio";

export default function Projects() {
  return (
    <Chapter
      num="03"
      title="Projects"
      lede="Real applications built with real stacks."
    >
      <div id="projects">
        <div className="flex flex-col gap-4">
          {projectsData.items.map((project, idx) => (
            <p key={idx}>
              <strong className="text-near-black font-medium">{project.title}</strong> — {project.description}
            </p>
          ))}
        </div>

        {/* Stack Summary Aside */}
        <div className="bg-ivory border border-warm-sand rounded-lg p-5.5 mt-5 flex flex-col gap-3.5 hover:shadow-[0_4px_24px_rgba(0,0,0,0.05)] transition-shadow">
          <div className="font-sans text-[12px] font-medium tracking-[0.4px] uppercase text-stone">
            Stack Summary
          </div>
          <pre className="font-mono text-[12px] text-near-black bg-parchment border border-border-soft rounded-md p-3 px-3.5 leading-[1.65] overflow-x-auto">
            {projectsData.items.map((project, i) => {
              // Logic to highlight framework names like the original HTML
              const parts = project.stack.split(/(\+)/);
              return (
                <div key={i} className="mb-0.5 last:mb-0">
                  {parts.map((part, pIdx) => (
                    <span key={pIdx} className={part !== "+" ? "text-brand" : "text-near-black"}>
                      {part}
                    </span>
                  ))}
                </div>
              );
            })}
          </pre>
        </div>
      </div>

    </Chapter>
  );
}