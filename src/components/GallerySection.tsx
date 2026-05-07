import { useRef } from "react";
import Autoplay from "embla-carousel-autoplay";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
} from "@/components/ui/carousel";
import shop1 from "@/assets/shop-1.jpg";
import shop2 from "@/assets/shop-2.jpg";
import shop3 from "@/assets/shop-3.jpg";
import shop4 from "@/assets/shop-4.jpg";
import shop5 from "@/assets/shop-5.jpg";
import shop6 from "@/assets/shop-6.jpg";
import shop7 from "@/assets/shop-7.jpg";

const images = [
  { src: shop1, alt: "Ambiente da barbearia" },
  { src: shop2, alt: "Ferramentas vintage" },
  { src: shop3, alt: "Sala de espera premium" },
  { src: shop4, alt: "Barber pole clássico" },
  { src: shop5, alt: "Barbeiro em ação" },
  { src: shop6, alt: "Corte sendo finalizado" },
  { src: shop7, alt: "Barbeiro com tesoura" },
];

const GallerySection = () => {
  const autoplay = useRef(
    Autoplay({ delay: 3500, stopOnInteraction: false, stopOnMouseEnter: true })
  );

  return (
    <section className="py-24 px-4 relative">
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

        <Carousel
          opts={{ loop: true, align: "start" }}
          plugins={[autoplay.current]}
          className="w-full"
        >
          <CarouselContent className="-ml-4">
            {[...images, ...images].map((img, i) => (
              <CarouselItem
                key={i}
                className="pl-4 basis-full sm:basis-1/2 lg:basis-1/3"
              >
                <div className="overflow-hidden rounded border border-border/60 group">
                  <img
                    src={img.src}
                    alt={img.alt}
                    loading="lazy"
                    width={1024}
                    height={1280}
                    className="w-full h-[420px] object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>
        </Carousel>
      </div>
    </section>
  );
};

export default GallerySection;
