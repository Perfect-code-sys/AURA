import { X, ShoppingCart, Heart, Share2, Star } from 'lucide-react';
import { Product } from '../data/products';
import { useLanguage } from '../contexts/LanguageContext';
import { useFavorites } from '../contexts/FavoritesContext';

import { ImageWithFallback } from './figma/ImageWithFallback';

interface ProductModalProps {
  product: Product | null;
  isOpen: boolean;
  onClose: () => void;
}

export function ProductModal({ product, isOpen, onClose }: ProductModalProps) {
  const { language, t } = useLanguage();
  const { toggleFavorite, isFavorite } = useFavorites();

  if (!isOpen || !product) return null;

  const displayPrice = product.isSale && product.salePrice ? product.salePrice : product.price;
  const whatsappNumber = (product as any).whatsappNumber || "+237676834013";
  const favorited = isFavorite(product.id);


  const handleWhatsAppOrder = () => {
    const productName = product.name[language];
    const message = encodeURIComponent(
      `Bonjour! Je suis intéressé(e) par: ${productName}\nPrix: ${displayPrice.toLocaleString()} FCFA\n\nPouvez-vous me donner plus d'informations?`
    );
    window.open(`https://wa.me/${whatsappNumber}?text=${message}`, '_blank');
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm animate-in fade-in">
      <div className="relative bg-background rounded-2xl shadow-2xl w-full max-w-4xl max-h-[90vh] overflow-y-auto">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-10 p-2 bg-background rounded-full shadow-lg hover:bg-accent transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="grid md:grid-cols-2 gap-8 p-6 sm:p-8">
          {/* Image Section */}
          <div className="space-y-4">
            <div className="relative aspect-[3/4] rounded-xl overflow-hidden bg-muted">
              <ImageWithFallback
                src={product.image}
                alt={product.name[language]}
                className="w-full h-full object-cover"
              />
              {/* Badges */}
              <div className="absolute top-4 left-4 flex flex-col gap-2">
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
            </div>

            {/* Action Buttons */}
            <div className="flex gap-2">
              <button
                onClick={() => toggleFavorite(product)}
                className={`flex-1 py-2 px-4 border border-border rounded-lg transition-colors flex items-center justify-center gap-2 ${favorited ? 'bg-pink-500 text-white border-pink-500' : 'hover:bg-accent text-foreground'
                  }`}
              >
                <Heart className={`w-4 h-4 ${favorited ? 'fill-current' : ''}`} />
                <span className="text-sm">
                  {favorited
                    ? (language === 'fr' ? 'Favoris' : 'Favorited')
                    : (language === 'fr' ? 'Favoris' : 'Favorite')}
                </span>
              </button>

              <button className="flex-1 py-2 px-4 border border-border rounded-lg hover:bg-accent transition-colors flex items-center justify-center gap-2">
                <Share2 className="w-4 h-4" />
                <span className="text-sm">{language === 'fr' ? 'Partager' : 'Share'}</span>
              </button>
            </div>
          </div>

          {/* Details Section */}
          <div className="space-y-6">
            <div>
              <h2 className="mb-2">{product.name[language]}</h2>

              {/* Rating */}
              <div className="flex items-center gap-2 mb-4">
                <div className="flex">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={`w-4 h-4 ${i < 4 ? 'fill-yellow-400 text-yellow-400' : 'text-gray-300'
                        }`}
                    />
                  ))}
                </div>
                <span className="text-sm text-muted-foreground">(128 {language === 'fr' ? 'avis' : 'reviews'})</span>
              </div>

              {/* Price */}
              <div className="flex items-center gap-3 mb-4">
                {product.isSale && product.salePrice ? (
                  <>
                    <span className="text-3xl text-destructive">
                      {product.salePrice.toLocaleString()} FCFA
                    </span>
                    <span className="text-xl text-muted-foreground line-through">
                      {product.price.toLocaleString()} FCFA
                    </span>
                    <span className="px-2 py-1 bg-red-500 text-white text-xs rounded">
                      {Math.round((1 - product.salePrice / product.price) * 100)}% OFF
                    </span>
                  </>
                ) : (
                  <span className="text-3xl">
                    {product.price.toLocaleString()} FCFA
                  </span>
                )}
              </div>
            </div>

            {/* Description */}
            <div>
              <h3 className="mb-2">{language === 'fr' ? 'Description' : 'Description'}</h3>
              <p className="text-muted-foreground leading-relaxed">
                {product.description[language]}
              </p>
            </div>

            {/* Additional Info */}
            <div className="space-y-3 py-4 border-y border-border">
              <div className="flex justify-between">
                <span className="text-muted-foreground">{language === 'fr' ? 'Catégorie' : 'Category'}</span>
                <span>{t(product.category)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">{language === 'fr' ? 'Disponibilité' : 'Availability'}</span>
                <span className="text-green-500">{language === 'fr' ? 'En stock' : 'In Stock'}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">{language === 'fr' ? 'Livraison' : 'Shipping'}</span>
                <span>{language === 'fr' ? 'Gratuite' : 'Free'}</span>
              </div>
            </div>

            {/* Size Selection (for applicable products) */}
            {(product.category === 'men' || product.category === 'women' || product.category === 'shoes') && (
              <div>
                <h4 className="mb-3">{language === 'fr' ? 'Taille' : 'Size'}</h4>
                <div className="flex flex-wrap gap-2">
                  {['XS', 'S', 'M', 'L', 'XL', 'XXL'].map((size) => (
                    <button
                      key={size}
                      className="px-4 py-2 border border-border rounded-lg hover:border-purple-500 hover:bg-purple-500/10 transition-colors"
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* WhatsApp Order Button */}
            <button
              onClick={handleWhatsAppOrder}
              className="w-full py-4 px-6 bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-white rounded-lg flex items-center justify-center gap-3 transition-all hover:scale-105 active:scale-95"
            >
              <svg
                className="w-6 h-6"
                fill="currentColor"
                viewBox="0 0 24 24"
              >
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
              </svg>
              <span className="text-lg">{t('orderOnWhatsApp')}</span>
            </button>

            {/* Additional Info */}
            <p className="text-sm text-muted-foreground text-center">
              {language === 'fr'
                ? '💬 Discutez directement avec nous sur WhatsApp pour finaliser votre commande'
                : '💬 Chat directly with us on WhatsApp to finalize your order'}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}