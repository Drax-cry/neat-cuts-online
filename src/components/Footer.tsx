const Footer = () => (
  <footer className="py-8 px-4 border-t border-border">
    <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
      <span className="font-display text-lg font-bold text-primary">BarberShop</span>
      <p className="text-muted-foreground font-body text-sm">
        © {new Date().getFullYear()} BarberShop. Todos os direitos reservados.
      </p>
    </div>
  </footer>
);

export default Footer;
