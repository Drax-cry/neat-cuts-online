import { MapPin, Phone, Clock, Instagram } from "lucide-react";

const info = [
  { icon: MapPin, label: "Endereço", value: "Largo do Beco 46, 4700-205 Braga" },
  { icon: Phone, label: "Telefone", value: "+351 910 179 952" },
  { icon: Clock, label: "Horário", value: "Seg-Sáb: 9h às 20h" },
  { icon: Instagram, label: "Instagram", value: "@clubedocorte" },
];

const ContactSection = () => {
  return (
    <section id="contato" className="py-28 px-4 relative">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-px h-16 bg-gradient-to-b from-transparent via-primary/30 to-transparent" />
      <div className="max-w-4xl mx-auto text-center">
        <p className="text-primary uppercase tracking-[0.3em] text-xs font-body mb-3">
          Fale Conosco
        </p>
        <h2 className="font-display text-3xl md:text-5xl font-bold text-foreground mb-5">
          Agende seu horário na Barbearia Clube do Corte
        </h2>
        <div className="divider-gold w-20 mx-auto mb-6" />
        <p className="text-muted-foreground font-body max-w-md mx-auto mb-14 text-sm">
          Entre em contato e garanta o seu lugar na nossa barbearia em Braga.
          Atendimento com hora marcada.
        </p>
        <div className="grid sm:grid-cols-2 gap-5 mb-14">
          {info.map((item, i) => (
            <div
              key={i}
              className="bg-card/60 backdrop-blur-sm border border-border/60 rounded-sm p-6 flex items-center gap-5 hover:border-primary/30 transition-all duration-300 group"
            >
              <div className="w-11 h-11 rounded-sm bg-primary/10 flex items-center justify-center flex-shrink-0 group-hover:bg-primary/20 transition-colors">
                <item.icon className="w-5 h-5 text-primary" />
              </div>
              <div className="text-left">
                <p className="text-muted-foreground font-body text-xs uppercase tracking-wider mb-0.5">
                  {item.label}
                </p>
                <p className="text-foreground font-body font-medium text-sm">
                  {item.value}
                </p>
              </div>
            </div>
          ))}
        </div>
        <a
          href="https://wa.me/351910179952"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-3 px-12 py-4 bg-primary text-primary-foreground font-body font-semibold uppercase tracking-wider text-sm hover:opacity-90 transition-opacity rounded-sm shadow-[0_4px_20px_-4px_hsl(40_70%_50%/0.4)]"
        >
          <Phone className="w-5 h-5" />
          Agendar via WhatsApp
        </a>
      </div>
    </section>
  );
};

export default ContactSection;
