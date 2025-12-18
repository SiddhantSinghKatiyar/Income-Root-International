import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { useLanguage } from '@/contexts/LanguageContext';
import { TrendingUp, Users, Leaf, ExternalLink } from 'lucide-react';
import { Button } from '@/components/ui/button';

const Recruitment = () => {
  const { t, language } = useLanguage();

  const benefits = [
    {
      icon: TrendingUp,
      en: { title: 'Career Growth', desc: 'Clear paths for advancement and professional development opportunities.' },
      pt: { title: 'Crescimento Profissional', desc: 'Caminhos claros para avanço e oportunidades de desenvolvimento profissional.' }
    },
    {
      icon: Users,
      en: { title: 'Great Team', desc: 'Work alongside passionate professionals dedicated to sustainable agriculture.' },
      pt: { title: 'Ótima Equipe', desc: 'Trabalhe ao lado de profissionais apaixonados dedicados à agricultura sustentável.' }
    },
    {
      icon: Leaf,
      en: { title: 'Make an Impact', desc: 'Contribute to a greener future through meaningful, purposeful work.' },
      pt: { title: 'Cause Impacto', desc: 'Contribua para um futuro mais verde através de trabalho significativo.' }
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
              {t('recruitment.title')}
            </h1>
            <p className="font-display text-2xl md:text-3xl text-citrus italic animate-slide-up" style={{ animationDelay: '0.1s' }}>
              {t('recruitment.subtitle')}
            </p>
          </div>
        </div>
      </section>

      {/* Introduction */}
      <section className="py-16 bg-background">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <p className="text-xl text-muted-foreground leading-relaxed">
              {t('recruitment.intro')}
            </p>
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="py-16 bg-card">
        <div className="container mx-auto px-4">
          <h2 className="font-display text-4xl font-bold text-foreground text-center mb-12">
            {t('recruitment.benefits.title')}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {benefits.map((benefit, index) => {
              const content = language === 'en' ? benefit.en : benefit.pt;
              return (
                <div 
                  key={index}
                  className="text-center p-8 rounded-2xl bg-background shadow-soft animate-slide-up"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <div className="w-16 h-16 rounded-full bg-citrus/10 flex items-center justify-center mx-auto mb-6">
                    <benefit.icon className="w-8 h-8 text-citrus" />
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

      {/* Application Form Section */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="font-display text-4xl font-bold text-foreground mb-4">
                {language === 'en' ? 'Ready to Apply?' : 'Pronto para se Candidatar?'}
              </h2>
              <p className="text-muted-foreground text-lg">
                {language === 'en' 
                  ? 'Fill out our application form and take the first step towards joining our team.'
                  : 'Preencha nosso formulário de candidatura e dê o primeiro passo para fazer parte da nossa equipe.'}
              </p>
            </div>

            {/* Google Form Embed */}
            <div className="bg-card rounded-3xl shadow-card overflow-hidden">
              <div className="p-8 text-center">
                <div className="w-20 h-20 rounded-full bg-forest/10 flex items-center justify-center mx-auto mb-6">
                  <ExternalLink className="w-10 h-10 text-forest" />
                </div>
                <h3 className="font-display text-2xl font-semibold text-foreground mb-4">
                  {language === 'en' ? 'Job Application Form' : 'Formulário de Candidatura'}
                </h3>
                <p className="text-muted-foreground mb-8 max-w-md mx-auto">
                  {language === 'en'
                    ? 'Click the button below to access our application form and submit your details.'
                    : 'Clique no botão abaixo para acessar nosso formulário de candidatura e enviar seus dados.'}
                </p>
                <Button
                  size="lg"
                  className="bg-forest hover:bg-forest-light text-primary-foreground font-semibold shadow-elevated"
                  onClick={() => window.open('https://forms.google.com', '_blank')}
                >
                  <ExternalLink className="w-5 h-5 mr-2" />
                  {t('recruitment.apply')}
                </Button>
              </div>

              {/* Alternative: Embedded Form (placeholder) */}
              <div className="border-t border-border p-4 bg-muted/50">
                <p className="text-center text-sm text-muted-foreground">
                  {language === 'en'
                    ? 'Or contact us directly at: careers@incomeroot.com'
                    : 'Ou entre em contato diretamente em: careers@incomeroot.com'}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Recruitment;
