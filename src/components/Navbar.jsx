
import { useState } from "react";

const links = ["About", "Skills", "Projects", "Contact"];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-blue-400/15 bg-[#030712]/85 shadow-lg shadow-blue-950/10 backdrop-blur-2xl">

      <nav className="mx-auto flex min-h-[72px] w-full max-w-7xl items-center justify-between gap-4 px-5 sm:px-8 lg:px-10">

        {/* Logo */}
        <a
          href="#home"
          onClick={() => setMenuOpen(false)}
          className="group shrink-0 text-2xl font-black tracking-tight text-white transition duration-300 hover:scale-105"
        >
          SSG<span className="bg-gradient-to-r from-blue-400 to-cyan-300 bg-clip-text text-transparent">.</span>
        </a>

        {/* Desktop Navigation */}
        <div className="hidden items-center gap-2 md:flex">
          {links.map((link) => (
            <a
              key={link}
              href={`#${link.toLowerCase()}`}
              className="group relative rounded-xl px-4 py-2.5 text-sm font-semibold text-slate-400 transition-all duration-300 hover:bg-blue-500/10 hover:text-cyan-300"
            >
              {link}

              <span className="absolute bottom-1 left-4 right-4 h-[2px] origin-left scale-x-0 rounded-full bg-gradient-to-r from-blue-400 to-cyan-300 transition-transform duration-300 group-hover:scale-x-100" />
            </a>
          ))}
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          className="flex h-11 w-11 items-center justify-center rounded-xl border border-blue-400/20 bg-blue-500/10 text-xl text-cyan-300 shadow-lg shadow-blue-950/10 transition-all duration-300 hover:border-cyan-400/50 hover:bg-blue-500/20 active:scale-90 md:hidden"
        >
          {menuOpen ? "✕" : "☰"}
        </button>
      </nav>

      {/* Mobile Navigation */}
      <div
        className={`overflow-hidden border-t border-blue-400/10 bg-[#030712]/95 transition-all duration-300 md:hidden ${
          menuOpen
            ? "max-h-80 opacity-100"
            : "max-h-0 border-transparent opacity-0"
        }`}
      >
        <div className="mx-auto flex max-w-7xl flex-col gap-1 px-5 py-4 sm:px-8">
          {links.map((link, index) => (
            <a
              key={link}
              href={`#${link.toLowerCase()}`}
              onClick={() => setMenuOpen(false)}
              style={{
                transitionDelay: menuOpen ? `${index * 60}ms` : "0ms",
              }}
              className="group flex items-center justify-between rounded-xl border border-transparent px-4 py-3 text-sm font-semibold text-slate-300 transition-all duration-300 hover:border-blue-400/15 hover:bg-blue-500/10 hover:pl-6 hover:text-cyan-300"
            >
              {link}
              <span className="text-blue-400 opacity-0 transition group-hover:translate-x-1 group-hover:opacity-100">
                →
              </span>
            </a>
          ))}
        </div>
      </div>
    </header>
  );
}
