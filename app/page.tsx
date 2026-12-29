import Link from "next/link";
import Hero from "@/components/Hero";

const destinations = [
  { href: "/projects", title: "Selected work", copy: "A graphics study, an AI-assisted internal tool, and a sustainable fashion platform." },
  { href: "/experience", title: "Engineering experience", copy: "Production modernization, security work, developer tooling, and release ownership." },
  { href: "/about", title: "A little about me", copy: "How I approach building systems, working across teams, and learning new domains." },
];

export default function Home() {
  return (
    <main className="min-h-screen text-slate-100">
      <Hero />
      <section className="section-wrap pt-0">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="mb-2 text-xs font-semibold uppercase tracking-[0.2em] text-orange-200">Explore</p>
            <h2 className="section-title mb-0">A few ways into my work</h2>
          </div>
          <Link href="/contact" className="text-sm text-orange-100 hover:text-orange-300">Get in touch →</Link>
        </div>
        <div className="grid gap-4 md:grid-cols-3">
          {destinations.map((item, index) => (
            <Link href={item.href} key={item.href} className="card group min-h-48 transition hover:-translate-y-1 hover:border-orange-300/40">
              <span className="text-sm text-orange-200/80">0{index + 1}</span>
              <h3 className="mt-8 text-xl font-semibold text-stone-100 group-hover:text-orange-100">{item.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-stone-400">{item.copy}</p>
            </Link>
          ))}
        </div>
        <div className="mt-6 flex flex-wrap gap-2">
          <span className="pill">Java & Spring</span><span className="pill">Backend systems</span><span className="pill">AI tooling</span><span className="pill">Production engineering</span>
        </div>
      </section>
    </main>
  );
}
