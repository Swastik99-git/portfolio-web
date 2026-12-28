import { Button } from "@/components/Button";
import { Logo } from "@/components/Logo";
import { navLinks } from "@/data/profile";
import { useActiveSection } from "@/hooks/useReveal";
import { Menu, X } from "lucide-react";
import { useEffect, useState } from "react";

const sectionIds = [...navLinks.map((l) => l.id), "contact"];

const Navbar = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [active, setActive] = useState("");

  useActiveSection(sectionIds, setActive);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 40);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (!isMobileMenuOpen) return;
    const onKey = (e) => e.key === "Escape" && setIsMobileMenuOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [isMobileMenuOpen]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        isScrolled || isMobileMenuOpen ? "glass-strong py-3" : "bg-transparent py-5"
      }`}
    >
      <nav className="container mx-auto flex items-center justify-between px-6" aria-label="Main">
        <a
          href="#top"
          className="text-foreground transition-colors duration-300 hover:text-primary"
        >
          <Logo className="h-10 w-auto md:h-11" />
          <span className="sr-only">Swastik Biswal, back to top</span>
        </a>

        <ul className="glass hidden items-center gap-1 rounded-full px-2 py-1 md:flex">
          {navLinks.map((link) => (
            <li key={link.id}>
              <a
                href={`#${link.id}`}
                aria-current={active === link.id ? "true" : undefined}
                className={`block rounded-full px-3 py-2 text-sm font-medium transition-colors lg:px-4 ${
                  active === link.id
                    ? "bg-primary/15 text-primary"
                    : "text-muted-foreground hover:bg-surface hover:text-foreground"
                }`}
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="hidden md:block">
          <Button size="sm" href="#contact">
            Contact me
          </Button>
        </div>

        <button
          type="button"
          className="rounded-lg p-2 text-foreground md:hidden"
          onClick={() => setIsMobileMenuOpen((open) => !open)}
          aria-label={isMobileMenuOpen ? "Close menu" : "Open menu"}
          aria-expanded={isMobileMenuOpen}
          aria-controls="mobile-menu"
        >
          {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </nav>

      {isMobileMenuOpen && (
        <div id="mobile-menu" className="animate-fade-in mx-4 mt-3 rounded-2xl border border-border bg-card shadow-2xl shadow-black/50 md:hidden">
          <ul className="flex flex-col gap-1 px-2 py-4">
            {navLinks.map((link) => (
              <li key={link.id}>
                <a
                  href={`#${link.id}`}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className={`block rounded-xl px-4 py-3 text-lg ${
                    active === link.id ? "text-primary" : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {link.label}
                </a>
              </li>
            ))}
            <li className="px-2 pt-3">
              <Button href="#contact" className="w-full" onClick={() => setIsMobileMenuOpen(false)}>
                Contact me
              </Button>
            </li>
          </ul>
        </div>
      )}
    </header>
  );
};

export default Navbar;
