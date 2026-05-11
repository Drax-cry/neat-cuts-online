import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import { Link, useLocation } from "react-router-dom";
import logo from "@/assets/logo.png";

const links = [
  { label: "Serviços", href: "#servicos", type: "anchor" },
  // { label: "Planos", href: "/planos", type: "route" },
  { label: "Sobre", href: "#sobre", type: "anchor" },
  { label: "Loja", href: "https://auth.katail.com/loja/club-do-corte", type: "external" },
  { label: "Contato", href: "#contato", type: "anchor" },
];

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-background/90 backdrop-blur-md border-b border-border/50 py-2"
          : "bg-transparent py-4"
      }`}
    >
      <div className="max-w-6xl mx-auto px-4 flex items-center justify-between">
        <Link to="/" className="flex items-center">
          <img src={logo} alt="Clube do Corte Barbearia" className="h-10 md:h-12 transition-all" />
        </Link>
        <div className="hidden md:flex items-center gap-10">
          {links.map((l) =>
            l.type === "route" ? (
              <Link
                key={l.href}
                to={l.href}
                className="font-body text-xs uppercase tracking-[0.2em] text-foreground/70 hover:text-primary transition-colors"
              >
                {l.label}
              </Link>
            ) : (
              <a
                key={l.href}
                href={l.href}
                target={l.type === "external" ? "_blank" : undefined}
                rel={l.type === "external" ? "noopener noreferrer" : undefined}
                className="font-body text-xs uppercase tracking-[0.2em] text-foreground/70 hover:text-primary transition-colors"
              >
                {l.label}
              </a>
            )
          )}
        </div>
        <button
          className="md:hidden text-foreground"
          onClick={() => setOpen(!open)}
          aria-label="Menu"
        >
          {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>
      {open && (
        <div className="md:hidden bg-background/95 backdrop-blur-md border-t border-border/50 px-4 py-6 flex flex-col gap-5">
          {links.map((l) =>
            l.type === "route" ? (
              <Link
                key={l.href}
                to={l.href}
                onClick={() => setOpen(false)}
                className="font-body text-xs uppercase tracking-[0.2em] text-foreground/70 hover:text-primary transition-colors"
              >
                {l.label}
              </Link>
            ) : (
              <a
                key={l.href}
                href={l.href}
                target={l.type === "external" ? "_blank" : undefined}
                rel={l.type === "external" ? "noopener noreferrer" : undefined}
                onClick={() => setOpen(false)}
                className="font-body text-xs uppercase tracking-[0.2em] text-foreground/70 hover:text-primary transition-colors"
              >
                {l.label}
              </a>
            )
          )}
        </div>
      )}
    </nav>
  );
};

export default Navbar;
