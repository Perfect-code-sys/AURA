import { X, ShoppingBag, Trash2 } from 'lucide-react';
import { useFavorites } from '../contexts/FavoritesContext';
import { useLanguage } from '../contexts/LanguageContext';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface FavoritesDrawerProps {
    isOpen: boolean;
    onClose: () => void;
}

export function FavoritesDrawer({ isOpen, onClose }: FavoritesDrawerProps) {
    const { favorites, toggleFavorite } = useFavorites();
    const { language, t } = useLanguage();

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-[60] overflow-hidden">
            <div
                className="absolute inset-0 bg-black/50 backdrop-blur-sm transition-opacity"
                onClick={onClose}
            />

            <div className="absolute inset-y-0 right-0 max-w-full flex">
                <div className="w-screen max-w-md bg-background shadow-2xl flex flex-col animate-in slide-in-from-right duration-300">
                    <div className="flex items-center justify-between p-6 border-b border-border">
                        <h2 className="flex items-center gap-2">
                            <ShoppingBag className="w-5 h-5" />
                            {language === 'fr' ? 'Mes Favoris' : 'My Favorites'}
                            <span className="ml-2 px-2 py-0.5 bg-primary/10 text-primary text-xs rounded-full">
                                {favorites.length}
                            </span>
                        </h2>
                        <button onClick={onClose} className="p-2 hover:bg-accent rounded-full transition-colors">
                            <X className="w-5 h-5" />
                        </button>
                    </div>

                    <div className="flex-1 overflow-y-auto p-6">
                        {favorites.length === 0 ? (
                            <div className="h-full flex flex-col items-center justify-center text-center space-y-4">
                                <div className="w-20 h-20 bg-muted rounded-full flex items-center justify-center">
                                    <ShoppingBag className="w-10 h-10 text-muted-foreground" />
                                </div>
                                <div>
                                    <h3 className="text-lg font-medium">
                                        {language === 'fr' ? 'Vos favoris sont vides' : 'Your favorites are empty'}
                                    </h3>
                                    <p className="text-sm text-muted-foreground mt-1">
                                        {language === 'fr'
                                            ? 'Parcourez notre boutique et ajoutez des articles à vos favoris !'
                                            : 'Browse our shop and add items to your favorites!'}
                                    </p>
                                </div>
                                <button
                                    onClick={onClose}
                                    className="px-6 py-2 bg-primary text-primary-foreground rounded-lg hover:opacity-90 transition-opacity"
                                >
                                    {language === 'fr' ? 'Continuer mes achats' : 'Continue shopping'}
                                </button>
                            </div>
                        ) : (
                            <div className="space-y-6">
                                {favorites.map((product) => (
                                    <div key={product.id} className="flex gap-4 group">
                                        <div className="w-24 h-24 rounded-lg overflow-hidden bg-muted flex-shrink-0">
                                            <ImageWithFallback
                                                src={product.image}
                                                alt={product.name[language]}
                                                className="w-full h-full object-cover"
                                            />
                                        </div>
                                        <div className="flex-1 min-w-0">
                                            <h4 className="line-clamp-1">{product.name[language]}</h4>
                                            <p className="text-sm text-muted-foreground line-clamp-1 mb-2">
                                                {product.description[language]}
                                            </p>
                                            <div className="flex items-center justify-between">
                                                <span className="font-medium">
                                                    {(product.isSale && product.salePrice ? product.salePrice : product.price).toLocaleString()} FCFA
                                                </span>
                                                <button
                                                    onClick={() => toggleFavorite(product)}
                                                    className="p-2 text-muted-foreground hover:text-destructive transition-colors"
                                                >
                                                    <Trash2 className="w-4 h-4" />
                                                </button>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>

                    {favorites.length > 0 && (
                        <div className="p-6 border-t border-border bg-muted/30">
                            <button
                                onClick={() => {
                                    onClose();
                                    window.location.hash = 'shop';
                                }}
                                className="w-full py-4 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-xl font-medium hover:scale-[1.02] transition-transform active:scale-95 shadow-lg"
                            >
                                {language === 'fr' ? 'Voir tous les produits' : 'See all products'}
                            </button>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
