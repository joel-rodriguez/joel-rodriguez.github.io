const skillGroups = [
  {
    number: "01",
    title: "Languages",
    note: "The building blocks I work with across application, graphics, and data projects.",
    items: ["Java", "C++", "C#", "Python", "TypeScript", "JavaScript", "SQL", "GLSL"],
  },
  {
    number: "02",
    title: "Application development",
    note: "Backend and frontend frameworks used in production and full-stack projects.",
    items: ["Spring Boot", "Spring AI", "Angular", "React", "React Native", "Expo", ".NET", "FastAPI", "Django"],
  },
  {
    number: "03",
    title: "Data & persistence",
    note: "Relational data, application storage, and vector search.",
    items: ["PostgreSQL", "Microsoft SQL Server", "MySQL", "Supabase", "Pinecone", "Vector embeddings"],
  },
  {
    number: "04",
    title: "AI & developer tooling",
    note: "Integrating models and building workflows that make technical work easier to act on.",
    items: ["OpenAI", "Ollama", "FashionCLIP", "MCP", "GitHub Copilot", "Spring Application Advisor", "Snyk"],
  },
  {
    number: "05",
    title: "Graphics & vision",
    note: "Rendering pipelines and image-based features from graphics and app projects.",
    items: ["OpenGL", "GLSL shaders", "FreeGLUT", "GLEW", "Image segmentation", "Reflection & refraction", "Finite differences"],
  },
  {
    number: "06",
    title: "Engineering practice",
    note: "The systems work around writing and shipping software.",
    items: ["REST API design", "Microservices", "Dependency modernization", "Security remediation", "Git", "Docker", "Linux", "Postman", "Bamboo"],
  },
];

export default function Skills() {
  return (
    <section id="skills" className="section-wrap">
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {skillGroups.map((group) => (
          <article key={group.title} className="card group min-h-56 transition duration-300 hover:-translate-y-1 hover:border-orange-200/40">
            <div className="flex items-start justify-between gap-4">
              <h2 className="font-serif text-2xl text-stone-100">{group.title}</h2>
              <span className="font-mono text-sm text-orange-200/70">{group.number}</span>
            </div>
            <p className="mt-3 min-h-12 text-sm leading-relaxed text-stone-400">{group.note}</p>
            <div className="mt-5 flex flex-wrap gap-2">
              {group.items.map((item) => <span key={item} className="pill">{item}</span>)}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
