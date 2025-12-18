import { Link } from 'react-router-dom';
import { Instagram, Facebook, Mail, Phone, MapPin, Leaf } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';

const Footer = () => {
  const { t } = useLanguage();

  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="space-y-4">
            <Link to="/" className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-full bg-primary-foreground/10 flex items-center justify-center">
                <Leaf className="w-7 h-7 text-citrus" />
              </div>
              <div>
                <span className="font-display text-xl font-semibold tracking-tight">
                  Income Root
                </span>
                <span className="block text-primary-foreground/70 text-xs tracking-widest uppercase">
                  International
                </span>
              </div>
            </Link>
            <p className="text-primary-foreground/70 text-sm leading-relaxed">
              Growing the future of sustainable agriculture with premium horticulture solutions.
            </p>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h4 className="font-display text-lg font-semibold">Quick Links</h4>
            <nav className="flex flex-col gap-2">
              <Link to="/" className="text-primary-foreground/70 hover:text-primary-foreground transition-colors text-sm">
                {t('nav.home')}
              </Link>
              <Link to="/about" className="text-primary-foreground/70 hover:text-primary-foreground transition-colors text-sm">
                {t('nav.about')}
              </Link>
              <Link to="/products" className="text-primary-foreground/70 hover:text-primary-foreground transition-colors text-sm">
                {t('nav.products')}
              </Link>
              <Link to="/recruitment" className="text-primary-foreground/70 hover:text-primary-foreground transition-colors text-sm">
                {t('nav.recruitment')}
              </Link>
            </nav>
          </div>

          {/* Contact */}
          <div className="space-y-4">
            <h4 className="font-display text-lg font-semibold">{t('footer.contact')}</h4>
            <div className="space-y-3">
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-citrus mt-0.5 flex-shrink-0" />
                <p className="text-primary-foreground/70 text-sm">
                  123 Agriculture Way<br />
                  Farmville, AG 12345<br />
                  Portugal
                </p>
              </div>
              <div className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-citrus flex-shrink-0" />
                <a href="mailto:contact@incomeroot.com" className="text-primary-foreground/70 hover:text-primary-foreground transition-colors text-sm">
                  contact@incomeroot.com
                </a>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-citrus flex-shrink-0" />
                <a href="tel:+351123456789" className="text-primary-foreground/70 hover:text-primary-foreground transition-colors text-sm">
                  +351 123 456 789
                </a>
              </div>
            </div>
          </div>

          {/* Social */}
          <div className="space-y-4">
            <h4 className="font-display text-lg font-semibold">{t('footer.followUs')}</h4>
            <div className="flex gap-3">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-primary-foreground/10 flex items-center justify-center hover:bg-citrus hover:text-foreground transition-all duration-300"
                aria-label="Instagram"
              >
                <Instagram className="w-5 h-5" />
              </a>
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-primary-foreground/10 flex items-center justify-center hover:bg-citrus hover:text-foreground transition-all duration-300"
                aria-label="Facebook"
              >
                <Facebook className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-primary-foreground/10">
          <p className="text-center text-primary-foreground/60 text-sm">
            © {new Date().getFullYear()} Income Root International. {t('footer.rights')}
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
