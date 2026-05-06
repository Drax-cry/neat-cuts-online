import { Check, Crown, Scissors, Sparkles } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import shop1 from "@/assets/shop-1.jpg";
import shop2 from "@/assets/shop-2.jpg";
import shop3 from "@/assets/shop-3.jpg";

const plans = [
  {
    icon: Scissors,
    name: "Essencial",
    price: "R$ 149",
    period: "/mês",
    description: "Para quem valoriza o básico bem feito.",
    features: [
      "2 cortes por mês",
      "Lavagem incluída",
      "Bebida cortesia",
      "Agendamento prioritário",
    ],
  },
  {
    icon: Crown,
    name: "Premium",
    price: "R$ 249",
    period: "/mês",
    description: "A experiência completa do clube.",
    features: [
      "4 cortes por mês",
      "2 barbas completas",
      "Tratamento capilar",
      "Bebida premium",
      "Acesso à sala VIP",
    ],
    highlight: true,
  },
  {
    icon: Sparkles,
    name: "Black",
    price: "R$ 449",
    period: "/mês",
    description: "Exclusividade sem limites.",
    features: [
      "Cortes ilimitados",
      "Barbas ilimitadas",
      "Tratamentos premium",
      "Atendimento exclusivo",
      "Convites para eventos",
      "Kit de produtos mensal",
    ],
  },
];

const gallery = [
  { src: shop1, alt: "Ambiente interno da barbearia" },
  { src: shop2, alt: "Ferramentas vintage do barbeiro" },
  { src: shop3, alt: "Sala de espera premium" },
];

const Plans = () => {
  const whatsappUrl = (plan: string) =>
    `https://wa.me/5511999990000?text=${encodeURIComponent(
      `Olá! Tenho interesse no plano ${plan} do Clube do Corte.`
    )}`;

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Hero */}
      <section className="pt-32 pb-16 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <p className="text-primary uppercase tracking-[0.3em] text-xs font-body mb-4">
            Clube do Corte
          </p>
          <h1 className="font-display text-4xl md:text-6xl font-bold mb-5">
            <span className="text-gold-gradient">Planos</span>{" "}
            <span className="text-foreground">Exclusivos</span>
          </h1>
          <div className="divider-gold w-20 mx-auto mb-6" />
          <p className="font-body text-muted-foreground text-base md:text-lg leading-relaxed max-w-2xl mx-auto">
            Faça parte do clube e tenha acesso a uma experiência única de
            barbearia, com benefícios pensados para o homem que valoriza o
            estilo e a tradição.
          </p>
        </div>
      </section>

      {/* Plans */}
      <section className="pb-24 px-4">
        <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-6">
          {plans.map((plan) => (
            <div
              key={plan.name}
              className={`relative bg-card/60 backdrop-blur-sm border rounded p-8 flex flex-col transition-all duration-500 hover:shadow-[0_0_40px_-12px_hsl(40_70%_50%/0.25)] ${
                plan.highlight
                  ? "border-primary/60 md:scale-105"
                  : "border-border/60 hover:border-primary/30"
              }`}
            >
              {plan.highlight && (
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 bg-primary text-primary-foreground text-[10px] font-body uppercase tracking-[0.2em] px-3 py-1 rounded-sm">
                  Mais escolhido
                </span>
              )}
              <plan.icon className="w-7 h-7 text-primary mb-5 opacity-80" />
              <h3 className="font-display text-2xl font-bold text-foreground mb-2">
                {plan.name}
              </h3>
              <p className="text-muted-foreground font-body text-sm mb-6 leading-relaxed">
                {plan.description}
              </p>
              <div className="flex items-baseline gap-1 mb-6">
                <span className="text-gold-gradient font-display text-4xl font-bold">
                  {plan.price}
                </span>
                <span className="text-muted-foreground font-body text-sm">
                  {plan.period}
                </span>
              </div>
              <div className="divider-gold mb-6" />
              <ul className="space-y-3 mb-8 flex-1">
                {plan.features.map((f) => (
                  <li
                    key={f}
                    className="flex items-start gap-3 font-body text-sm text-foreground/80"
                  >
                    <Check className="w-4 h-4 text-primary mt-0.5 flex-shrink-0" />
                    {f}
                  </li>
                ))}
              </ul>
              <a
                href={whatsappUrl(plan.name)}
                target="_blank"
                rel="noopener noreferrer"
                className={`text-center px-6 py-3 font-body font-semibold uppercase tracking-wider text-xs rounded-sm transition-all ${
                  plan.highlight
                    ? "bg-primary text-primary-foreground hover:opacity-90"
                    : "border border-primary text-primary hover:bg-primary hover:text-primary-foreground"
                }`}
              >
                Quero esse plano
              </a>
            </div>
          ))}
        </div>
      </section>

      {/* Gallery */}
      <section className="py-20 px-4 border-t border-border/40">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-14">
            <p className="text-primary uppercase tracking-[0.3em] text-xs font-body mb-3">
              Nosso espaço
            </p>
            <h2 className="font-display text-3xl md:text-5xl font-bold text-foreground mb-5">
              A Barbearia
            </h2>
            <div className="divider-gold w-20 mx-auto" />
          </div>
          <div className="grid md:grid-cols-3 gap-5">
            {gallery.map((img, i) => (
              <div
                key={i}
                className={`overflow-hidden rounded border border-border/60 group ${
                  i === 0 ? "md:col-span-2 md:row-span-2" : ""
                }`}
              >
                <img
                  src={img.src}
                  alt={img.alt}
                  loading="lazy"
                  width={1024}
                  height={1280}
                  className="w-full h-full object-cover aspect-[4/5] group-hover:scale-105 transition-transform duration-700"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Plans;
