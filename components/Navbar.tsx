const links = [
  { label: "Home", href: "/" },
  { label: "Experience", href: "/experience" },
  { label: "Projects", href: "/projects" },
  { label: "Skills", href: "/skills" },
  { label: "Education", href: "/education" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" }
];

export default function Navbar() {
  return (
    <header className="sticky top-0 z-20 border-b border-stone-700/60 bg-[#101418]/85 backdrop-blur-xl">
      <nav className="mx-auto flex w-full max-w-6xl items-center justify-between gap-4 px-4 py-3 md:px-6">
        <a href="/" aria-label="Joel Rodriguez home" className="text-base font-semibold tracking-wide text-stone-100">
          Joel Rodriguez
        </a>
        <ul className="flex flex-wrap items-center gap-1 text-sm text-stone-300">
          {links.map((link) => (
            <li key={link.href}>
              <a className="rounded-lg px-2 py-1 transition hover:bg-stone-800 hover:text-orange-100" href={link.href}>
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
