import { Scissors, SprayCan } from "lucide-react";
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
    <section id="servicos" className="py-24 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <Scissors className="w-8 h-8 text-primary mx-auto mb-4" />
          <h2 className="font-display text-4xl md:text-5xl font-bold text-foreground mb-4">
            Nossos Serviços
          </h2>
          <div className="divider-gold w-24 mx-auto mb-6" />
          <p className="text-muted-foreground font-body max-w-lg mx-auto">
            Cada serviço é uma experiência pensada nos mínimos detalhes.
          </p>
        </div>
        <div className="grid md:grid-cols-2 gap-6">
          {services.map((service, i) => (
            <div
              key={i}
              className="group bg-card border border-border rounded-lg overflow-hidden hover:border-primary/40 transition-colors duration-300"
            >
              <div className="flex flex-col sm:flex-row">
                <div className="sm:w-40 h-48 sm:h-auto flex-shrink-0 overflow-hidden">
                  <img
                    src={service.image}
                    alt={service.title}
                    loading="lazy"
                    width={800}
                    height={800}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="p-6 flex flex-col justify-center">
                  <h3 className="font-display text-xl font-semibold text-foreground mb-2">
                    {service.title}
                  </h3>
                  <p className="text-muted-foreground font-body text-sm mb-4">
                    {service.description}
                  </p>
                  <span className="text-primary font-display text-2xl font-bold">
                    {service.price}
                  </span>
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
