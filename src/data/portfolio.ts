export const experienceData = [
  {
    role: "Software Engineer",
    company: "Accenture",
    period: "Sep 2024 – Present",
    highlights: [
      "Develop, test, and maintain software solutions for enterprise clients.",
      "Build responsive, user-facing interfaces using modern frameworks.",
      "Collaborate with cross-functional teams to deliver scalable applications."
    ]
  },
  {
    role: "Creative Lifelong Learner",
    company: "Freelance",
    period: "Sep 2021 – Present",
    highlights: [
      "Design and develop scalable web applications with modern frameworks.",
      "Build responsive UIs with focus on performance and accessibility.",
      "Create technical documentation and contribute to open-source projects.",
      "Collaborate with diverse teams on international projects."
    ]
  }
];

export const metricsData = [
  {
    value: "2+",
    label: "Years Experience",
    sub: "freelance since 2021, enterprise since 2024."
  },
  {
    value: "8",
    label: "Languages",
    sub: "JS, TS, Java, C, Python, Kotlin, SQL, HTML/CSS."
  },
  {
    value: "6",
    label: "Frameworks",
    sub: "React, Angular, Next.js, Nuxt.js, Node.js, Spring Boot."
  },
  {
    value: "3",
    label: "Featured Projects",
    sub: "task management, sustainability tracking, productivity tools."
  }
];

export const skillsData = {
  categories: [
    {
      label: "Languages",
      skills: ["JavaScript", "TypeScript", "Java", "C", "Python", "Kotlin", "SQL", "HTML/CSS"],
    },
    {
      label: "Frameworks & Libraries",
      skills: ["React", "Angular", "Next.js", "Nuxt.js", "Node.js", "Spring Boot"],
    },
    {
      label: "Databases & Tools",
      skills: ["MySQL", "PostgreSQL", "MongoDB", "Git", "Docker", "Jira", "Figma"],
    },
  ],
  methodology: {
    title: "Methodology",
    lines: [
      { text: "Agile · TDD · Clean Architecture", highlight: true },
      { text: "Responsive design, accessibility-first,\n  component-driven development.", highlight: false },
    ],
  },
};

// src/data/portfolio.ts

export const projectsData = {
  items: [
    {
      title: "Puppy Planner",
      description: "A task management app built with Nuxt.js and Tailwind CSS. Organize daily workflows with a clean, intuitive interface.",
      stack: "Nuxt.js + Tailwind CSS"
    },
    {
      title: "Sustainability Tracker",
      description: "A web application for tracking carbon footprint with React and Chart.js. Visualize environmental impact through interactive data dashboards.",
      stack: "React + Chart.js"
    },
    {
      title: "Task Tracker",
      description: "A task management tool built with React, TypeScript, and Tailwind CSS. Type-safe productivity with a modern component architecture.",
      stack: "React + TypeScript + Tailwind CSS"
    }
  ]
};

// src/data/portfolio.ts

export const educationData = {
  degree: "Bachelor of Science in Information Technology",
  institution: "City College of San Fernando",
  period: "Jul 2019 – May 2023",
  courses: [
    "Web Development",
    "Database Systems",
    "Software Engineering",
    "Data Structures & Algorithms",
    "Mobile Development"
  ]
};

// src/data/portfolio.ts

export const footerData = {
  contact: [
    { label: "dev.maviat.com", href: "mailto:dev.maviat@gmail.com" },
    { label: "+63 905 448 8506", href: "tel:+639054488506" },
    { label: "Santo Tomas", sub: "Batangas, Philippines", href: "#" },
  ],
  links: [
    { label: "morttpc1.github.io", sub: "/portfolio", href: "https://morttpc1.github.io/portfolio" },
    { label: "Resume", sub: "PDF available", href: "#" },
    { label: "References", sub: "upon request", href: "#" },
  ]
};

export const navLinks = [
  { label: "Experience", href: "#experience" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Education", href: "#education" },
];