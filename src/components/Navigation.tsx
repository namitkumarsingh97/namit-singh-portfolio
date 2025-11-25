import { useActiveSection } from "../composables/useActiveSection";
import { navLinks } from "../constants/content";
import { useUiStore } from "../stores/uiStore";

export const Navigation = () => {
  const { activeSection } = useActiveSection(navLinks.map((link) => link.href));
  const { navElevated } = useUiStore();

  return (
    <header
      className={`sticky top-4 z-50 mx-auto flex max-w-4xl items-center justify-between rounded-full border border-white/10 px-6 py-3 backdrop-blur ${
        navElevated ? "bg-night/80 shadow-2xl shadow-cyber/20" : "bg-night/60"
      }`}
    >
      <p className="font-display text-lg text-white">Namit</p>
      <nav className="flex flex-wrap gap-2 text-xs uppercase tracking-wide text-white/60">
        {navLinks.map((link) => (
          <a
            key={link.href}
            href={link.href}
            className={`rounded-full px-3 py-1 transition ${
              activeSection === link.href ? "bg-white/10 text-neon" : "hover:text-white"
            }`}
          >
            {link.label}
          </a>
        ))}
      </nav>
      <span className="text-xs text-white/60">Web3-ready</span>
    </header>
  );
};
