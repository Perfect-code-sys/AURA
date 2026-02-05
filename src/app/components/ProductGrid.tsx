import { useState, useEffect } from 'react';
import { Product } from '../data/products';
import { ProductCard } from './ProductCard';
import { ProductModal } from './ProductModal';
import { useLanguage } from '../contexts/LanguageContext';

interface ProductGridProps {
  products: Product[];
}

export function ProductGrid({ products }: ProductGridProps) {
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [isMobile, setIsMobile] = useState(false);
  const { language } = useLanguage();

  // Detect mobile
  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };

    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  if (products.length === 0) {
    return (
      <div className="text-center py-20">
        <p className="text-muted-foreground text-lg">
          {language === 'fr'
            ? 'Aucun produit trouvé. Essayez de modifier vos filtres.'
            : 'No products found. Try adjusting your filters.'}
        </p>
      </div>
    );
  }

  return (
    <>
      {isMobile ? (
        // Native Scroll Snap Carousel on mobile
        <div className="relative -mx-4">
          <div className="flex overflow-x-auto snap-x snap-mandatory scrollbar-hide gap-4 px-4 pb-4">
            {products.map((product) => (
              <div
                key={product.id}
                className="flex-none w-[280px] snap-center"
              >
                <ProductCard
                  product={product}
                  onOrderClick={setSelectedProduct}
                />
              </div>
            ))}
          </div>
          {/* Visual Hint: Gradient on edges */}
          <div className="absolute top-0 left-0 w-8 h-full bg-gradient-to-r from-background to-transparent pointer-events-none opacity-50" />
          <div className="absolute top-0 right-0 w-8 h-full bg-gradient-to-l from-background to-transparent pointer-events-none opacity-50" />
        </div>
      ) : (
        // Grid on desktop
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {products.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onOrderClick={setSelectedProduct}
            />
          ))}
        </div>
      )}

      <ProductModal
        product={selectedProduct}
        isOpen={!!selectedProduct}
        onClose={() => setSelectedProduct(null)}
      />

      <style>{`
        .scrollbar-hide::-webkit-scrollbar {
          display: none;
        }
        .scrollbar-hide {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
      `}</style>
    </>
  );
}