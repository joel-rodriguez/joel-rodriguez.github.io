"use client";

import { useState } from "react";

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
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-20 border-b border-stone-700/60 bg-[#101418]/85 backdrop-blur-xl">
      <nav className="relative mx-auto flex w-full max-w-6xl items-center justify-between gap-4 px-4 py-3 md:px-6">
        <a href="/" aria-label="Joel Rodriguez home" className="text-base font-semibold tracking-wide text-stone-100">
          Joel Rodriguez
        </a>
        <ul className="hidden flex-wrap items-center gap-1 text-sm text-stone-300 md:flex">
          {links.map((link) => (
            <li key={link.href}>
              <a className="rounded-lg px-2 py-1 transition hover:bg-stone-800 hover:text-orange-100" href={link.href}>
                {link.label}
              </a>
            </li>
          ))}
        </ul>
        <button
          type="button"
          className="flex h-10 w-10 flex-col items-center justify-center gap-1.5 rounded-lg border border-stone-700 text-stone-100 transition hover:border-orange-200/50 hover:bg-stone-800 md:hidden"
          aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span className={`h-0.5 w-5 bg-current transition ${menuOpen ? "translate-y-2 rotate-45" : ""}`} />
          <span className={`h-0.5 w-5 bg-current transition ${menuOpen ? "opacity-0" : ""}`} />
          <span className={`h-0.5 w-5 bg-current transition ${menuOpen ? "-translate-y-2 -rotate-45" : ""}`} />
        </button>
        {menuOpen && (
          <ul id="mobile-navigation" className="absolute left-0 right-0 top-full flex flex-col border-b border-stone-700 bg-[#101418] px-4 py-3 text-sm text-stone-300 shadow-xl md:hidden">
            {links.map((link) => (
              <li key={link.href}>
                <a className="block rounded-lg px-3 py-3 transition hover:bg-stone-800 hover:text-orange-100" href={link.href} onClick={() => setMenuOpen(false)}>
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        )}
      </nav>
    </header>
  );
}
