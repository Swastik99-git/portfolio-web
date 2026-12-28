import { Logo } from "@/components/Logo";
import { SocialIcon } from "@/components/SocialIcon";
import { navLinks, profile, socials } from "@/data/profile";

export const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-border py-12">
      <div className="container mx-auto px-6">
        <div className="flex flex-col items-center justify-between gap-8 md:flex-row">
          <div className="text-center md:text-left">
            <a href="#top" className="inline-block text-foreground transition-colors duration-300 hover:text-primary">
              <Logo withName className="h-24 w-auto" />
              <span className="sr-only">Swastik Biswal, back to top</span>
            </a>
            <p className="mt-2 text-sm text-muted-foreground">
              © {currentYear} {profile.name} · Built with React, Vite &amp; Tailwind CSS
            </p>
          </div>

          <nav aria-label="Footer">
            <ul className="flex flex-wrap justify-center gap-x-6 gap-y-2">
              {[...navLinks, { id: "contact", label: "Contact" }].map((link) => (
                <li key={link.id}>
                  <a
                    href={`#${link.id}`}
                    className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <ul className="flex items-center gap-3">
            {socials.map((s) => (
              <li key={s.id}>
                <a
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${s.label} (opens in a new tab)`}
                  className="glass block rounded-full p-2 transition-all hover:bg-primary/10 hover:text-primary"
                >
                  <SocialIcon id={s.id} />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
