import { Scissors } from "lucide-react";
import cutImg from "@/assets/barber-cut.jpg";
import beardImg from "@/assets/barber-beard.jpg";

const services = [
  {
    title: "Corte Masculino",
    description: "Corte personalizado com acabamento perfeito usando as melhores técnicas.",
    price: "R$ 60",
    image: cutImg,
  },
  {
    title: "Barba Completa",
    description: "Modelagem e alinhamento de barba com navalha e toalha quente.",
    price: "R$ 45",
    image: beardImg,
  },
  {
    title: "Corte + Barba",
    description: "O combo completo para o homem moderno. Corte e barba com desconto.",
    price: "R$ 90",
    image: cutImg,
  },
  {
    title: "Tratamento Capilar",
    description: "Hidratação profunda, massagem no couro cabeludo e finalização.",
    price: "R$ 80",
    image: beardImg,
  },
];

const ServicesSection = () => {
  return (
    <section id="servicos" className="py-28 px-4 relative">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-px h-16 bg-gradient-to-b from-transparent via-primary/30 to-transparent" />
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-20">
          <Scissors className="w-7 h-7 text-primary mx-auto mb-4 opacity-70" />
          <p className="text-primary uppercase tracking-[0.3em] text-xs font-body mb-3">
            O que oferecemos
          </p>
          <h2 className="font-display text-3xl md:text-5xl font-bold text-foreground mb-5">
            Nossos Serviços
          </h2>
          <div className="divider-gold w-20 mx-auto" />
        </div>
        <div className="grid md:grid-cols-2 gap-8">
          {services.map((service, i) => (
            <div
              key={i}
              className="group bg-card/60 backdrop-blur-sm border border-border/60 rounded overflow-hidden hover:border-primary/30 transition-all duration-500 hover:shadow-[0_0_40px_-12px_hsl(40_70%_50%/0.15)]"
            >
              <div className="flex flex-col sm:flex-row">
                <div className="sm:w-44 h-52 sm:h-auto flex-shrink-0 overflow-hidden">
                  <img
                    src={service.image}
                    alt={service.title}
                    loading="lazy"
                    width={800}
                    height={800}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                </div>
                <div className="p-7 flex flex-col justify-center flex-1">
                  <h3 className="font-display text-lg font-semibold text-foreground mb-2">
                    {service.title}
                  </h3>
                  <p className="text-muted-foreground font-body text-sm leading-relaxed mb-5">
                    {service.description}
                  </p>
                  <div className="flex items-center justify-between">
                    <span className="text-primary font-display text-2xl font-bold">
                      {service.price}
                    </span>
                    <span className="text-xs text-primary/60 font-body uppercase tracking-wider opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      Agendar →
                    </span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
