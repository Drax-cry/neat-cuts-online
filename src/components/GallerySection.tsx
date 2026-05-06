import shop1 from "@/assets/shop-1.jpg";
import shop2 from "@/assets/shop-2.jpg";
import shop3 from "@/assets/shop-3.jpg";

const images = [
  { src: shop1, alt: "Ambiente interno da barbearia" },
  { src: shop2, alt: "Ferramentas vintage do barbeiro" },
  { src: shop3, alt: "Sala de espera premium" },
];

const GallerySection = () => {
  return (
    <section className="py-24 px-4 relative">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-px h-16 bg-gradient-to-b from-transparent via-primary/30 to-transparent" />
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
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-5">
          <div className="col-span-2 md:row-span-2 overflow-hidden rounded border border-border/60 group">
            <img
              src={images[0].src}
              alt={images[0].alt}
              loading="lazy"
              width={1024}
              height={1280}
              className="w-full h-full object-cover aspect-square md:aspect-auto group-hover:scale-105 transition-transform duration-700"
            />
          </div>
          {images.slice(1).map((img, i) => (
            <div
              key={i}
              className="col-span-2 md:col-span-2 overflow-hidden rounded border border-border/60 group"
            >
              <img
                src={img.src}
                alt={img.alt}
                loading="lazy"
                width={1024}
                height={1280}
                className="w-full h-full object-cover aspect-[16/10] group-hover:scale-105 transition-transform duration-700"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default GallerySection;
