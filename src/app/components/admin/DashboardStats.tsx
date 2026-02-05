import { Package, ShoppingBag, TrendingUp, DollarSign } from 'lucide-react';
import { useProducts } from '../../contexts/ProductsContext';
import { useLanguage } from '../../contexts/LanguageContext';

export function DashboardStats() {
  const { products } = useProducts();
  const { language } = useLanguage();

  const totalProducts = products.length;
  const inStock = products.filter(p => !(p as any).outOfStock).length;
  const onSale = products.filter(p => p.isSale).length;
  const newArrivals = products.filter(p => p.isNew).length;

  const totalValue = products.reduce((sum, p) => {
    const price = p.isSale && p.salePrice ? p.salePrice : p.price;
    return sum + price;
  }, 0);

  const stats = [
    {
      label: language === 'fr' ? 'Total Produits' : 'Total Products',
      value: totalProducts,
      icon: Package,
      color: 'from-purple-500 to-pink-500',
    },
    {
      label: language === 'fr' ? 'En Stock' : 'In Stock',
      value: inStock,
      icon: ShoppingBag,
      color: 'from-green-500 to-emerald-500',
    },
    {
      label: language === 'fr' ? 'En Promotion' : 'On Sale',
      value: onSale,
      icon: TrendingUp,
      color: 'from-orange-500 to-red-500',
    },
    {
      label: language === 'fr' ? 'Nouveautés' : 'New Arrivals',
      value: newArrivals,
      icon: TrendingUp,
      color: 'from-blue-500 to-cyan-500',
    },
  ];

  return (
    <div className="space-y-6">
      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <div
              key={index}
              className="bg-card border border-border rounded-xl p-6 hover:shadow-lg transition-shadow"
            >
              <div className="flex items-start justify-between mb-4">
                <div className={`p-3 bg-gradient-to-br ${stat.color} rounded-lg`}>
                  <Icon className="w-6 h-6 text-white" />
                </div>
              </div>
              <p className="text-3xl mb-2">{stat.value}</p>
              <p className="text-sm text-muted-foreground">{stat.label}</p>
            </div>
          );
        })}
      </div>

      {/* Total Value */}
      <div className="bg-gradient-to-br from-purple-500 to-pink-500 rounded-xl p-8 text-white">
        <div className="flex items-center gap-4 mb-4">
          <div className="p-4 bg-white/20 rounded-lg">
            <DollarSign className="w-8 h-8" />
          </div>
          <div>
            <p className="text-white/80 text-sm">
              {language === 'fr' ? 'Valeur Totale du Stock' : 'Total Stock Value'}
            </p>
            <p className="text-4xl">{totalValue.toLocaleString()} FCFA</p>
          </div>
        </div>
        <p className="text-white/60 text-sm">
          {language === 'fr' 
            ? 'Valeur calculée sur tous les produits en stock' 
            : 'Value calculated on all products in stock'}
        </p>
      </div>

      {/* Recent Activity */}
      <div className="bg-card border border-border rounded-xl p-6">
        <h3 className="mb-4">
          {language === 'fr' ? 'Produits Récents' : 'Recent Products'}
        </h3>
        <div className="space-y-3">
          {products.slice(0, 5).map((product) => (
            <div
              key={product.id}
              className="flex items-center justify-between p-3 bg-secondary/50 rounded-lg"
            >
              <div className="flex items-center gap-3">
                <img
                  src={product.image}
                  alt={product.name[language]}
                  className="w-10 h-10 rounded-lg object-cover"
                />
                <div>
                  <p className="text-sm">{product.name[language]}</p>
                  <p className="text-xs text-muted-foreground capitalize">
                    {product.category}
                  </p>
                </div>
              </div>
              <div className="text-right">
                <p className="text-sm">
                  {(product.isSale && product.salePrice ? product.salePrice : product.price).toLocaleString()} FCFA
                </p>
                {product.isNew && (
                  <span className="text-xs text-purple-500">
                    {language === 'fr' ? 'Nouveau' : 'New'}
                  </span>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Categories Distribution */}
      <div className="bg-card border border-border rounded-xl p-6">
        <h3 className="mb-4">
          {language === 'fr' ? 'Répartition par Catégorie' : 'Category Distribution'}
        </h3>
        <div className="space-y-3">
          {['men', 'women', 'shoes', 'accessories'].map((category) => {
            const count = products.filter(p => p.category === category).length;
            const percentage = totalProducts > 0 ? (count / totalProducts) * 100 : 0;
            
            const categoryNames: Record<string, { fr: string; en: string }> = {
              men: { fr: 'Hommes', en: 'Men' },
              women: { fr: 'Femmes', en: 'Women' },
              shoes: { fr: 'Chaussures', en: 'Shoes' },
              accessories: { fr: 'Accessoires', en: 'Accessories' },
            };

            return (
              <div key={category}>
                <div className="flex items-center justify-between mb-1">
                  <span className="text-sm capitalize">
                    {categoryNames[category][language]}
                  </span>
                  <span className="text-sm text-muted-foreground">
                    {count} ({percentage.toFixed(0)}%)
                  </span>
                </div>
                <div className="h-2 bg-secondary rounded-full overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-purple-500 to-pink-500"
                    style={{ width: `${percentage}%` }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
