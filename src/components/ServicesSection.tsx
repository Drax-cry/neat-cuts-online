import { Scissors } from "lucide-react";

const services = [
  { title: "Acabamento", price: "EUR 5,00" },
  { title: "Barba", price: "EUR 10,00" },
  { title: "Barba e sobrancelhas", price: "EUR 13,00" },
  { title: "Barboterapia", price: "EUR 16,00" },
  { title: "Corte", price: "EUR 15,00" },
  { title: "Corte e Barba", price: "EUR 23,00" },
  { title: "Corte e hidratação", price: "EUR 19,00" },
  { title: "Corte e sobrancelhas", price: "EUR 19,00" },
  { title: "Corte + barba + hidratação", price: "EUR 27,00" },
  { title: "Corte + barba + limpeza de pele", price: "EUR 30,00" },
  { title: "Corte + barba + sobrancelha + hidratação + limpeza + depilação", price: "EUR 40,00" },
  { title: "Corte + barba + sobrancelha + limpeza de pele", price: "EUR 34,00" },
  { title: "Corte + depilação do nariz na cera", price: "EUR 19,00" },
  { title: "Corte + limpeza de pele", price: "EUR 25,00" },
  { title: "Corte + limpeza + hidratação", price: "EUR 28,00" },
  { title: "Corte + sobrancelhas + hidratação", price: "EUR 22,00" },
  { title: "Corte, barba e sobrancelhas", price: "EUR 26,00" },
  { title: "Depilação do nariz com cera", price: "EUR 5,00" },
  { title: "Hidratação no cabelo", price: "EUR 5,00" },
  { title: "Limpeza Facial", price: "EUR 15,00" },
  { title: "Mascara black", price: "EUR 8,00" },
  { title: "Pigmentação barba", price: "EUR 10,00" },
  { title: "Platinado", price: "EUR 40,00" },
  { title: "Progressiva", price: "EUR 35,00" },
  { title: "Sobrancelha Navalha", price: "EUR 5,00" },
];

const offersJsonLd = {
  "@context": "https://schema.org",
  "@type": "OfferCatalog",
  "name": "Serviços e preços da Barbearia Clube do Corte em Braga",
  "itemListElement": services.map((s) => ({
    "@type": "Offer",
    "priceCurrency": "EUR",
    "price": parseFloat(s.price.replace("EUR", "").replace(",", ".").trim()),
    "itemOffered": { "@type": "Service", "name": `${s.title} — Barbearia em Braga` },
    "seller": { "@type": "BarberShop", "name": "Clube do Corte Barbearia" },
  })),
};

const ServicesSection = () => {
  return (
    <section id="servicos" className="py-28 px-4 relative">
      <script type="application/ld+json">{JSON.stringify(offersJsonLd)}</script>
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-px h-16 bg-gradient-to-b from-transparent via-primary/30 to-transparent" />
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-16">
          <Scissors className="w-7 h-7 text-primary mx-auto mb-4 opacity-70" />
          <p className="text-primary uppercase tracking-[0.3em] text-xs font-body mb-3">
            O que oferecemos
          </p>
          <h2 className="font-display text-3xl md:text-5xl font-bold text-foreground mb-5">
            Serviços da Barbearia em Braga
          </h2>
          <div className="divider-gold w-20 mx-auto" />
          <p className="text-muted-foreground font-body text-sm max-w-xl mx-auto mt-6">
            Tabela completa de preços: corte masculino, barba, sobrancelhas, limpeza
            facial e tratamentos capilares no Clube do Corte, Braga. Clique num serviço
            para agendar diretamente pelo WhatsApp.
          </p>
        </div>
        <ul className="bg-card/40 backdrop-blur-sm border border-border/60 rounded divide-y divide-border/40">
          {services.map((service, i) => {
            const message = `Olá! Gostaria de agendar o serviço: ${service.title} (${service.price}).`;
            const href = `https://wa.me/351910179952?text=${encodeURIComponent(message)}`;
            return (
              <li key={i}>
                <a
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center gap-4 px-5 py-4 hover:bg-primary/5 transition-colors cursor-pointer"
                  aria-label={`Agendar ${service.title} pelo WhatsApp`}
                >
                  <span className="flex items-center justify-center w-9 h-9 rounded-full border border-primary/30 text-primary flex-shrink-0 group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                    <Scissors className="w-4 h-4" />
                  </span>
                  <div className="flex-1 min-w-0">
                    <h3 className="font-display text-base text-foreground leading-tight">
                      {service.title}
                    </h3>
                  </div>
                  <span className="text-primary font-display text-sm md:text-base font-semibold whitespace-nowrap">
                    {service.price}
                  </span>
                </a>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
};

export default ServicesSection;
