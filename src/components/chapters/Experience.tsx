import { Chapter } from "../Chapter";

export default function Experience() {
    return (
        <Chapter
            num="01"
            title="Experience"
            lede="Enterprise engineering and freelance development in parallel."
        >
            {/* Accenture Role */}
            <div>
                <p className="mb-2">
                    <strong className="text-near-black font-medium">Software Engineer</strong> — <strong className="text-near-black font-medium">Accenture</strong> · Sep 2024 – Present
                </p>
                <ul className="space-y-2">
                    <li className="relative pl-4 before:content-['–'] before:absolute before:left-0 before:text-brand">Develop, test, and maintain software solutions for enterprise clients.</li>
                    <li className="relative pl-4 before:content-['–'] before:absolute before:left-0 before:text-brand">Build responsive, user-facing interfaces using modern frameworks.[cite: 1]</li>
                    <li className="relative pl-4 before:content-['–'] before:absolute before:left-0 before:text-brand">Collaborate with cross-functional teams to deliver scalable applications.[cite: 1]</li>
                </ul>
            </div>

            {/* Freelance Role[cite: 1] */}
            <div className="mt-4">
                <p className="mb-2">
                    <strong className="text-near-black font-medium">Creative Lifelong Learner</strong> — <strong className="text-near-black font-medium">Freelance</strong> · Sep 2021 – Present
                </p>
                <ul className="space-y-2">
                    <li className="relative pl-4 before:content-['–'] before:absolute before:left-0 before:text-brand">Design and develop scalable web applications with modern frameworks.[cite: 1]</li>
                    <li className="relative pl-4 before:content-['–'] before:absolute before:left-0 before:text-brand">Build responsive UIs with focus on performance and accessibility.[cite: 1]</li>
                </ul>
            </div>

            {/* Contact Aside[cite: 1] */}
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