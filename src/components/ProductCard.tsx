import { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';

interface ProductCardProps {
  image: string;
  nameKey: string;
  descKey: string;
  color: 'forest' | 'terracotta' | 'citrus' | 'sage';
}

const colorClasses = {
  forest: 'bg-forest text-primary-foreground',
  terracotta: 'bg-terracotta text-primary-foreground',
  citrus: 'bg-citrus text-foreground',
  sage: 'bg-sage text-foreground',
};

const ProductCard = ({ image, nameKey, descKey, color }: ProductCardProps) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const { t } = useLanguage();

  return (
    <div 
      className="group relative overflow-hidden rounded-2xl shadow-card hover:shadow-elevated transition-all duration-500 cursor-pointer bg-card"
      onClick={() => setIsExpanded(!isExpanded)}
    >
      {/* Image */}
      <div className="relative h-64 overflow-hidden">
        <img
          src={image}
          alt={t(nameKey)}
          className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-foreground/60 via-transparent to-transparent" />
        
        {/* Title Overlay */}
        <div className="absolute bottom-0 left-0 right-0 p-6">
          <h3 className="font-display text-2xl font-bold text-primary-foreground">
            {t(nameKey)}
          </h3>
        </div>
      </div>

      {/* Expandable Content */}
      <div 
        className={`overflow-hidden transition-all duration-500 ${
          isExpanded ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
        }`}
      >
        <div className="p-6 space-y-4">
          <p className="text-muted-foreground leading-relaxed">
            {t(descKey)}
          </p>
          <div className={`inline-block px-4 py-2 rounded-full text-sm font-medium ${colorClasses[color]}`}>
            {t('products.learnMore')}
          </div>
        </div>
      </div>

      {/* Expand Indicator */}
      <div className="absolute top-4 right-4 w-10 h-10 rounded-full bg-primary-foreground/20 backdrop-blur-sm flex items-center justify-center text-primary-foreground">
        {isExpanded ? (
          <ChevronUp className="w-5 h-5" />
        ) : (
          <ChevronDown className="w-5 h-5" />
        )}
      </div>

      {/* Color Accent Bar */}
      <div className={`h-1 ${colorClasses[color]}`} />
    </div>
  );
};

export default ProductCard;
