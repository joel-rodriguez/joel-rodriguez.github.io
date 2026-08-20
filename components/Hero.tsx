import Image from "next/image";

export default function Hero() {
  return (
    <section id="top" className="section-wrap pt-16 md:pt-20">
      <div className="card bg-gradient-to-br from-slate-900 via-blue-950/60 to-slate-900">
        <div className="grid items-center gap-8 md:grid-cols-[1fr_auto]">
          <div>
            <p className="mb-2 text-xs font-semibold uppercase tracking-widest text-cyan-300">
              Software Engineer I · InComm Payments
            </p>
            <h1 className="max-w-4xl text-3xl font-extrabold leading-tight text-white md:text-5xl">
              Building secure, production-ready systems and practical AI-powered tooling.
            </h1>
            <p className="mt-4 max-w-3xl text-slate-300 md:text-lg">
              I&apos;m Joel Rodriguez, a software engineer focused on Spring Boot, scalable backend services, and
              integrations that turn LLMs into useful product capabilities.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href="#projects"
                className="rounded-xl bg-gradient-to-r from-blue-600 to-cyan-500 px-4 py-2 font-semibold text-white transition hover:opacity-90"
              >
                View Projects
              </a>
              <a
                href="#contact"
                className="rounded-xl border border-slate-600 bg-slate-900/40 px-4 py-2 font-semibold text-slate-100 transition hover:bg-slate-800"
              >
                Contact
              </a>
            </div>
          </div>
          <div className="mx-auto">
            <Image
              src="/images/JoelREmployeePhoto.png"
              alt="Joel Rodriguez portrait"
              width={220}
              height={220}
              priority
              className="h-48 w-48 rounded-2xl border border-slate-700 object-cover shadow-xl shadow-black/30 md:h-56 md:w-56"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
