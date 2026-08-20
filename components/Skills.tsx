const skills = {
  Languages: ["Java", "C++", "C#", "Python", "JavaScript", "SQL"],
  Frameworks: ["Spring Boot", "Angular", "React", ".NET", "Django", "FastAPI"],
  Databases: ["MySQL", "Microsoft SQL Server"],
  "Tools & DevOps": ["Git", "Docker", "Linux", "Postman", "Jira", "Snyk", "Bamboo"],
  Engineering: ["RESTful API Design", "Dependency Management", "Agile/Scrum"],
  "AI & Automation": ["Spring AI", "Ollama", "MCP Servers", "Agentic Workflows"]
};

export default function Skills() {
  return (
    <section id="skills" className="section-wrap">
      <h2 className="section-title">Skills</h2>
      <div className="card space-y-4">
        {Object.entries(skills).map(([category, items]) => (
          <div key={category}>
            <h3 className="text-sm font-semibold uppercase tracking-wide text-slate-300">{category}</h3>
            <div className="mt-2 flex flex-wrap gap-2">
              {items.map((item) => (
                <span key={item} className="pill">
                  {item}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
