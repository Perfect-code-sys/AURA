import { Facebook, Instagram, Twitter, Youtube, Mail, Phone, MapPin } from 'lucide-react';
import { Logo } from './Logo';
import { useLanguage } from '../contexts/LanguageContext';

export function Footer() {
  const { t, language } = useLanguage();
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-secondary/50 border-t border-border mt-20 hidden md:block">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
          {/* Brand */}
          <div className="space-y-4">
            <Logo />
            <p className="text-sm text-muted-foreground">
              {language === 'fr'
                ? 'Votre destination mode pour les tendances les plus récentes en vêtements et chaussures.'
                : 'Your fashion destination for the latest trends in clothing and shoes.'}
            </p>
            <div className="flex gap-3">
              <a href="#" className="p-2 bg-background rounded-full hover:bg-purple-500 hover:text-white transition-colors">
                <Facebook className="w-4 h-4" />
              </a>
              <a href="#" className="p-2 bg-background rounded-full hover:bg-purple-500 hover:text-white transition-colors">
                <Instagram className="w-4 h-4" />
              </a>
              <a href="#" className="p-2 bg-background rounded-full hover:bg-purple-500 hover:text-white transition-colors">
                <Twitter className="w-4 h-4" />
              </a>
              <a href="#" className="p-2 bg-background rounded-full hover:bg-purple-500 hover:text-white transition-colors">
                <Youtube className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Shop */}
          <div>
            <h4 className="mb-4">{language === 'fr' ? 'Boutique' : 'Shop'}</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="text-muted-foreground hover:text-purple-500 transition-colors">{t('men')}</a></li>
              <li><a href="#" className="text-muted-foreground hover:text-purple-500 transition-colors">{t('women')}</a></li>
              <li><a href="#" className="text-muted-foreground hover:text-purple-500 transition-colors">{t('shoes')}</a></li>
              <li><a href="#" className="text-muted-foreground hover:text-purple-500 transition-colors">{t('accessories')}</a></li>
              <li><a href="#" className="text-muted-foreground hover:text-purple-500 transition-colors">{language === 'fr' ? 'Nouveautés' : 'New Arrivals'}</a></li>
            </ul>
          </div>

          {/* Customer Service */}
          <div>
            <h4 className="mb-4">{language === 'fr' ? 'Service Client' : 'Customer Service'}</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="text-muted-foreground hover:text-purple-500 transition-colors">{t('contact')}</a></li>
              <li><a href="#" className="text-muted-foreground hover:text-purple-500 transition-colors">{language === 'fr' ? 'FAQ' : 'FAQ'}</a></li>
              <li><a href="#" className="text-muted-foreground hover:text-purple-500 transition-colors">{language === 'fr' ? 'Livraison' : 'Shipping'}</a></li>
              <li><a href="#" className="text-muted-foreground hover:text-purple-500 transition-colors">{language === 'fr' ? 'Retours' : 'Returns'}</a></li>
              <li><a href="#" className="text-muted-foreground hover:text-purple-500 transition-colors">{language === 'fr' ? 'Guide des tailles' : 'Size Guide'}</a></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="mb-4">{t('contact')}</h4>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-2">
                <MapPin className="w-4 h-4 mt-1 text-muted-foreground flex-shrink-0" />
                <span className="text-muted-foreground">
                  {language === 'fr' ? '123 Rue de la Mode, Casablanca, Maroc' : '123 Fashion Street, Casablanca, Morocco'}
                </span>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-muted-foreground" />
                <a href="tel:+237676834013" className="text-muted-foreground hover:text-purple-500 transition-colors">
                  +237 676 834 013
                </a>

              </li>
              <li className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-muted-foreground" />
                <a href="mailto:contact@aura.com" className="text-muted-foreground hover:text-purple-500 transition-colors">
                  contact@aura.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className="pt-8 border-t border-border text-center text-sm text-muted-foreground">
          <p>© {currentYear} AURA. {t('allRightsReserved')}.</p>
        </div>
      </div>
    </footer>
  );
}
