import heroImg from "@/assets/shop-7.jpg";

const stats = [
  { number: "7+", label: "Anos de experiência" },
  { number: "15k+", label: "Clientes atendidos" },
  { number: "2", label: "Barbeiros experts" },
];

const AboutSection = () => {
  return (
    <section id="sobre" className="py-28 px-4 relative overflow-hidden">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-px h-16 bg-gradient-to-b from-transparent via-primary/30 to-transparent" />
      <div className="absolute inset-0 bg-card/40" />
      <div className="relative max-w-6xl mx-auto grid md:grid-cols-2 gap-16 items-center">
        <div className="relative">
          <div className="absolute -inset-4 border border-primary/10 rounded-sm" />
          <div className="overflow-hidden rounded-sm">
            <img
              src={heroImg}
              alt="Espaço premium do Clube do Corte Barbearia em Braga"
              loading="lazy"
              width={1920}
              height={1080}
              className="w-full h-80 md:h-[480px] object-cover hover:scale-105 transition-transform duration-700"
            />
          </div>
          <div className="absolute -bottom-3 -right-3 w-24 h-24 border-r-2 border-b-2 border-primary/20 rounded-br-sm" />
        </div>
        <div>
          <p className="text-primary uppercase tracking-[0.3em] text-xs font-body mb-4">
            Nossa História
          </p>
          <h2 className="font-display text-3xl md:text-5xl font-bold text-foreground mb-6 leading-tight">
            Mais que uma barbearia
          </h2>
          <div className="divider-gold w-16 mb-8" />
          <p className="text-muted-foreground font-body leading-relaxed mb-5 text-sm">
            Desde 2018, oferecemos uma experiência premium em Braga em cada
            detalhe. Nosso espaço no Largo do Beco foi pensado para ser um
            refúgio masculino onde estilo, tradição e conforto se encontram.
          </p>
          <p className="text-muted-foreground font-body leading-relaxed mb-10 text-sm">
            Nossa equipe de barbeiros é formada por profissionais apaixonados
            pelo que fazem, sempre atualizados com as últimas tendências e
            técnicas do mercado.
          </p>
          <div className="grid grid-cols-3 gap-4">
            {stats.map((stat, i) => (
              <div key={i} className="text-center p-4 bg-card/60 border border-border/40 rounded-sm">
                <span className="font-display text-2xl md:text-3xl font-bold text-primary block mb-1">
                  {stat.number}
                </span>
                <span className="text-muted-foreground font-body text-xs leading-tight block">
                  {stat.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
