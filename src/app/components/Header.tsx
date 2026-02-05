import { Sun, Moon, ShoppingBag, Menu, X, Heart } from 'lucide-react';

import { useState } from 'react';
import { Logo } from './Logo';
import { useTheme } from '../contexts/ThemeContext';
import { useLanguage } from '../contexts/LanguageContext';
import { useFavorites } from '../contexts/FavoritesContext';


interface HeaderProps {
  onFavoritesClick: () => void;
}

export function Header({ onFavoritesClick }: HeaderProps) {
  const { theme, toggleTheme } = useTheme();
  const { language, setLanguage, t } = useLanguage();
  const { favorites } = useFavorites();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);


  return (
    <header className="sticky top-0 z-50 bg-background/80 backdrop-blur-md border-b border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Logo />

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            <a href="#" className="hover:text-purple-500 transition-colors">{t('home')}</a>
            <a href="#shop" className="hover:text-purple-500 transition-colors">{t('shop')}</a>
            <a href="#" className="hover:text-purple-500 transition-colors">{t('about')}</a>
            <a href="#" className="hover:text-purple-500 transition-colors">{t('contact')}</a>
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-4">
            {/* Language Switcher */}
            <div className="hidden sm:flex items-center gap-2 bg-secondary rounded-full p-1">
              <button
                onClick={() => setLanguage('fr')}
                className={`px-3 py-1 rounded-full transition-all ${language === 'fr' ? 'bg-primary text-primary-foreground' : 'hover:bg-accent'
                  }`}
              >
                FR
              </button>
              <button
                onClick={() => setLanguage('en')}
                className={`px-3 py-1 rounded-full transition-all ${language === 'en' ? 'bg-primary text-primary-foreground' : 'hover:bg-accent'
                  }`}
              >
                EN
              </button>
            </div>

            {/* Theme Toggle */}
            <button
              onClick={toggleTheme}
              className="p-2 rounded-full bg-secondary hover:bg-accent transition-all"
              aria-label="Toggle theme"
            >
              {theme === 'light' ? <Moon className="w-5 h-5" /> : <Sun className="w-5 h-5" />}
            </button>

            {/* Favorites Icon */}
            <button
              onClick={onFavoritesClick}
              className="p-2 rounded-full bg-secondary hover:bg-accent transition-all relative"
            >
              <Heart className="w-5 h-5" />
              {favorites.length > 0 && (
                <span className="absolute -top-1 -right-1 bg-gradient-to-r from-purple-500 to-pink-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center animate-in zoom-in">
                  {favorites.length}
                </span>
              )}
            </button>

            {/* Cart Icon */}
            <button className="p-2 rounded-full bg-secondary hover:bg-accent transition-all relative">

              <ShoppingBag className="w-5 h-5" />
              <span className="absolute -top-1 -right-1 bg-gradient-to-r from-purple-500 to-pink-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                0
              </span>
            </button>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 rounded-full bg-secondary hover:bg-accent transition-all"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden py-4 border-t border-border">
            <nav className="flex flex-col gap-4">
              <a href="#" className="hover:text-purple-500 transition-colors">{t('home')}</a>
              <a href="#shop" className="hover:text-purple-500 transition-colors">{t('shop')}</a>
              <a href="#" className="hover:text-purple-500 transition-colors">{t('about')}</a>
              <a href="#" className="hover:text-purple-500 transition-colors">{t('contact')}</a>

              <div className="flex flex-col gap-4 pt-4 border-t border-border">
                <button
                  onClick={() => {
                    onFavoritesClick();
                    setMobileMenuOpen(false);
                  }}
                  className="flex items-center gap-2 hover:text-purple-500 transition-colors"
                >
                  <Heart className="w-5 h-5" />
                  {language === 'fr' ? 'Mes Favoris' : 'My Favorites'}
                  {favorites.length > 0 && (
                    <span className="bg-gradient-to-r from-purple-500 to-pink-500 text-white text-[10px] rounded-full px-2 py-0.5">
                      {favorites.length}
                    </span>
                  )}
                </button>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => setLanguage('fr')}
                    className={`px-4 py-2 rounded-full transition-all text-sm ${language === 'fr' ? 'bg-primary text-primary-foreground' : 'bg-secondary hover:bg-accent'
                      }`}
                  >
                    Français
                  </button>
                  <button
                    onClick={() => setLanguage('en')}
                    className={`px-4 py-2 rounded-full transition-all text-sm ${language === 'en' ? 'bg-primary text-primary-foreground' : 'bg-secondary hover:bg-accent'
                      }`}
                  >
                    English
                  </button>
                </div>
              </div>

            </nav>
          </div>
        )}
      </div>
    </header>
  );
}
