import heroImg from "@/assets/hero-barber.jpg";
import logo from "@/assets/logo.png";

const HeroSection = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0">
        <img
          src={heroImg}
          alt="Interior da barbearia Clube do Corte em Braga"
          width={1920}
          height={1080}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-background/75" />
      </div>
      <div className="relative z-10 text-center px-4 max-w-4xl mx-auto flex flex-col items-center">
        <img
          src={logo}
          alt="Clube do Corte Barbearia"
          className="w-36 md:w-48 mb-8 animate-fade-in-up drop-shadow-2xl"
        />
        <h1 className="font-display text-4xl md:text-6xl lg:text-7xl font-bold mb-6 animate-fade-in-up" style={{ animationDelay: "0.2s" }}>
          <span className="text-gold-gradient">Barbearia</span>{" "}
          <span className="text-foreground">em</span>{" "}
          <span className="text-gold-gradient">Braga</span>
        </h1>
        <p className="font-body text-primary/90 uppercase tracking-[0.3em] text-xs md:text-sm mb-4 animate-fade-in-up" style={{ animationDelay: "0.3s" }}>
          Barbearia Premium em Braga, Portugal
        </p>
        <p className="font-body text-muted-foreground text-base md:text-lg max-w-xl mx-auto mb-10 animate-fade-in-up leading-relaxed" style={{ animationDelay: "0.4s" }}>
          Clube do Corte une tradição e sofisticação no coração de Braga.
          Cortes masculinos, barba impecável, sobrancelhas e tratamentos num ambiente exclusivo.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center animate-fade-in-up" style={{ animationDelay: "0.6s" }}>
          <a
            href="#servicos"
            className="px-8 py-4 bg-primary text-primary-foreground font-body font-semibold uppercase tracking-wider text-sm hover:opacity-90 transition-opacity rounded-sm"
          >
            Nossos Serviços
          </a>
          <a
            href="#contato"
            className="px-8 py-4 border border-primary text-primary font-body font-semibold uppercase tracking-wider text-sm hover:bg-primary hover:text-primary-foreground transition-colors rounded-sm"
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
