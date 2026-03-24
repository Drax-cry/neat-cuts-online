import heroImg from "@/assets/hero-barber.jpg";

const AboutSection = () => {
  return (
    <section id="sobre" className="py-24 px-4 bg-card">
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center">
        <div className="overflow-hidden rounded-lg">
          <img
            src={heroImg}
            alt="Nossa barbearia"
            loading="lazy"
            width={1920}
            height={1080}
            className="w-full h-80 md:h-[500px] object-cover"
          />
        </div>
        <div>
          <p className="text-primary uppercase tracking-[0.3em] text-sm font-body mb-4">
            Nossa História
          </p>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-foreground mb-6">
            Mais que uma barbearia
          </h2>
          <div className="divider-gold w-16 mb-8" />
          <p className="text-muted-foreground font-body leading-relaxed mb-6">
            Desde 2018, oferecemos uma experiência premium em cada detalhe.
            Nosso espaço foi pensado para ser um refúgio masculino — um lugar
            onde estilo, tradição e conforto se encontram.
          </p>
          <p className="text-muted-foreground font-body leading-relaxed mb-8">
            Nossa equipe de barbeiros é formada por profissionais apaixonados
            pelo que fazem, sempre atualizados com as últimas tendências e
            técnicas do mercado.
          </p>
          <div className="grid grid-cols-3 gap-6">
            {[
              { number: "7+", label: "Anos" },
              { number: "15k+", label: "Clientes" },
              { number: "5", label: "Barbeiros" },
            ].map((stat, i) => (
              <div key={i} className="text-center">
                <span className="font-display text-3xl font-bold text-primary block">
                  {stat.number}
                </span>
                <span className="text-muted-foreground font-body text-sm">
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
