import { TrendingUp, Users, MapPin, CheckCircle, ArrowRight } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const benefits = [
  "Marca consolidada no mercado",
  "Treinamento completo para equipe",
  "Suporte operacional contínuo",
  "Marketing e identidade visual inclusa",
  "Fornecedores homologados",
  "Retorno estimado em 12-18 meses",
];

const models = [
  {
    title: "Modelo Essencial",
    size: "30-50m²",
    investment: "A partir de R$ 120k",
    description: "Ideal para cidades menores ou bairros. Operação enxuta com 2-3 cadeiras.",
  },
  {
    title: "Modelo Premium",
    size: "60-100m²",
    investment: "A partir de R$ 220k",
    description: "Unidade completa com 4-6 cadeiras, área lounge e produtos exclusivos.",
  },
  {
    title: "Modelo Flagship",
    size: "100m²+",
    investment: "A partir de R$ 350k",
    description: "Experiência completa com bar, área VIP, eventos e múltiplos serviços.",
  },
];

const steps = [
  { number: "01", title: "Cadastro", description: "Preencha o formulário de interesse" },
  { number: "02", title: "Análise", description: "Avaliamos seu perfil e localização" },
  { number: "03", title: "Reunião", description: "Apresentação do modelo de negócio" },
  { number: "04", title: "Abertura", description: "Treinamento, obra e inauguração" },
];

const FranchisingPage = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      {/* Hero */}
      <section className="pt-28 py-28 px-4 text-center relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-primary/5 to-transparent" />
        <div className="relative max-w-4xl mx-auto">
          <p className="text-primary uppercase tracking-[0.3em] text-xs font-body mb-4">
            Expansão
          </p>
          <h1 className="font-display text-4xl md:text-6xl font-bold text-foreground mb-6 leading-tight">
            Seja um <span className="text-gold-gradient">Franqueado</span>
          </h1>
          <div className="divider-gold w-20 mx-auto mb-6" />
          <p className="text-muted-foreground font-body text-sm md:text-base max-w-2xl mx-auto mb-10 leading-relaxed">
            Faça parte de uma das marcas que mais cresce no segmento de barbearias premium.
            Invista em um negócio com modelo validado, suporte completo e alta rentabilidade.
          </p>
          <a
            href="#interesse"
            className="inline-flex items-center gap-3 px-10 py-4 bg-primary text-primary-foreground font-body font-semibold uppercase tracking-wider text-sm hover:opacity-90 transition-opacity rounded-sm shadow-[0_4px_20px_-4px_hsl(40_70%_50%/0.4)]"
          >
            Tenho Interesse
            <ArrowRight className="w-4 h-4" />
          </a>
        </div>
      </section>

      {/* Números */}
      <section className="py-20 px-4 relative">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-px h-16 bg-gradient-to-b from-transparent via-primary/30 to-transparent" />
        <div className="max-w-5xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-6">
          {[
            { value: "7+", label: "Anos no mercado" },
            { value: "15k+", label: "Clientes atendidos" },
            { value: "5", label: "Unidades ativas" },
            { value: "95%", label: "Satisfação" },
          ].map((stat, i) => (
            <div key={i} className="text-center p-6 bg-card/60 backdrop-blur-sm border border-border/60 rounded-sm">
              <span className="font-display text-3xl md:text-4xl font-bold text-primary block mb-2">
                {stat.value}
              </span>
              <span className="text-muted-foreground font-body text-xs tracking-wider">
                {stat.label}
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* Benefícios */}
      <section className="py-20 px-4 relative">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-px h-16 bg-gradient-to-b from-transparent via-primary/30 to-transparent" />
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-16">
            <TrendingUp className="w-7 h-7 text-primary mx-auto mb-4 opacity-70" />
            <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-5">
              Por que ser franqueado?
            </h2>
            <div className="divider-gold w-20 mx-auto" />
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {benefits.map((benefit, i) => (
              <div
                key={i}
                className="flex items-center gap-4 p-5 bg-card/60 backdrop-blur-sm border border-border/60 rounded-sm hover:border-primary/30 transition-colors"
              >
                <CheckCircle className="w-5 h-5 text-primary flex-shrink-0" />
                <span className="text-foreground font-body text-sm">{benefit}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Modelos */}
      <section className="py-20 px-4 relative">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-px h-16 bg-gradient-to-b from-transparent via-primary/30 to-transparent" />
        <div className="absolute inset-0 bg-card/30" />
        <div className="relative max-w-5xl mx-auto">
          <div className="text-center mb-16">
            <MapPin className="w-7 h-7 text-primary mx-auto mb-4 opacity-70" />
            <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-5">
              Modelos de Franquia
            </h2>
            <div className="divider-gold w-20 mx-auto" />
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {models.map((model, i) => (
              <div
                key={i}
                className="bg-card/60 backdrop-blur-sm border border-border/60 rounded-sm p-8 hover:border-primary/30 transition-all duration-300 flex flex-col group hover:shadow-[0_0_40px_-12px_hsl(40_70%_50%/0.15)]"
              >
                <h3 className="font-display text-xl font-bold text-foreground mb-2">
                  {model.title}
                </h3>
                <p className="text-primary font-body text-xs uppercase tracking-wider mb-4">
                  {model.size}
                </p>
                <p className="text-muted-foreground font-body text-sm leading-relaxed mb-6 flex-1">
                  {model.description}
                </p>
                <div className="pt-4 border-t border-border/40">
                  <span className="font-display text-lg font-bold text-primary">
                    {model.investment}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Etapas */}
      <section className="py-20 px-4 relative">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-px h-16 bg-gradient-to-b from-transparent via-primary/30 to-transparent" />
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <Users className="w-7 h-7 text-primary mx-auto mb-4 opacity-70" />
            <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-5">
              Como funciona
            </h2>
            <div className="divider-gold w-20 mx-auto" />
          </div>
          <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-6">
            {steps.map((step, i) => (
              <div key={i} className="text-center p-6">
                <span className="font-display text-4xl font-bold text-primary/20 block mb-3">
                  {step.number}
                </span>
                <h3 className="font-display text-lg font-bold text-foreground mb-2">
                  {step.title}
                </h3>
                <p className="text-muted-foreground font-body text-xs leading-relaxed">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section id="interesse" className="py-28 px-4 relative">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-px h-16 bg-gradient-to-b from-transparent via-primary/30 to-transparent" />
        <div className="max-w-xl mx-auto text-center">
          <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-5">
            Quer saber mais?
          </h2>
          <div className="divider-gold w-20 mx-auto mb-6" />
          <p className="text-muted-foreground font-body text-sm mb-10">
            Preencha seus dados e nossa equipe entrará em contato para apresentar o modelo de negócio completo.
          </p>
          <form className="flex flex-col gap-4 text-left" onSubmit={(e) => e.preventDefault()}>
            <input
              type="text"
              placeholder="Seu nome completo"
              className="w-full px-5 py-4 bg-card/60 border border-border/60 rounded-sm text-foreground font-body text-sm placeholder:text-muted-foreground focus:outline-none focus:border-primary/50 transition-colors"
            />
            <input
              type="email"
              placeholder="Seu e-mail"
              className="w-full px-5 py-4 bg-card/60 border border-border/60 rounded-sm text-foreground font-body text-sm placeholder:text-muted-foreground focus:outline-none focus:border-primary/50 transition-colors"
            />
            <input
              type="tel"
              placeholder="Seu telefone"
              className="w-full px-5 py-4 bg-card/60 border border-border/60 rounded-sm text-foreground font-body text-sm placeholder:text-muted-foreground focus:outline-none focus:border-primary/50 transition-colors"
            />
            <input
              type="text"
              placeholder="Cidade / Estado de interesse"
              className="w-full px-5 py-4 bg-card/60 border border-border/60 rounded-sm text-foreground font-body text-sm placeholder:text-muted-foreground focus:outline-none focus:border-primary/50 transition-colors"
            />
            <button
              type="submit"
              className="mt-2 w-full px-10 py-4 bg-primary text-primary-foreground font-body font-semibold uppercase tracking-wider text-sm hover:opacity-90 transition-opacity rounded-sm shadow-[0_4px_20px_-4px_hsl(40_70%_50%/0.4)]"
            >
              Enviar Interesse
            </button>
          </form>
        </div>
      </section>
      <Footer />
    </div>
  );
};

export default FranchisingPage;
