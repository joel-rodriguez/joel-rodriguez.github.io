import Experience from "@/components/Experience";
import Image from "next/image";

export default function ExperiencePage() {
  return <main className="min-h-screen"><div className="section-wrap pb-0"><div className="mb-5 flex items-center gap-5"><div className="flex h-20 w-28 items-center justify-center rounded-xl border border-stone-700/60 bg-white p-3"><Image src="/images/incommlogo.png" alt="InComm Payments logo" width={300} height={150} className="h-full w-full object-contain" /></div><div><p className="text-xs font-semibold uppercase tracking-[0.2em] text-orange-200">Experience</p><h1 className="mt-1 font-serif text-3xl text-stone-100 md:text-4xl">Building, improving, shipping.</h1></div></div><p className="max-w-3xl leading-relaxed text-stone-300">I work on production systems where reliability, safe change, and good developer workflows matter. My experience spans modernization, security remediation, internal tooling, and shipping changes end to end.</p></div><Experience /></main>;
}
