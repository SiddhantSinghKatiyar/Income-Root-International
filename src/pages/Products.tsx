import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import ProductCard from '@/components/ProductCard';
import { useLanguage } from '@/contexts/LanguageContext';

import heroAvocado from '@/assets/hero-avocado.jpg';
import heroMoringa from '@/assets/hero-moringa.jpg';
import heroOranges from '@/assets/hero-oranges.jpg';
import heroFarmland from '@/assets/hero-farmland.jpg';

const products = [
  { image: heroAvocado, nameKey: 'products.avocado.name', descKey: 'products.avocado.desc', color: 'forest' as const },
  { image: heroMoringa, nameKey: 'products.moringa.name', descKey: 'products.moringa.desc', color: 'sage' as const },
  { image: heroOranges, nameKey: 'products.oranges.name', descKey: 'products.oranges.desc', color: 'citrus' as const },
  { image: heroFarmland, nameKey: 'products.farmland.name', descKey: 'products.farmland.desc', color: 'terracotta' as const },
];

const Products = () => {
  const { t } = useLanguage();

  return (
    <div className="min-h-screen">
      <Navbar />
      
      {/* Hero Section */}
      <section className="pt-32 pb-20 bg-gradient-hero">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="font-display text-5xl md:text-6xl font-bold text-primary-foreground mb-4 animate-slide-up">
              {t('products.title')}
            </h1>
            <p className="font-display text-2xl md:text-3xl text-citrus italic animate-slide-up" style={{ animationDelay: '0.1s' }}>
              {t('products.subtitle')}
            </p>
          </div>
        </div>
      </section>

      {/* Products Grid */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {products.map((product, index) => (
              <div 
                key={product.nameKey}
                className="animate-slide-up"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <ProductCard {...product} />
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Products;
