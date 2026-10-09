import logo from "@/assets/logo.png";

const Footer = () => (
  <footer className="py-10 px-4 border-t border-border/40">
    <div className="max-w-6xl mx-auto flex flex-col items-center gap-4">
      <img src={logo} alt="Clube do Corte Barbearia" className="h-12 opacity-70" />
      <div className="divider-gold w-12" />
      <address className="not-italic text-muted-foreground font-body text-xs tracking-wider text-center leading-relaxed">
        Barbearia em Braga, Portugal — Largo do Beco 46, 4700-205 Braga
      </address>
      <p className="text-muted-foreground font-body text-xs tracking-wider">
        © {new Date().getFullYear()} Clube do Corte Barbearia. Todos os direitos reservados.
      </p>
    </div>
  </footer>
);

export default Footer;
