import React, { createContext, useContext, useState } from 'react';

type Language = 'fr' | 'en';

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
}

const translations = {
  fr: {
    // Navigation
    home: 'Accueil',
    shop: 'Boutique',
    about: 'À Propos',
    contact: 'Contact',
    
    // Hero
    heroTitle: 'Découvrez AURA',
    heroSubtitle: 'Votre destination mode pour les vêtements et chaussures tendance',
    shopNow: 'Acheter Maintenant',
    
    // Categories
    allCategories: 'Toutes les catégories',
    men: 'Hommes',
    women: 'Femmes',
    shoes: 'Chaussures',
    accessories: 'Accessoires',
    
    // Search
    searchPlaceholder: 'Rechercher des produits...',
    
    // Products
    orderOnWhatsApp: 'Commander sur WhatsApp',
    newArrival: 'Nouveauté',
    sale: 'Promo',
    
    // Filters
    filters: 'Filtres',
    priceRange: 'Gamme de prix',
    sortBy: 'Trier par',
    sortNewest: 'Plus récent',
    sortPriceLow: 'Prix croissant',
    sortPriceHigh: 'Prix décroissant',
    sortPopular: 'Populaire',
    
    // Footer
    followUs: 'Suivez-nous',
    allRightsReserved: 'Tous droits réservés',
  },
  en: {
    // Navigation
    home: 'Home',
    shop: 'Shop',
    about: 'About',
    contact: 'Contact',
    
    // Hero
    heroTitle: 'Discover AURA',
    heroSubtitle: 'Your fashion destination for trendy clothes and shoes',
    shopNow: 'Shop Now',
    
    // Categories
    allCategories: 'All Categories',
    men: 'Men',
    women: 'Women',
    shoes: 'Shoes',
    accessories: 'Accessories',
    
    // Search
    searchPlaceholder: 'Search products...',
    
    // Products
    orderOnWhatsApp: 'Order on WhatsApp',
    newArrival: 'New',
    sale: 'Sale',
    
    // Filters
    filters: 'Filters',
    priceRange: 'Price Range',
    sortBy: 'Sort By',
    sortNewest: 'Newest',
    sortPriceLow: 'Price: Low to High',
    sortPriceHigh: 'Price: High to Low',
    sortPopular: 'Popular',
    
    // Footer
    followUs: 'Follow Us',
    allRightsReserved: 'All rights reserved',
  }
};

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [language, setLanguage] = useState<Language>('fr');

  const t = (key: string): string => {
    return translations[language][key as keyof typeof translations.fr] || key;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within LanguageProvider');
  }
  return context;
}
