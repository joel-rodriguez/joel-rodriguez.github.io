import Skills from "@/components/Skills";

export default function SkillsPage() {
  return (
    <main className="min-h-screen">
      <header className="section-wrap pb-0 pt-12 md:pt-16">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-orange-200">My toolkit</p>
        <h1 className="mt-3 max-w-3xl font-serif text-4xl font-bold tracking-tight text-stone-100 md:text-6xl">Different tools for different kinds of problems.</h1>
        <p className="mt-5 max-w-2xl text-lg leading-relaxed text-stone-300">From production Spring services to shaders and AI-assisted workflows, these are the technologies and engineering areas I’ve worked with across my job and projects.</p>
      </header>
      <Skills />
      <section className="section-wrap pt-0">
        <div className="card overflow-hidden">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-orange-200">Currently connecting the dots</p>
          <div className="mt-5 flex flex-wrap items-center gap-x-3 gap-y-2 font-mono text-sm text-stone-300 md:text-base">
            <span>Java</span><span className="text-orange-200">→</span><span>Spring</span><span className="text-orange-200">→</span><span>APIs</span><span className="text-teal-300">+</span><span>LLMs</span><span className="text-orange-200">→</span><span>useful tools</span>
          </div>
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-stone-400">A lot of my recent work lives where established backend systems meet newer AI capabilities, with an emphasis on making the result practical for developers and users.</p>
        </div>
      </section>
    </main>
  );
}
