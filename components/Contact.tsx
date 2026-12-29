export default function Contact() {
  return (
    <section id="contact" className="section-wrap pt-3">
      <div className="grid gap-5 lg:grid-cols-[1.2fr_.8fr]">
        <article className="relative overflow-hidden rounded-3xl border border-stone-700/60 bg-gradient-to-br from-[#1d2427] via-[#191e20] to-[#281e19] p-6 shadow-xl shadow-black/25 md:p-9">
          <span aria-hidden="true" className="absolute -right-3 -top-10 font-serif text-[11rem] leading-none text-orange-200/[0.06]">@</span>
          <div className="relative">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-orange-200">Email</p>
            <h2 className="mt-3 font-serif text-3xl text-stone-100 md:text-4xl">Let’s talk.</h2>
            <p className="mt-3 max-w-lg leading-relaxed text-stone-400">For engineering roles, collaboration, or a conversation about backend systems and practical AI tooling, email is the best way to reach me.</p>
            <a href="mailto:joelrodriguez1727@gmail.com" className="mt-7 inline-flex max-w-full items-center gap-3 break-all rounded-xl bg-orange-300 px-5 py-3 font-semibold text-[#1b1713] shadow-lg shadow-orange-950/30 transition hover:brightness-110">
              joelrodriguez1727@gmail.com <span aria-hidden="true">↗</span>
            </a>
            <p className="mt-5 text-sm text-stone-400">Phone: <a href="tel:+13852725865" className="text-stone-200 hover:text-orange-100">(385) 272-5865</a></p>
          </div>
        </article>
        <aside className="card flex flex-col justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-orange-200">Elsewhere</p>
            <h2 className="mt-3 font-serif text-2xl text-stone-100">Find me online</h2>
            <div className="mt-5 space-y-3">
              <a href="https://github.com/joel-rdrz" target="_blank" rel="noreferrer" className="flex items-center justify-between rounded-xl border border-stone-700/60 px-4 py-3 text-stone-200 transition hover:border-orange-200/40 hover:bg-stone-800/50"><span>GitHub</span><span className="text-sm text-stone-500">github.com/joel-rdrz ↗</span></a>
              <a href="https://www.linkedin.com/in/joel-rodriguez-037b17312/" target="_blank" rel="noreferrer" className="flex items-center justify-between rounded-xl border border-stone-700/60 px-4 py-3 text-stone-200 transition hover:border-orange-200/40 hover:bg-stone-800/50"><span>LinkedIn</span><span className="text-sm text-stone-500">View profile ↗</span></a>
            </div>
          </div>
          <a href="/Joel-Rodriguez-Resume-2026.pdf" target="_blank" rel="noreferrer" className="mt-6 inline-flex items-center justify-between border-t border-stone-700/60 pt-5 font-medium text-orange-100 hover:text-orange-300"><span>View my resume</span><span aria-hidden="true">↗</span></a>
        </aside>
      </div>
    </section>
  );
}
