import Image from "next/image";

export default function Hero() {
  return (
    <section id="top" className="section-wrap pt-16 md:pt-20">
      <div className="card relative overflow-hidden bg-gradient-to-br from-[#1d2427] via-[#1b2022] to-[#261d19] p-7 md:p-10">
        <div className="grid items-center gap-8 md:grid-cols-[1fr_auto]">
          <div>
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-orange-200">
              Software Engineer I · InComm Payments
            </p>
            <h1 className="max-w-4xl font-serif text-3xl font-bold leading-tight tracking-tight text-stone-50 md:text-5xl">
              Building secure, production-ready systems and practical AI-powered tooling.
            </h1>
            <p className="mt-4 max-w-3xl text-slate-300 md:text-lg">
              I&apos;m Joel Rodriguez, a software engineer focused on Spring Boot, scalable backend services, and
              integrations that turn LLMs into useful product capabilities.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href="/Joel-Rodriguez-Resume-2026.pdf"
                target="_blank"
                rel="noreferrer"
                className="rounded-xl bg-gradient-to-r from-orange-300 to-amber-500 px-4 py-2 font-semibold text-[#1b1713] shadow-lg shadow-orange-950/30 transition hover:brightness-110"
              >
                View Resume
              </a>
              <a
                href="/contact"
                className="rounded-xl border border-stone-600 bg-stone-900/40 px-4 py-2 font-semibold text-stone-100 transition hover:border-orange-200/50 hover:bg-stone-800"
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
              className="h-48 w-48 rounded-2xl border border-orange-100/20 object-cover shadow-2xl shadow-orange-950/30 md:h-56 md:w-56"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
