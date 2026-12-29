const experience = [
  {
    role: "Software Engineer I",
    company: "InComm Payments",
    location: "Salt Lake City, UT",
    date: "Jun 2026 – Present",
    strengthsLabel: "Technologies & practices",
    strengths: ["Java", "Spring Boot 4", "Spring Application Advisor", "GitHub Copilot", "Snyk", "Microservices", "Production releases"],
    bullets: [
      "Independently migrated 35 production applications to Spring Boot 4, covering dependency upgrades, breaking-change fixes, testing, and release execution.",
      "Remediated 3,000+ dependency and CVE findings through framework and dependency modernization.",
      "Built a GitHub Copilot plugin that combines Snyk findings with checks for common attack vectors, assesses whether reported vulnerabilities appear valid, and generates an executive summary plus a detailed remediation handoff that developers can refine with AI and their own insights.",
      "Built new microservices and integrated them with existing systems for new business capabilities.",
      "Created an automated migration pipeline with Spring Application Advisor and Copilot-assisted code review workflows.",
      "Own production releases end-to-end, including coordination, deployment, and monitoring."
    ]
  },
  {
    role: "Software Developer Intern",
    company: "InComm Payments",
    location: "Salt Lake City, UT",
    date: "May 2025",
    strengthsLabel: "Technologies",
    strengths: ["Java", "Spring Boot", "Angular", "TypeScript", "REST APIs"],
    bullets: [
      "Developed and maintained full-stack fintech applications using Spring Boot and Angular.",
      "Implemented product-driven features from requirement definition through production rollout.",
      "Contributed to code reviews, testing, Agile ceremonies, and production support."
    ]
  },
  {
    role: "Object Oriented Programming Assistant",
    company: "University of Utah",
    location: "Salt Lake City, UT",
    date: "Aug 2024 – May 2025",
    strengthsLabel: "People & teaching",
    strengths: ["Mentoring", "Technical communication", "Constructive feedback", "Debugging support", "Patience"],
    bullets: [
      "Created instructional materials, graded assignments, and gave targeted feedback for student growth.",
      "Supported 200+ students per semester with Java debugging and object-oriented design practices.",
      "Reinforced version control and code organization best practices."
    ]
  }
];

export default function Experience() {
  return (
    <section id="experience" className="section-wrap">
      <h2 className="section-title">Experience</h2>
      <div className="space-y-4">
        {experience.map((item) => (
          <article key={`${item.company}-${item.role}`} className="card">
            <h3 className="text-xl font-semibold text-white">
              {item.role} · {item.company}
            </h3>
            <p className="mt-1 text-sm text-slate-400">
              {item.location} · {item.date}
            </p>
            <ul className="mt-4 list-disc space-y-2 pl-5 text-slate-300">
              {item.bullets.map((bullet) => (
                <li key={bullet}>{bullet}</li>
              ))}
            </ul>
            <div className="mt-5 border-t border-stone-700/60 pt-4">
              <h4 className="text-xs font-semibold uppercase tracking-[0.16em] text-stone-400">{item.strengthsLabel}</h4>
              <div className="mt-3 flex flex-wrap gap-2">
                {item.strengths.map((strength) => <span key={strength} className="pill">{strength}</span>)}
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
