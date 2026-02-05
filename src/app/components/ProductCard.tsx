import { ShoppingCart, Heart, Eye } from 'lucide-react';
import { Product } from '../data/products';
import { useLanguage } from '../contexts/LanguageContext';
import { useFavorites } from '../contexts/FavoritesContext';

import { ImageWithFallback } from './figma/ImageWithFallback';

interface ProductCardProps {
  product: Product;
  onOrderClick: (product: Product) => void;
}

export function ProductCard({ product, onOrderClick }: ProductCardProps) {
  const { language, t } = useLanguage();
  const { toggleFavorite, isFavorite } = useFavorites();

  const displayPrice = product.isSale && product.salePrice ? product.salePrice : product.price;
  const whatsappNumber = (product as any).whatsappNumber || "+237676834013";
  const favorited = isFavorite(product.id);

  const isOutOfStock = (product as any).outOfStock || false;

  const handleWhatsAppOrder = () => {
    const productName = product.name[language];
    const message = encodeURIComponent(
      `Bonjour! Je suis intéressé(e) par: ${productName}\nPrix: ${displayPrice.toLocaleString()} FCFA`
    );
    window.open(`https://wa.me/${whatsappNumber}?text=${message}`, '_blank');
  };

  return (
    <div className="group relative bg-card rounded-xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-border">
      {/* Out of Stock Overlay */}
      {isOutOfStock && (
        <div className="absolute inset-0 bg-black/60 z-20 flex items-center justify-center">
          <div className="bg-red-500 text-white px-4 py-2 rounded-lg text-sm font-medium">
            {language === 'fr' ? 'Rupture de Stock' : 'Out of Stock'}
          </div>
        </div>
      )}

      {/* Badges */}
      <div className="absolute top-3 left-3 z-10 flex flex-col gap-2">
        {product.isNew && (
          <span className="px-3 py-1 bg-gradient-to-r from-purple-500 to-pink-500 text-white text-xs rounded-full">
            {t('newArrival')}
          </span>
        )}
        {product.isSale && (
          <span className="px-3 py-1 bg-red-500 text-white text-xs rounded-full">
            {t('sale')}
          </span>
        )}
      </div>

      {/* Quick Actions */}
      <div className="absolute top-3 right-3 z-10 flex flex-col gap-2 opacity-100 md:opacity-0 md:group-hover:opacity-100 transition-opacity">
        <button
          onClick={() => toggleFavorite(product)}
          className={`p-2 rounded-full shadow-lg hover:scale-110 transition-transform ${favorited ? 'bg-pink-500 text-white' : 'bg-white dark:bg-gray-800'
            }`}
        >
          <Heart className={`w-4 h-4 ${favorited ? 'fill-current' : ''}`} />
        </button>

        <button
          onClick={() => onOrderClick(product)}
          className="p-2 bg-white dark:bg-gray-800 rounded-full shadow-lg hover:scale-110 transition-transform"
        >
          <Eye className="w-4 h-4" />
        </button>
      </div>

      {/* Image */}
      <div className="relative overflow-hidden aspect-square bg-muted">
        <ImageWithFallback
          src={product.image}
          alt={product.name[language]}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
        />
      </div>

      {/* Content */}
      <div className="p-3 space-y-2">
        <div>
          <h3 className="mb-1 line-clamp-1">
            {product.name[language]}
          </h3>
          <p className="text-sm text-muted-foreground line-clamp-2">
            {product.description[language]}
          </p>
        </div>

        {/* Price */}
        <div className="flex items-center gap-2">
          {product.isSale && product.salePrice ? (
            <>
              <span className="text-base text-destructive">
                {product.salePrice.toLocaleString()} FCFA
              </span>
              <span className="text-xs text-muted-foreground line-through">
                {product.price.toLocaleString()} FCFA
              </span>
            </>
          ) : (
            <span className="text-base">
              {product.price.toLocaleString()} FCFA
            </span>
          )}
        </div>

        {/* WhatsApp Order Button */}
        <button
          onClick={handleWhatsAppOrder}
          disabled={isOutOfStock}
          className={`w-full py-2 px-3 rounded-lg flex items-center justify-center gap-2 transition-all text-sm ${isOutOfStock
            ? 'bg-gray-400 cursor-not-allowed'
            : 'bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-white hover:scale-105 active:scale-95'
            }`}
        >
          <svg
            className="w-5 h-5"
            fill="currentColor"
            viewBox="0 0 24 24"
          >
            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
          </svg>
          {t('orderOnWhatsApp')}
        </button>
      </div>
    </div>
  );
}