import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import HeroCarousel from '@/components/HeroCarousel';
import { useLanguage } from '@/contexts/LanguageContext';
import { Leaf, Award, Globe, TrendingUp } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';

const features = [
  { icon: Leaf, titleKey: 'Sustainable Farming', descKey: 'Eco-friendly practices that protect our planet for future generations.' },
  { icon: Award, titleKey: 'Premium Quality', descKey: 'Only the finest products from carefully cultivated harvests.' },
  { icon: Globe, titleKey: 'Global Reach', descKey: 'Delivering excellence to markets around the world.' },
  { icon: TrendingUp, titleKey: 'Consistent Growth', descKey: 'Building partnerships that flourish year after year.' },
];

const Index = () => {
  const { t, language } = useLanguage();

  const featuresTranslated = [
    { 
      icon: Leaf, 
      title: language === 'en' ? 'Sustainable Farming' : 'Agricultura Sustentável', 
      desc: language === 'en' ? 'Eco-friendly practices that protect our planet for future generations.' : 'Práticas ecológicas que protegem nosso planeta para as gerações futuras.' 
    },
    { 
      icon: Award, 
      title: language === 'en' ? 'Premium Quality' : 'Qualidade Premium', 
      desc: language === 'en' ? 'Only the finest products from carefully cultivated harvests.' : 'Apenas os melhores produtos de colheitas cuidadosamente cultivadas.' 
    },
    { 
      icon: Globe, 
      title: language === 'en' ? 'Global Reach' : 'Alcance Global', 
      desc: language === 'en' ? 'Delivering excellence to markets around the world.' : 'Entregando excelência para mercados ao redor do mundo.' 
    },
    { 
      icon: TrendingUp, 
      title: language === 'en' ? 'Consistent Growth' : 'Crescimento Constante', 
      desc: language === 'en' ? 'Building partnerships that flourish year after year.' : 'Construindo parcerias que florescem ano após ano.' 
    },
  ];

  return (
    <div className="min-h-screen">
      <Navbar />
      
      {/* Hero Section */}
      <HeroCarousel />

      {/* Features Section */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="font-display text-4xl md:text-5xl font-bold text-foreground mb-4">
              {language === 'en' ? 'Why Choose Us' : 'Por Que Nos Escolher'}
            </h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              {language === 'en' 
                ? 'Decades of expertise in sustainable agriculture, delivering premium products worldwide.'
                : 'Décadas de expertise em agricultura sustentável, entregando produtos premium mundialmente.'}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {featuresTranslated.map((feature, index) => (
              <div 
                key={index}
                className="group p-8 rounded-2xl bg-card shadow-soft hover:shadow-card transition-all duration-500 animate-slide-up"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="w-14 h-14 rounded-xl bg-citrus/10 flex items-center justify-center mb-6 group-hover:bg-citrus group-hover:scale-110 transition-all duration-300">
                  <feature.icon className="w-7 h-7 text-citrus group-hover:text-foreground transition-colors" />
                </div>
                <h3 className="font-display text-xl font-semibold text-foreground mb-3">
                  {feature.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  {feature.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-gradient-hero">
        <div className="container mx-auto px-4 text-center">
          <h2 className="font-display text-4xl md:text-5xl font-bold text-primary-foreground mb-6">
            {language === 'en' ? 'Ready to Grow Together?' : 'Pronto para Crescer Juntos?'}
          </h2>
          <p className="text-primary-foreground/80 text-lg max-w-2xl mx-auto mb-8">
            {language === 'en'
              ? 'Partner with Income Root International for premium agricultural products and sustainable farming solutions.'
              : 'Seja parceiro da Income Root International para produtos agrícolas premium e soluções de agricultura sustentável.'}
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Button asChild size="lg" variant="accent">
              <Link to="/products">{t('hero.cta')}</Link>
            </Button>
            <Button asChild variant="hero" size="lg">
              <Link to="/recruitment">{t('nav.recruitment')}</Link>
            </Button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Index;
