import { Chapter } from "../Chapter";
import { educationData } from "../../data/portfolio";

export default function Education() {
  return (
    <Chapter 
      num="04" 
      title="Education" 
      lede="BSIT from City College of San Fernando."
    >
      <div>
        <p className="mb-1">
          <strong className="text-near-black font-medium">{educationData.degree}</strong>
        </p>
        <p className="text-olive mb-4">
          {educationData.institution} · {educationData.period}
        </p>
        
        <ul className="space-y-2">
          {educationData.courses.map((course, i) => (
            <li 
              key={i} 
              className="relative pl-4 before:content-['–'] before:absolute before:left-0 before:text-brand"
            >
              {course}
            </li>
          ))}
        </ul>
      </div>
    </Chapter>
  );
}