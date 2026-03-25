import heroImg from "@/assets/hero-barber.jpg";

const HeroSection = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0">
        <img
          src={heroImg}
          alt="Interior da barbearia"
          width={1920}
          height={1080}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-background/70" />
      </div>
      <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
        <p className="font-body text-primary uppercase tracking-[0.3em] text-sm mb-6 animate-fade-in-up">
          Clube do Corte Barbearia
        </p>
        <h1 className="font-display text-5xl md:text-7xl lg:text-8xl font-bold mb-6 animate-fade-in-up" style={{ animationDelay: "0.2s" }}>
          <span className="text-gold-gradient">Estilo</span>{" "}
          <span className="text-foreground">&</span>{" "}
          <span className="text-gold-gradient">Tradição</span>
        </h1>
        <p className="font-body text-muted-foreground text-lg md:text-xl max-w-2xl mx-auto mb-10 animate-fade-in-up" style={{ animationDelay: "0.4s" }}>
          Uma experiência única de barbearia onde tradição encontra sofisticação.
          Cortes precisos, barba impecável e um ambiente exclusivo.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center animate-fade-in-up" style={{ animationDelay: "0.6s" }}>
          <a
            href="#servicos"
            className="px-8 py-4 bg-primary text-primary-foreground font-body font-semibold uppercase tracking-wider text-sm hover:opacity-90 transition-opacity"
          >
            Nossos Serviços
          </a>
          <a
            href="#contato"
            className="px-8 py-4 border border-primary text-primary font-body font-semibold uppercase tracking-wider text-sm hover:bg-primary hover:text-primary-foreground transition-colors"
          >
            Agendar Horário
          </a>
        </div>
      </div>
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-primary/40 rounded-full flex items-start justify-center p-2">
          <div className="w-1 h-2 bg-primary rounded-full" />
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
