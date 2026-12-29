const certificates = [
  {
    mark: "VC",
    title: "Certificate in Visual Computing",
    detail: "Additional certificate earned alongside my B.S. in Computer Science.",
    color: "from-orange-300/15 to-amber-500/[0.04]",
  },
  {
    mark: "SD",
    title: "Certificate in Software Development",
    detail: "Additional certificate earned alongside my B.S. in Computer Science.",
    color: "from-teal-300/15 to-emerald-500/[0.04]",
  },
];

export default function Education() {
  return (
    <section id="education" className="section-wrap">
      <div className="relative overflow-hidden rounded-3xl border border-stone-700/60 bg-[#171c20]/90 p-6 shadow-xl shadow-black/25 md:p-9">
        <div aria-hidden="true" className="absolute -right-8 -top-20 select-none font-serif text-[15rem] font-bold leading-none text-red-900/20">U</div>
        <div className="relative">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-orange-200">The University of Utah</p>
          <div className="mt-4 flex flex-wrap items-end justify-between gap-4">
            <div>
              <h2 className="font-serif text-3xl font-bold text-stone-100 md:text-4xl">Bachelor of Science</h2>
              <p className="mt-1 text-lg text-stone-300">Computer Science</p>
            </div>
            <div className="rounded-2xl border border-orange-200/25 bg-orange-200/[0.07] px-5 py-3 text-center">
              <span className="block text-xs uppercase tracking-widest text-orange-100/75">GPA</span>
              <span className="font-serif text-3xl font-bold text-orange-100">3.98</span>
            </div>
          </div>
            <p className="mt-5 max-w-3xl leading-relaxed text-stone-400">Alongside my degree, I also earned two additional certificates, in Visual Computing and Software Development.</p>
            <p className="mt-7 mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-orange-200">Additional certificates earned</p>
          <div className="mt-8 grid gap-4 md:grid-cols-2">
            {certificates.map((certificate) => (
              <article key={certificate.title} className={`rounded-2xl border border-stone-700/60 bg-gradient-to-br ${certificate.color} p-5`}>
                <div className="flex items-center gap-4">
                  <span className="flex h-12 w-12 items-center justify-center rounded-xl border border-stone-600/70 bg-stone-950/50 font-mono text-sm font-bold text-stone-200">{certificate.mark}</span>
                  <h3 className="font-serif text-xl text-stone-100">{certificate.title}</h3>
                </div>
                <p className="mt-4 text-sm leading-relaxed text-stone-400">{certificate.detail}</p>
              </article>
            ))}
          </div>
        </div>
      </div>
      <div className="mt-8">
        <p className="mb-4 text-xs font-semibold uppercase tracking-[0.18em] text-orange-200">A few classes that stuck with me</p>
        <div className="grid grid-cols-2 gap-3 md:grid-cols-5">
          {["Interactive Computer Graphics", "Practical Machine Learning", "Database Systems", "Web Development", "Computer Systems"].map((course, index) => (
            <div key={course} className="rounded-xl border border-stone-700/50 bg-stone-900/50 p-4">
              <span className="font-mono text-xs text-teal-300/80">0{index + 1}</span>
              <p className="mt-3 text-sm font-medium text-stone-200">{course}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
