export default function Contact() {
  return (
    <section id="contact" className="section-wrap pb-16">
      <h2 className="section-title">Contact</h2>
      <div className="grid gap-4 md:grid-cols-2">
        <article className="card">
          <h3 className="text-xl font-semibold text-white">Let&apos;s connect</h3>
          <p className="mt-3 text-slate-300">
            I&apos;m open to backend engineering roles and projects involving AI-driven application tooling.
          </p>
          <p className="mt-4 text-slate-300">
            <span className="font-semibold text-slate-100">Email:</span>{" "}
            <a href="mailto:joelrodriguez1727@gmail.com" className="text-cyan-300 hover:text-cyan-200">
              joelrodriguez1727@gmail.com
            </a>
          </p>
          <p className="mt-2 text-slate-300">
            <span className="font-semibold text-slate-100">Phone:</span>{" "}
            <a href="tel:+13852725865" className="text-cyan-300 hover:text-cyan-200">
              (385) 272-5865
            </a>
          </p>
        </article>
        <article className="card">
          <h3 className="text-xl font-semibold text-white">Profiles</h3>
          <p className="mt-3 text-slate-300">
            <span className="font-semibold text-slate-100">GitHub:</span>{" "}
            <a href="https://github.com/joel-rdrz" className="text-cyan-300 hover:text-cyan-200">
              github.com/joel-rdrz
            </a>
          </p>
          <p className="mt-2 text-slate-300">
            <span className="font-semibold text-slate-100">LinkedIn:</span>{" "}
            <a href="#" className="text-cyan-300 hover:text-cyan-200">
                https://www.linkedin.com/in/joel-rodriguez-037b17312/
            </a>
          </p>
          <a
            href="/Joel-Rodriguez-Resume-2026.pdf"
            className="mt-6 inline-block rounded-xl border border-slate-600 bg-slate-900/40 px-4 py-2 font-semibold text-slate-100 transition hover:bg-slate-800"
          >
            View Resume
          </a>
        </article>
      </div>
    </section>
  );
}
