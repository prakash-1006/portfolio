import { useEffect, useState } from "react";

const links = [
  { href: "#home", label: "Home" },
  { href: "#about", label: "About" },
  { href: "#skills", label: "Skills" },
  { href: "#projects", label: "Projects" },
  { href: "#achievements", label: "Awards" },
  { href: "#creative", label: "Creative" },
  { href: "#contact", label: "Contact" },
];

export function Nav() {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const f = () => setScrolled(window.scrollY > 30);
    window.addEventListener("scroll", f);
    return () => window.removeEventListener("scroll", f);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled ? "py-3" : "py-6"
      }`}
    >
      <div className={`mx-auto max-w-6xl px-4 ${scrolled ? "" : ""}`}>
        <div className={`flex items-center justify-between gap-6 rounded-2xl px-5 py-3 transition-all ${scrolled ? "glass" : ""}`}>
          <a href="#home" className="flex items-center gap-2 font-display font-bold tracking-tighter">
            <span className="h-8 w-8 rounded-lg glass-pink flex items-center justify-center text-sm gradient-text">PR</span>
            <span className="hidden sm:inline">Prakash R</span>
          </a>
          <ul className="hidden md:flex items-center gap-1 text-sm text-muted-foreground">
            {links.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  className="px-3 py-1.5 rounded-lg hover:text-foreground hover:bg-white/5 transition-colors"
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
          <a
            href="#contact"
            className="text-xs font-medium px-4 py-2 rounded-full bg-neon text-primary-foreground neon-border hover:scale-105 transition-transform"
          >
            Let's Talk
          </a>
        </div>
      </div>
    </nav>
  );
}