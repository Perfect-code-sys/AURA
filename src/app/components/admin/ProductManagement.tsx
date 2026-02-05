import { useState } from 'react';
import { Plus, Edit, Trash2, Search } from 'lucide-react';
import { useProducts } from '../../contexts/ProductsContext';
import { useLanguage } from '../../contexts/LanguageContext';
import { Product } from '../../data/products';
import { ProductForm } from './ProductForm';
import { ImageWithFallback } from '../figma/ImageWithFallback';

export function ProductManagement() {
  const { products, deleteProduct } = useProducts();
  const { language } = useLanguage();
  const [searchQuery, setSearchQuery] = useState('');
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);

  const filteredProducts = products.filter(p =>
    p.name[language].toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleEdit = (product: Product) => {
    setEditingProduct(product);
    setIsFormOpen(true);
  };

  const handleDelete = (id: string) => {
    if (confirm(language === 'fr' 
      ? 'Êtes-vous sûr de vouloir supprimer ce produit ?' 
      : 'Are you sure you want to delete this product?')) {
      deleteProduct(id);
    }
  };

  const handleCloseForm = () => {
    setIsFormOpen(false);
    setEditingProduct(null);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
          <input
            type="text"
            placeholder={language === 'fr' ? 'Rechercher un produit...' : 'Search product...'}
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2 bg-secondary border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
          />
        </div>
        <button
          onClick={() => setIsFormOpen(true)}
          className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-lg hover:scale-105 transition-transform"
        >
          <Plus className="w-5 h-5" />
          {language === 'fr' ? 'Nouveau Produit' : 'New Product'}
        </button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-secondary/50 rounded-lg p-4">
          <p className="text-sm text-muted-foreground">
            {language === 'fr' ? 'Total Produits' : 'Total Products'}
          </p>
          <p className="text-2xl mt-1">{products.length}</p>
        </div>
        <div className="bg-secondary/50 rounded-lg p-4">
          <p className="text-sm text-muted-foreground">
            {language === 'fr' ? 'En Stock' : 'In Stock'}
          </p>
          <p className="text-2xl mt-1 text-green-500">
            {products.filter(p => !(p as any).outOfStock).length}
          </p>
        </div>
        <div className="bg-secondary/50 rounded-lg p-4">
          <p className="text-sm text-muted-foreground">
            {language === 'fr' ? 'En Promo' : 'On Sale'}
          </p>
          <p className="text-2xl mt-1 text-purple-500">
            {products.filter(p => p.isSale).length}
          </p>
        </div>
      </div>

      {/* Products Table */}
      <div className="bg-card rounded-lg border border-border overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-secondary/50">
              <tr>
                <th className="px-4 py-3 text-left text-sm">
                  {language === 'fr' ? 'Image' : 'Image'}
                </th>
                <th className="px-4 py-3 text-left text-sm">
                  {language === 'fr' ? 'Nom' : 'Name'}
                </th>
                <th className="px-4 py-3 text-left text-sm">
                  {language === 'fr' ? 'Catégorie' : 'Category'}
                </th>
                <th className="px-4 py-3 text-left text-sm">
                  {language === 'fr' ? 'Prix' : 'Price'}
                </th>
                <th className="px-4 py-3 text-left text-sm">
                  {language === 'fr' ? 'Statut' : 'Status'}
                </th>
                <th className="px-4 py-3 text-left text-sm">
                  {language === 'fr' ? 'Actions' : 'Actions'}
                </th>
              </tr>
            </thead>
            <tbody>
              {filteredProducts.map((product) => {
                const displayPrice = product.isSale && product.salePrice ? product.salePrice : product.price;
                return (
                  <tr key={product.id} className="border-t border-border hover:bg-secondary/30">
                    <td className="px-4 py-3">
                      <div className="w-12 h-12 rounded-lg overflow-hidden bg-muted">
                        <ImageWithFallback
                          src={product.image}
                          alt={product.name[language]}
                          className="w-full h-full object-cover"
                        />
                      </div>
                    </td>
                    <td className="px-4 py-3">
                      <div>
                        <p className="font-medium">{product.name[language]}</p>
                        <p className="text-xs text-muted-foreground line-clamp-1">
                          {product.description[language]}
                        </p>
                      </div>
                    </td>
                    <td className="px-4 py-3">
                      <span className="px-2 py-1 bg-secondary rounded text-sm capitalize">
                        {product.category}
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      <div>
                        <p className="font-medium">{displayPrice.toLocaleString()} FCFA</p>
                        {product.isSale && product.salePrice && (
                          <p className="text-xs text-muted-foreground line-through">
                            {product.price.toLocaleString()} FCFA
                          </p>
                        )}
                      </div>
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex gap-1">
                        {product.isNew && (
                          <span className="px-2 py-0.5 bg-purple-500 text-white text-xs rounded">
                            {language === 'fr' ? 'Nouveau' : 'New'}
                          </span>
                        )}
                        {product.isSale && (
                          <span className="px-2 py-0.5 bg-red-500 text-white text-xs rounded">
                            {language === 'fr' ? 'Promo' : 'Sale'}
                          </span>
                        )}
                        {(product as any).outOfStock && (
                          <span className="px-2 py-0.5 bg-gray-500 text-white text-xs rounded">
                            {language === 'fr' ? 'Rupture' : 'Out'}
                          </span>
                        )}
                      </div>
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex gap-2">
                        <button
                          onClick={() => handleEdit(product)}
                          className="p-2 hover:bg-secondary rounded-lg transition-colors"
                        >
                          <Edit className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => handleDelete(product.id)}
                          className="p-2 hover:bg-destructive/10 text-destructive rounded-lg transition-colors"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        {filteredProducts.length === 0 && (
          <div className="text-center py-12">
            <p className="text-muted-foreground">
              {language === 'fr' ? 'Aucun produit trouvé' : 'No products found'}
            </p>
          </div>
        )}
      </div>

      {/* Product Form Modal */}
      {isFormOpen && (
        <ProductForm
          product={editingProduct}
          onClose={handleCloseForm}
        />
      )}
    </div>
  );
}
