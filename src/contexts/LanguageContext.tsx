import React, { createContext, useContext, useState, ReactNode } from 'react';

type Language = 'en' | 'pt';

interface Translations {
  [key: string]: {
    en: string;
    pt: string;
  };
}

export const translations: Translations = {
  // Navigation
  'nav.home': { en: 'Home', pt: 'Início' },
  'nav.about': { en: 'About', pt: 'Sobre' },
  'nav.products': { en: 'Products', pt: 'Produtos' },
  'nav.recruitment': { en: 'Careers', pt: 'Carreiras' },

  // Hero Section
  'hero.title': { en: 'Growing the Future,', pt: 'Cultivando o Futuro,' },
  'hero.subtitle': { en: 'Naturally', pt: 'Naturalmente' },
  'hero.description': {
    en: 'Premium horticulture solutions from farm to table. We cultivate excellence in every harvest.',
    pt: 'Soluções premium de horticultura da fazenda à mesa. Cultivamos excelência em cada colheita.'
  },
  'hero.cta': { en: 'Explore Our Products', pt: 'Explore Nossos Produtos' },
  'hero.cta.secondary': { en: 'Learn More', pt: 'Saiba Mais' },

  // About Page
  'about.title': { en: 'About Us', pt: 'Sobre Nós' },
  'about.subtitle': { en: 'Rooted in Excellence', pt: 'Enraizados na Excelência' },
  'about.intro': {
    en: 'Income Root International is a leading horticulture company dedicated to sustainable farming practices and premium agricultural products.',
    pt: 'Income Root International é uma empresa líder em horticultura dedicada a práticas agrícolas sustentáveis e produtos agrícolas premium.'
  },
  'about.mission.title': { en: 'Our Mission', pt: 'Nossa Missão' },
  'about.mission.text': {
    en: 'To provide the highest quality agricultural products while maintaining sustainable practices that benefit both our communities and the environment. We believe in growing prosperity from the ground up.',
    pt: 'Fornecer produtos agrícolas da mais alta qualidade, mantendo práticas sustentáveis que beneficiam nossas comunidades e o meio ambiente. Acreditamos em cultivar prosperidade desde as raízes.'
  },
  'about.vision.title': { en: 'Our Vision', pt: 'Nossa Visão' },
  'about.vision.text': {
    en: 'To become a global leader in sustainable horticulture, known for innovation, quality, and environmental stewardship. We envision a world where agriculture and nature thrive together.',
    pt: 'Tornar-nos um líder global em horticultura sustentável, conhecidos por inovação, qualidade e responsabilidade ambiental. Imaginamos um mundo onde agricultura e natureza prosperam juntas.'
  },
  'about.values.title': { en: 'Our Values', pt: 'Nossos Valores' },
  'about.values.sustainability': { en: 'Sustainability', pt: 'Sustentabilidade' },
  'about.values.quality': { en: 'Quality', pt: 'Qualidade' },
  'about.values.innovation': { en: 'Innovation', pt: 'Inovação' },
  'about.values.community': { en: 'Community', pt: 'Comunidade' },

  // Products Page
  'products.title': { en: 'Our Products', pt: 'Nossos Produtos' },
  'products.subtitle': { en: 'Farm Fresh Excellence', pt: 'Excelência Fresca da Fazenda' },
  'products.avocado.name': { en: 'Avocados', pt: 'Abacates' },
  'products.avocado.desc': {
    en: 'Premium Hass avocados grown in optimal conditions for perfect ripeness and flavor. Rich in healthy fats and nutrients.',
    pt: 'Abacates Hass premium cultivados em condições ideais para maturação e sabor perfeitos. Ricos em gorduras saudáveis e nutrientes.'
  },
  'products.moringa.name': { en: 'Moringa', pt: 'Moringa' },
  'products.moringa.desc': {
    en: 'Organic Moringa oleifera leaves and powder, known as the "miracle tree" for its exceptional nutritional benefits.',
    pt: 'Folhas e pó de Moringa oleifera orgânica, conhecida como "árvore milagrosa" por seus excepcionais benefícios nutricionais.'
  },
  'products.oranges.name': { en: 'Oranges', pt: 'Laranjas' },
  'products.oranges.desc': {
    en: 'Sun-ripened citrus fruits bursting with vitamin C and natural sweetness. Perfect for juicing or fresh consumption.',
    pt: 'Frutas cítricas amadurecidas ao sol, repletas de vitamina C e doçura natural. Perfeitas para sucos ou consumo fresco.'
  },
  'products.farmland.name': { en: 'Farmland Services', pt: 'Serviços Agrícolas' },
  'products.farmland.desc': {
    en: 'Comprehensive farmland management and consultation services for sustainable agricultural development.',
    pt: 'Serviços abrangentes de gestão e consultoria agrícola para desenvolvimento agrícola sustentável.'
  },
  'products.learnMore': { en: 'Learn More', pt: 'Saiba Mais' },

  // Recruitment Page
  'recruitment.title': { en: 'Join Our Team', pt: 'Junte-se à Nossa Equipe' },
  'recruitment.subtitle': { en: 'Grow Your Career With Us', pt: 'Cresça Sua Carreira Conosco' },
  'recruitment.intro': {
    en: 'At Income Root International, we believe our people are our greatest asset. Join a team dedicated to sustainable agriculture and making a positive impact on the world.',
    pt: 'Na Income Root International, acreditamos que nossas pessoas são nosso maior patrimônio. Junte-se a uma equipe dedicada à agricultura sustentável e a causar um impacto positivo no mundo.'
  },
  'recruitment.benefits.title': { en: 'Why Work With Us?', pt: 'Por Que Trabalhar Conosco?' },
  'recruitment.benefits.growth': { en: 'Career Growth', pt: 'Crescimento Profissional' },
  'recruitment.benefits.environment': { en: 'Great Work Environment', pt: 'Ótimo Ambiente de Trabalho' },
  'recruitment.benefits.impact': { en: 'Make a Real Impact', pt: 'Cause um Impacto Real' },
  'recruitment.apply': { en: 'Apply Now', pt: 'Candidate-se Agora' },

  // Footer
  'footer.contact': { en: 'Contact Us', pt: 'Contate-Nos' },
  'footer.address': { en: 'Address', pt: 'Endereço' },
  'footer.email': { en: 'Email', pt: 'Email' },
  'footer.phone': { en: 'Phone', pt: 'Telefone' },
  'footer.followUs': { en: 'Follow Us', pt: 'Siga-nos' },
  'footer.rights': { en: 'All rights reserved.', pt: 'Todos os direitos reservados.' },
};

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [language, setLanguage] = useState<Language>('en');

  const t = (key: string): string => {
    const translation = translations[key];
    if (!translation) return key;
    return translation[language];
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = (): LanguageContextType => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};
