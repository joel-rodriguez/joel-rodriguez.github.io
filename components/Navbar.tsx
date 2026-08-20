const links = [
  { label: "About", href: "#about" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Skills", href: "#skills" },
  { label: "Education", href: "#education" },
  { label: "Contact", href: "#contact" }
];

export default function Navbar() {
  return (
    <header className="sticky top-0 z-20 border-b border-slate-700/70 bg-slate-950/75 backdrop-blur">
      <nav className="mx-auto flex w-full max-w-6xl items-center justify-between gap-4 px-4 py-3 md:px-6">
        <a href="#top" className="text-base font-semibold tracking-wide text-slate-100">
          Joel Rodriguez
        </a>
        <ul className="flex flex-wrap items-center gap-1 text-sm text-slate-300">
          {links.map((link) => (
            <li key={link.href}>
              <a className="rounded-lg px-2 py-1 transition hover:bg-slate-800 hover:text-white" href={link.href}>
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
