import { useState } from "react";
import { FiMenu, FiX } from "react-icons/fi";
import { useActiveSection } from "../composables/useActiveSection";
import { navLinks } from "../constants/content";
import { useUiStore } from "../stores/uiStore";

export const Navigation = () => {
  const { activeSection } = useActiveSection(navLinks.map((link) => link.href));
  const { navElevated } = useUiStore();
  const [menuOpen, setMenuOpen] = useState(false);

  const renderLinks = (className = "") =>
    navLinks.map((link) => (
      <a
        key={link.href}
        href={link.href}
        onClick={() => setMenuOpen(false)}
        className={`rounded-full px-3 py-1 transition ${className} ${
          activeSection === link.href ? "bg-white/10 text-neon" : "hover:text-white"
        }`}
      >
        {link.label}
      </a>
    ));

  return (
    <>
      <header
        className={`sticky top-4 z-50 mx-auto flex max-w-4xl items-center justify-between rounded-full border border-white/10 px-6 py-3 backdrop-blur ${
          navElevated ? "bg-night/80 shadow-2xl shadow-cyber/20" : "bg-night/60"
        }`}
      >
        <p className="font-display text-lg text-white">Namit</p>

        <nav className="hidden flex-wrap gap-2 text-xs uppercase tracking-wide text-white/60 md:flex">
          {renderLinks()}
        </nav>

        <button
          type="button"
          onClick={() => setMenuOpen((prev) => !prev)}
          className="rounded-full border border-white/20 p-2 text-white transition hover:border-neon/70 hover:text-neon md:hidden"
          aria-label="Toggle navigation"
        >
          {menuOpen ? <FiX size={18} /> : <FiMenu size={18} />}
        </button>

        <span className="hidden text-xs text-white/60 md:inline">Web3-ready</span>
      </header>

      <div
        className={`fixed inset-0 z-40 bg-black/40 transition-opacity ${
          menuOpen ? "pointer-events-auto opacity-100 md:hidden" : "pointer-events-none opacity-0"
        }`}
        onClick={() => setMenuOpen(false)}
      />

      <div
        className={`fixed right-4 top-4 z-50 w-[calc(100%-2rem)] max-w-xs rounded-3xl border border-white/10 bg-night/95 p-6 text-white shadow-2xl transition-transform duration-300 md:hidden ${
          menuOpen ? "translate-x-0" : "translate-x-[120%]"
        }`}
      >
        <div className="mb-4 flex items-center justify-between">
          <p className="font-display text-lg">Navigate</p>
          <button
            type="button"
            onClick={() => setMenuOpen(false)}
            className="rounded-full border border-white/20 p-2 hover:border-neon/70 hover:text-neon"
            aria-label="Close navigation"
          >
            <FiX size={16} />
          </button>
        </div>
        <nav className="flex flex-col gap-3 text-sm uppercase tracking-wide text-white/70">
          {renderLinks("w-full text-left")}
        </nav>
      </div>
    </>
  );
};
