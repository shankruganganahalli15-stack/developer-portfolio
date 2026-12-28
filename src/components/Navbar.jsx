
import { useState } from "react";
import ColorPicker from "./ColorPicker";

const links = ["About", "Skills", "Projects", "Contact"];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-red-500/20 bg-black/90 shadow-lg shadow-red-950/10 backdrop-blur-xl">
      <nav className="mx-auto flex min-h-[72px] w-full max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">

        {/* Logo */}
        <a
          href="#home"
          onClick={() => setMenuOpen(false)}
          className="shrink-0 text-2xl font-black tracking-tight text-white transition hover:scale-105"
        >
          SSG<span className="text-red-500">.</span>
        </a>

        {/* Desktop Links */}
        <div className="hidden items-center gap-2 md:flex">
          {links.map((link) => (
            <a
              key={link}
              href={`#${link.toLowerCase()}`}
              className="rounded-lg px-4 py-2 text-sm font-semibold text-gray-300 transition-all duration-300 hover:-translate-y-0.5 hover:bg-red-500/10 hover:text-white hover:underline hover:decoration-red-500 hover:decoration-4 hover:underline-offset-8"
            >
              {link}
            </a>
          ))}
        </div>

        {/* Right Controls */}
        <div className="flex items-center gap-3">
          <div className="hidden sm:block">
            <ColorPicker />
          </div>

          {/* Mobile Menu Button */}
          <button
            type="button"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            className="flex h-10 w-10 items-center justify-center rounded-xl border border-red-500/30 bg-red-500/10 text-xl text-red-400 transition hover:bg-red-500/20 md:hidden"
          >
            {menuOpen ? "✕" : "☰"}
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      <div
        className={`overflow-hidden border-t border-red-500/10 bg-black/95 transition-all duration-300 md:hidden ${
          menuOpen
            ? "max-h-80 opacity-100"
            : "max-h-0 border-transparent opacity-0"
        }`}
      >
        <div className="flex flex-col gap-1 px-5 py-3">
          {links.map((link, index) => (
            <a
              key={link}
              href={`#${link.toLowerCase()}`}
              onClick={() => setMenuOpen(false)}
              style={{ transitionDelay: menuOpen ? `${index * 50}ms` : "0ms" }}
              className="rounded-lg px-4 py-3 text-sm font-semibold text-gray-300 transition-all duration-200 hover:bg-red-500/10 hover:pl-6 hover:text-red-400 hover:underline hover:decoration-red-500 hover:decoration-2 hover:underline-offset-4"
            >
              {link}
            </a>
          ))}

          {/* Mobile Color Picker */}
          <div className="border-t border-white/10 px-4 pt-3 sm:hidden">
            <ColorPicker />
          </div>
        </div>
      </div>
    </header>
  );
}
