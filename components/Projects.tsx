const projects = [
  {
    title: "Test Data Application",
    context: "InComm Payments · 2026",
    stack: ["Spring Boot", "Angular", "SQL Server", "Spring AI", "Ollama", "MCP"],
    description:
      "Built an internal test data management application with a centralized interface for browsing and managing large datasets.",
    bullets: [
      "Integrated Spring AI + Ollama to provide natural-language data interaction for non-technical users.",
      "Implemented MCP-based tooling so the LLM can execute structured actions inside the application."
    ]
  },
  {
    title: "EcoStylist",
    context: "2026",
    stack: ["FastAPI", "PostgreSQL"],
    description:
      "Engineered backend infrastructure and orchestration flows for a sustainable fashion application.",
    bullets: [
      "Built backend services and data structures to support efficient styling data management.",
      "Integrated image segmentation models for processing and categorizing styling inputs."
    ]
  }
];

export default function Projects() {
  return (
    <section id="projects" className="section-wrap">
      <h2 className="section-title">Projects</h2>
      <div className="grid gap-4 md:grid-cols-2">
        {projects.map((project) => (
          <article key={project.title} className="card">
            <h3 className="text-xl font-semibold text-white">{project.title}</h3>
            <p className="mt-1 text-sm text-slate-400">{project.context}</p>
            <p className="mt-3 text-slate-300">{project.description}</p>
            <ul className="mt-3 list-disc space-y-2 pl-5 text-slate-300">
              {project.bullets.map((bullet) => (
                <li key={bullet}>{bullet}</li>
              ))}
            </ul>
            <div className="mt-4 flex flex-wrap gap-2">
              {project.stack.map((item) => (
                <span key={item} className="pill">
                  {item}
                </span>
              ))}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
