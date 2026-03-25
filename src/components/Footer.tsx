import logo from "@/assets/logo.png";

const Footer = () => (
  <footer className="py-8 px-4 border-t border-border">
    <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
      <img src={logo} alt="Clube do Corte Barbearia" className="h-10" />
      <p className="text-muted-foreground font-body text-sm">
        © {new Date().getFullYear()} Clube do Corte. Todos os direitos reservados.
      </p>
    </div>
  </footer>
);

export default Footer;
