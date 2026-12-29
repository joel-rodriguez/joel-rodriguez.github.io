import Projects from "@/components/Projects";

export default function ProjectsPage() {
  return <main className="min-h-screen"><header className="mx-auto max-w-6xl px-4 pb-2 pt-12 md:px-6 md:pt-16"><p className="text-xs font-semibold uppercase tracking-[0.2em] text-orange-200">A few things I’ve made</p><h1 className="mt-3 max-w-4xl font-serif text-4xl font-bold leading-tight tracking-tight text-stone-100 md:text-6xl">If there’s one thing about me, <span className="text-orange-200">I like building things.</span></h1><div className="mt-5 flex max-w-3xl items-start gap-3"><span aria-hidden="true" className="mt-1 font-serif text-4xl leading-none text-teal-300">“</span><p className="text-lg leading-relaxed text-stone-300">Little graphics experiments, tools for the people I work with, and apps meant to make everyday life a bit better. Here are a few projects I’ve had fun bringing to life.</p></div></header><Projects /></main>;
}
