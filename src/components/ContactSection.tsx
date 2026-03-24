import { MapPin, Phone, Clock, Instagram } from "lucide-react";

const info = [
  { icon: MapPin, label: "Endereço", value: "Rua das Navalhas, 123 — Centro" },
  { icon: Phone, label: "Telefone", value: "(11) 99999-0000" },
  { icon: Clock, label: "Horário", value: "Seg-Sáb: 9h às 20h" },
  { icon: Instagram, label: "Instagram", value: "@barbeariaestilo" },
];

const ContactSection = () => {
  return (
    <section id="contato" className="py-24 px-4">
      <div className="max-w-4xl mx-auto text-center">
        <h2 className="font-display text-4xl md:text-5xl font-bold text-foreground mb-4">
          Agende seu horário
        </h2>
        <div className="divider-gold w-24 mx-auto mb-6" />
        <p className="text-muted-foreground font-body max-w-lg mx-auto mb-12">
          Entre em contato e garanta o seu lugar. Atendimento com hora marcada.
        </p>
        <div className="grid sm:grid-cols-2 gap-6 mb-12">
          {info.map((item, i) => (
            <div
              key={i}
              className="bg-card border border-border rounded-lg p-6 flex items-center gap-4 hover:border-primary/40 transition-colors"
            >
              <item.icon className="w-6 h-6 text-primary flex-shrink-0" />
              <div className="text-left">
                <p className="text-muted-foreground font-body text-xs uppercase tracking-wider">
                  {item.label}
                </p>
                <p className="text-foreground font-body font-medium">
                  {item.value}
                </p>
              </div>
            </div>
          ))}
        </div>
        <a
          href="https://wa.me/5511999990000"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-3 px-10 py-4 bg-primary text-primary-foreground font-body font-semibold uppercase tracking-wider text-sm hover:opacity-90 transition-opacity"
        >
          <Phone className="w-5 h-5" />
          Agendar via WhatsApp
        </a>
      </div>
    </section>
  );
};

export default ContactSection;
