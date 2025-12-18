import { useState, useEffect, useCallback } from 'react';
import useEmblaCarousel from 'embla-carousel-react';
import Autoplay from 'embla-carousel-autoplay';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';

import heroFarmland from '@/assets/hero-farmland.jpg';
import heroAvocado from '@/assets/hero-avocado.jpg';
import heroMoringa from '@/assets/hero-moringa.jpg';
import heroOranges from '@/assets/hero-oranges.jpg';

const slides = [
  { image: heroFarmland, key: 'farmland' },
  { image: heroAvocado, key: 'avocado' },
  { image: heroMoringa, key: 'moringa' },
  { image: heroOranges, key: 'oranges' },
];

const HeroCarousel = () => {
  const { t } = useLanguage();
  const [selectedIndex, setSelectedIndex] = useState(0);
  
  const [emblaRef, emblaApi] = useEmblaCarousel(
    { loop: true },
    [Autoplay({ delay: 5000, stopOnInteraction: false })]
  );

  const scrollPrev = useCallback(() => emblaApi?.scrollPrev(), [emblaApi]);
  const scrollNext = useCallback(() => emblaApi?.scrollNext(), [emblaApi]);

  const onSelect = useCallback(() => {
    if (!emblaApi) return;
    setSelectedIndex(emblaApi.selectedScrollSnap());
  }, [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;
    onSelect();
    emblaApi.on('select', onSelect);
    return () => {
      emblaApi.off('select', onSelect);
    };
  }, [emblaApi, onSelect]);

  return (
    <section className="relative h-screen w-full overflow-hidden">
      {/* Carousel */}
      <div className="absolute inset-0" ref={emblaRef}>
        <div className="flex h-full">
          {slides.map((slide) => (
            <div key={slide.key} className="relative flex-none w-full h-full">
              <img
                src={slide.image}
                alt={`${slide.key} slide`}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-foreground/70 via-foreground/40 to-transparent" />
            </div>
          ))}
        </div>
      </div>

      {/* Content Overlay */}
      <div className="relative z-10 h-full flex items-center">
        <div className="container mx-auto px-4">
          <div className="max-w-2xl">
            <h1 
              className="font-display text-5xl md:text-7xl font-bold text-primary-foreground mb-2 animate-slide-up"
              style={{ animationDelay: '0.1s' }}
            >
              {t('hero.title')}
            </h1>
            <h2 
              className="font-display text-5xl md:text-7xl font-bold text-citrus mb-6 italic animate-slide-up"
              style={{ animationDelay: '0.2s' }}
            >
              {t('hero.subtitle')}
            </h2>
            <p 
              className="text-lg md:text-xl text-primary-foreground/90 mb-8 max-w-xl leading-relaxed animate-slide-up"
              style={{ animationDelay: '0.3s' }}
            >
              {t('hero.description')}
            </p>
            <div 
              className="flex flex-wrap gap-4 animate-slide-up"
              style={{ animationDelay: '0.4s' }}
            >
              <Button asChild size="lg" variant="accent">
                <Link to="/products">{t('hero.cta')}</Link>
              </Button>
              <Button asChild variant="hero" size="lg">
                <Link to="/about">{t('hero.cta.secondary')}</Link>
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Navigation Arrows */}
      <button
        onClick={scrollPrev}
        className="absolute left-4 top-1/2 -translate-y-1/2 z-20 w-12 h-12 rounded-full bg-primary-foreground/10 backdrop-blur-sm flex items-center justify-center text-primary-foreground hover:bg-primary-foreground/20 transition-all"
        aria-label="Previous slide"
      >
        <ChevronLeft className="w-6 h-6" />
      </button>
      <button
        onClick={scrollNext}
        className="absolute right-4 top-1/2 -translate-y-1/2 z-20 w-12 h-12 rounded-full bg-primary-foreground/10 backdrop-blur-sm flex items-center justify-center text-primary-foreground hover:bg-primary-foreground/20 transition-all"
        aria-label="Next slide"
      >
        <ChevronRight className="w-6 h-6" />
      </button>

      {/* Dots */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 flex gap-2">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => emblaApi?.scrollTo(index)}
            className={`w-3 h-3 rounded-full transition-all duration-300 ${
              index === selectedIndex
                ? 'bg-citrus w-8'
                : 'bg-primary-foreground/40 hover:bg-primary-foreground/60'
            }`}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>
    </section>
  );
};

export default HeroCarousel;
