import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { useLanguage } from '@/contexts/LanguageContext';
import { Target, Eye, Heart, Users, Sprout, Shield } from 'lucide-react';

const About = () => {
  const { t, language } = useLanguage();

  const values = [
    { 
      icon: Sprout, 
      key: 'sustainability',
      en: { title: 'Sustainability', desc: 'We prioritize environmentally responsible practices in everything we do.' },
      pt: { title: 'Sustentabilidade', desc: 'Priorizamos práticas ambientalmente responsáveis em tudo que fazemos.' }
    },
    { 
      icon: Shield, 
      key: 'quality',
      en: { title: 'Quality', desc: 'We maintain the highest standards in cultivation and production.' },
      pt: { title: 'Qualidade', desc: 'Mantemos os mais altos padrões em cultivo e produção.' }
    },
    { 
      icon: Heart, 
      key: 'innovation',
      en: { title: 'Innovation', desc: 'We embrace new technologies and methods to improve agriculture.' },
      pt: { title: 'Inovação', desc: 'Abraçamos novas tecnologias e métodos para melhorar a agricultura.' }
    },
    { 
      icon: Users, 
      key: 'community',
      en: { title: 'Community', desc: 'We invest in the communities where we grow and operate.' },
      pt: { title: 'Comunidade', desc: 'Investimos nas comunidades onde crescemos e operamos.' }
    },
  ];

  return (
    <div className="min-h-screen">
      <Navbar />
      
      {/* Hero Section */}
      <section className="pt-32 pb-20 bg-gradient-hero">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="font-display text-5xl md:text-6xl font-bold text-primary-foreground mb-4 animate-slide-up">
              {t('about.title')}
            </h1>
            <p className="font-display text-2xl md:text-3xl text-citrus italic animate-slide-up" style={{ animationDelay: '0.1s' }}>
              {t('about.subtitle')}
            </p>
          </div>
        </div>
      </section>

      {/* Introduction */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <p className="text-xl text-muted-foreground leading-relaxed text-center animate-fade-in">
              {t('about.intro')}
            </p>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20 bg-card">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 max-w-6xl mx-auto">
            {/* Mission */}
            <div className="p-10 rounded-3xl bg-background shadow-card animate-slide-up">
              <div className="w-16 h-16 rounded-2xl bg-forest flex items-center justify-center mb-6">
                <Target className="w-8 h-8 text-primary-foreground" />
              </div>
              <h2 className="font-display text-3xl font-bold text-foreground mb-4">
                {t('about.mission.title')}
              </h2>
              <p className="text-muted-foreground leading-relaxed">
                {t('about.mission.text')}
              </p>
            </div>

            {/* Vision */}
            <div className="p-10 rounded-3xl bg-background shadow-card animate-slide-up" style={{ animationDelay: '0.2s' }}>
              <div className="w-16 h-16 rounded-2xl bg-citrus flex items-center justify-center mb-6">
                <Eye className="w-8 h-8 text-foreground" />
              </div>
              <h2 className="font-display text-3xl font-bold text-foreground mb-4">
                {t('about.vision.title')}
              </h2>
              <p className="text-muted-foreground leading-relaxed">
                {t('about.vision.text')}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <h2 className="font-display text-4xl font-bold text-foreground text-center mb-16">
            {t('about.values.title')}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-6xl mx-auto">
            {values.map((value, index) => {
              const content = language === 'en' ? value.en : value.pt;
              return (
                <div 
                  key={value.key}
                  className="text-center group animate-slide-up"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <div className="w-20 h-20 rounded-full bg-terracotta/10 flex items-center justify-center mx-auto mb-6 group-hover:bg-terracotta group-hover:scale-110 transition-all duration-300">
                    <value.icon className="w-10 h-10 text-terracotta group-hover:text-primary-foreground transition-colors" />
                  </div>
                  <h3 className="font-display text-xl font-semibold text-foreground mb-3">
                    {content.title}
                  </h3>
                  <p className="text-muted-foreground">
                    {content.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-20 bg-card">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="font-display text-4xl font-bold text-foreground text-center mb-8">
              {language === 'en' ? 'Our Story' : 'Nossa História'}
            </h2>
            <div className="prose prose-lg mx-auto text-muted-foreground">
              <p className="leading-relaxed mb-6">
                {language === 'en'
                  ? 'Founded with a passion for sustainable agriculture, Income Root International has grown from a small family farm into a leading horticulture company with operations spanning multiple continents.'
                  : 'Fundada com paixão pela agricultura sustentável, a Income Root International cresceu de uma pequena fazenda familiar para uma empresa líder em horticultura com operações em vários continentes.'}
              </p>
              <p className="leading-relaxed mb-6">
                {language === 'en'
                  ? 'Our journey began in the fertile lands of Portugal, where we discovered the perfect conditions for growing premium avocados, citrus fruits, and the remarkable Moringa tree. Today, we continue to expand our reach while staying true to our roots – nurturing the land that nurtures us.'
                  : 'Nossa jornada começou nas terras férteis de Portugal, onde descobrimos as condições perfeitas para cultivar abacates premium, frutas cítricas e a notável árvore Moringa. Hoje, continuamos expandindo nosso alcance enquanto permanecemos fiéis às nossas raízes – nutrindo a terra que nos nutre.'}
              </p>
              <p className="leading-relaxed">
                {language === 'en'
                  ? 'Every product we grow represents our commitment to quality, sustainability, and the communities we serve. We believe that great agriculture is about more than just growing crops – it\'s about growing a better future for everyone.'
                  : 'Cada produto que cultivamos representa nosso compromisso com qualidade, sustentabilidade e as comunidades que servimos. Acreditamos que a grande agricultura é mais do que apenas cultivar colheitas – é cultivar um futuro melhor para todos.'}
              </p>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default About;
