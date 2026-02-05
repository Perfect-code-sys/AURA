import { useState, useMemo } from 'react';
import { ThemeProvider } from './contexts/ThemeContext';
import { LanguageProvider, useLanguage } from './contexts/LanguageContext';
import { AdminProvider, useAdmin } from './contexts/AdminContext';
import { ProductsProvider, useProducts } from './contexts/ProductsContext';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { ProductFilters } from './components/ProductFilters';
import { ProductGrid } from './components/ProductGrid';
import { Footer } from './components/Footer';
import { SplashScreen } from './components/SplashScreen';
import { AdminLogin } from './components/AdminLogin';
import { AdminDashboard } from './components/AdminDashboard';
import { Lock, Heart } from 'lucide-react';
import { FavoritesProvider, useFavorites } from './contexts/FavoritesContext';
import { FavoritesDrawer } from './components/FavoritesDrawer';


function AppContent() {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState('newest');
  const [showSplash, setShowSplash] = useState(true);
  const [showAdminLogin, setShowAdminLogin] = useState(false);
  const [showAdminDashboard, setShowAdminDashboard] = useState(false);
  const { language, t } = useLanguage();
  const { products } = useProducts();
  const { isAdmin } = useAdmin();
  const [isFavoritesOpen, setIsFavoritesOpen] = useState(false);


  // Admin access - triple click on logo
  const [clickCount, setClickCount] = useState(0);
  const [clickTimeout, setClickTimeout] = useState<NodeJS.Timeout | null>(null);

  const handleLogoClick = () => {
    setClickCount(prev => prev + 1);

    if (clickTimeout) {
      clearTimeout(clickTimeout);
    }

    const timeout = setTimeout(() => {
      if (clickCount + 1 >= 3) {
        if (isAdmin) {
          setShowAdminDashboard(true);
        } else {
          setShowAdminLogin(true);
        }
      }
      setClickCount(0);
    }, 500);

    setClickTimeout(timeout);
  };

  // Filter and sort products
  const filteredProducts = useMemo(() => {
    let filtered = [...products];

    // Filter by category
    if (selectedCategory !== 'all') {
      filtered = filtered.filter(p => p.category === selectedCategory);
    }

    // Filter by search query
    if (searchQuery) {
      filtered = filtered.filter(p =>
        p.name[language].toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.description[language].toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    // Sort products
    switch (sortBy) {
      case 'newest':
        filtered = filtered.sort((a, b) => (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0));
        break;
      case 'price-low':
        filtered = filtered.sort((a, b) => {
          const priceA = a.isSale && a.salePrice ? a.salePrice : a.price;
          const priceB = b.isSale && b.salePrice ? b.salePrice : b.price;
          return priceA - priceB;
        });
        break;
      case 'price-high':
        filtered = filtered.sort((a, b) => {
          const priceA = a.isSale && a.salePrice ? a.salePrice : a.price;
          const priceB = b.isSale && b.salePrice ? b.salePrice : b.price;
          return priceB - priceA;
        });
        break;
      case 'popular':
        filtered = filtered.sort((a, b) => (b.isSale ? 1 : 0) - (a.isSale ? 1 : 0));
        break;
    }

    return filtered;
  }, [selectedCategory, searchQuery, sortBy, language, products]);

  if (showSplash) {
    return <SplashScreen onFinish={() => setShowSplash(false)} />;
  }

  return (
    <div className="min-h-screen bg-background" onClick={handleLogoClick}>
      <Header onFavoritesClick={() => setIsFavoritesOpen(true)} />
      <Hero />


      {/* Main Shop Section */}
      <section id="shop" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <ProductFilters
          selectedCategory={selectedCategory}
          setSelectedCategory={setSelectedCategory}
          searchQuery={searchQuery}
          setSearchQuery={setSearchQuery}
          sortBy={sortBy}
          setSortBy={setSortBy}
        />

        <div className="mt-8">
          {selectedCategory === 'all' && !searchQuery ? (
            <div className="space-y-16">
              {['men', 'women', 'shoes', 'accessories'].map(cat => {
                const categoryProducts = filteredProducts.filter(p => p.category === cat);
                if (categoryProducts.length === 0) return null;

                return (
                  <div key={cat} className="space-y-6">
                    <div className="flex items-center justify-between border-b border-border pb-4">
                      <h2 className="text-2xl font-bold tracking-tight">
                        {t(cat)}
                      </h2>
                      <p className="text-sm text-muted-foreground">
                        {categoryProducts.length} {language === 'fr' ? 'produits' : 'products'}
                      </p>
                    </div>
                    <ProductGrid products={categoryProducts} />
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="space-y-6">
              <div className="flex items-center justify-between mb-6">
                <p className="text-muted-foreground">
                  {language === 'fr'
                    ? `${filteredProducts.length} produit${filteredProducts.length > 1 ? 's' : ''} trouvé${filteredProducts.length > 1 ? 's' : ''}`
                    : `${filteredProducts.length} product${filteredProducts.length !== 1 ? 's' : ''} found`}
                </p>
              </div>
              <ProductGrid products={filteredProducts} />
            </div>
          )}
        </div>

      </section>

      <Footer />

      {/* Admin Login Modal */}
      {showAdminLogin && !isAdmin && (
        <AdminLogin onClose={() => setShowAdminLogin(false)} />
      )}

      {/* Admin Dashboard */}
      {showAdminDashboard && isAdmin && (
        <AdminDashboard onClose={() => setShowAdminDashboard(false)} />
      )}

      {/* Hidden Admin Access Hint */}
      <div className="fixed bottom-4 right-4 opacity-0 hover:opacity-100 transition-opacity">
        <div className="bg-secondary p-2 rounded-lg text-xs text-muted-foreground flex items-center gap-2">
          <Lock className="w-3 h-3" />
          <span>Admin: 3x click</span>
        </div>
      </div>
      {/* Favorites Drawer */}
      <FavoritesDrawer isOpen={isFavoritesOpen} onClose={() => setIsFavoritesOpen(false)} />
    </div>

  );
}

export default function App() {
  return (
    <ThemeProvider>
      <LanguageProvider>
        <AdminProvider>
          <ProductsProvider>
            <FavoritesProvider>
              <AppContent />
            </FavoritesProvider>
          </ProductsProvider>

        </AdminProvider>
      </LanguageProvider>
    </ThemeProvider>
  );
}