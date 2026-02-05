import { useState, useEffect } from 'react';
import { X, Upload } from 'lucide-react';
import { useProducts } from '../../contexts/ProductsContext';
import { useLanguage } from '../../contexts/LanguageContext';
import { Product } from '../../data/products';

interface ProductFormProps {
  product: Product | null;
  onClose: () => void;
}

export function ProductForm({ product, onClose }: ProductFormProps) {
  const { addProduct, updateProduct } = useProducts();
  const { language } = useLanguage();
  const isEditing = !!product;

  const [formData, setFormData] = useState({
    nameFr: product?.name.fr || '',
    nameEn: product?.name.en || '',
    descriptionFr: product?.description.fr || '',
    descriptionEn: product?.description.en || '',
    price: product?.price || 0,
    salePrice: product?.salePrice || 0,
    image: product?.image || '',
    category: product?.category || 'men',
    isNew: product?.isNew || false,
    isSale: product?.isSale || false,
    outOfStock: (product as any)?.outOfStock || false,
    whatsappNumber: (product as any)?.whatsappNumber || '+237676834013',
  });


  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const productData: Product = {
      id: product?.id || Date.now().toString(),
      name: {
        fr: formData.nameFr,
        en: formData.nameEn,
      },
      description: {
        fr: formData.descriptionFr,
        en: formData.descriptionEn,
      },
      price: formData.price,
      salePrice: formData.isSale ? formData.salePrice : undefined,
      image: formData.image,
      category: formData.category as any,
      isNew: formData.isNew,
      isSale: formData.isSale,
      ...(formData.outOfStock && { outOfStock: true }),
      ...(formData.whatsappNumber && { whatsappNumber: formData.whatsappNumber }),
    };

    if (isEditing) {
      updateProduct(product.id, productData);
    } else {
      addProduct(productData);
    }

    onClose();
  };

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setFormData({ ...formData, image: reader.result as string });
      };
      reader.readAsDataURL(file);
    }
  };


  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm animate-in fade-in">
      <div className="bg-background rounded-2xl shadow-2xl w-full max-w-4xl max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="sticky top-0 bg-background border-b border-border p-6 flex items-center justify-between">
          <h2>
            {isEditing
              ? language === 'fr' ? 'Modifier le produit' : 'Edit Product'
              : language === 'fr' ? 'Nouveau produit' : 'New Product'}
          </h2>
          <button
            onClick={onClose}
            className="p-2 rounded-full hover:bg-accent transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="p-6 space-y-6">
          {/* Basic Info */}
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <label className="block mb-2 text-sm">
                {language === 'fr' ? 'Nom (Français)' : 'Name (French)'}
              </label>
              <input
                type="text"
                value={formData.nameFr}
                onChange={(e) => setFormData({ ...formData, nameFr: e.target.value })}
                className="w-full px-4 py-2 bg-secondary border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                required
              />
            </div>
            <div>
              <label className="block mb-2 text-sm">
                {language === 'fr' ? 'Nom (Anglais)' : 'Name (English)'}
              </label>
              <input
                type="text"
                value={formData.nameEn}
                onChange={(e) => setFormData({ ...formData, nameEn: e.target.value })}
                className="w-full px-4 py-2 bg-secondary border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                required
              />
            </div>
          </div>

          {/* Descriptions */}
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <label className="block mb-2 text-sm">
                {language === 'fr' ? 'Description (Français)' : 'Description (French)'}
              </label>
              <textarea
                value={formData.descriptionFr}
                onChange={(e) => setFormData({ ...formData, descriptionFr: e.target.value })}
                className="w-full px-4 py-2 bg-secondary border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 min-h-[100px]"
                required
              />
            </div>
            <div>
              <label className="block mb-2 text-sm">
                {language === 'fr' ? 'Description (Anglais)' : 'Description (English)'}
              </label>
              <textarea
                value={formData.descriptionEn}
                onChange={(e) => setFormData({ ...formData, descriptionEn: e.target.value })}
                className="w-full px-4 py-2 bg-secondary border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 min-h-[100px]"
                required
              />
            </div>
          </div>

          {/* Pricing */}
          <div className="grid md:grid-cols-3 gap-6">
            <div>
              <label className="block mb-2 text-sm">
                {language === 'fr' ? 'Prix (FCFA)' : 'Price (FCFA)'}
              </label>
              <input
                type="number"
                value={formData.price}
                onChange={(e) => setFormData({ ...formData, price: Number(e.target.value) })}
                className="w-full px-4 py-2 bg-secondary border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                required
                min="0"
              />
            </div>
            <div>
              <label className="block mb-2 text-sm">
                {language === 'fr' ? 'Prix Promo (FCFA)' : 'Sale Price (FCFA)'}
              </label>
              <input
                type="number"
                value={formData.salePrice}
                onChange={(e) => setFormData({ ...formData, salePrice: Number(e.target.value) })}
                className="w-full px-4 py-2 bg-secondary border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                min="0"
                disabled={!formData.isSale}
              />
            </div>
            <div>
              <label className="block mb-2 text-sm">
                {language === 'fr' ? 'Catégorie' : 'Category'}
              </label>
              <select
                value={formData.category}
                onChange={(e) => setFormData({ ...formData, category: e.target.value as any })}
                className="w-full px-4 py-2 bg-secondary border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
              >
                <option value="men">{language === 'fr' ? 'Hommes' : 'Men'}</option>
                <option value="women">{language === 'fr' ? 'Femmes' : 'Women'}</option>
                <option value="shoes">{language === 'fr' ? 'Chaussures' : 'Shoes'}</option>
                <option value="accessories">{language === 'fr' ? 'Accessoires' : 'Accessories'}</option>
              </select>
            </div>
          </div>

          {/* Image Picker */}
          <div>
            <label className="block mb-2 text-sm">
              {language === 'fr' ? 'Photo du produit' : 'Product Photo'}
            </label>
            <div className="flex items-start gap-4">
              <div
                className={`flex-shrink-0 w-32 h-32 rounded-xl border-2 border-dashed border-border overflow-hidden flex flex-col items-center justify-center cursor-pointer hover:border-purple-500 hover:bg-purple-500/5 transition-all group relative ${formData.image ? 'border-solid' : ''}`}
                onClick={() => document.getElementById('image-upload')?.click()}
              >
                {formData.image ? (
                  <>
                    <img src={formData.image} alt="Preview" className="w-full h-full object-cover" />
                    <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                      <Upload className="w-6 h-6 text-white" />
                    </div>
                  </>
                ) : (
                  <>
                    <Upload className="w-8 h-8 text-muted-foreground group-hover:text-purple-500 transition-colors" />
                    <span className="mt-2 text-[10px] text-muted-foreground text-center px-2">
                      {language === 'fr' ? 'Cliquez pour uploader' : 'Click to upload'}
                    </span>
                  </>
                )}
              </div>
              <div className="flex-1 space-y-2">
                <input
                  id="image-upload"
                  type="file"
                  accept="image/*"
                  onChange={handleImageChange}
                  className="hidden"
                />
                <button
                  type="button"
                  onClick={() => document.getElementById('image-upload')?.click()}
                  className="px-4 py-2 bg-secondary border border-border rounded-lg text-sm hover:bg-accent transition-colors"
                >
                  {language === 'fr' ? 'Choisir une image' : 'Choose an image'}
                </button>
                <p className="text-[10px] text-muted-foreground">
                  {language === 'fr'
                    ? 'Format recommandé: Carré (1:1), JPG ou PNG.'
                    : 'Recommended format: Square (1:1), JPG or PNG.'}
                </p>
                {formData.image && (
                  <button
                    type="button"
                    onClick={() => setFormData({ ...formData, image: '' })}
                    className="text-xs text-red-500 hover:underline block"
                  >
                    {language === 'fr' ? 'Supprimer' : 'Remove'}
                  </button>
                )}
              </div>
            </div>
          </div>


          {/* WhatsApp Number */}
          <div>
            <label className="block mb-2 text-sm">
              {language === 'fr' ? 'Numéro WhatsApp' : 'WhatsApp Number'}
            </label>
            <input
              type="tel"
              value={formData.whatsappNumber}
              onChange={(e) => setFormData({ ...formData, whatsappNumber: e.target.value })}
              className="w-full px-4 py-2 bg-secondary border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
              placeholder="+212600000000"
            />
          </div>

          {/* Toggles */}
          <div className="grid md:grid-cols-3 gap-6">
            <label className="flex items-center gap-3 p-4 bg-secondary rounded-lg cursor-pointer">
              <input
                type="checkbox"
                checked={formData.isNew}
                onChange={(e) => setFormData({ ...formData, isNew: e.target.checked })}
                className="w-5 h-5"
              />
              <span>{language === 'fr' ? 'Nouveau' : 'New Arrival'}</span>
            </label>
            <label className="flex items-center gap-3 p-4 bg-secondary rounded-lg cursor-pointer">
              <input
                type="checkbox"
                checked={formData.isSale}
                onChange={(e) => setFormData({ ...formData, isSale: e.target.checked })}
                className="w-5 h-5"
              />
              <span>{language === 'fr' ? 'En Promotion' : 'On Sale'}</span>
            </label>
            <label className="flex items-center gap-3 p-4 bg-secondary rounded-lg cursor-pointer">
              <input
                type="checkbox"
                checked={formData.outOfStock}
                onChange={(e) => setFormData({ ...formData, outOfStock: e.target.checked })}
                className="w-5 h-5"
              />
              <span>{language === 'fr' ? 'Rupture de Stock' : 'Out of Stock'}</span>
            </label>
          </div>

          {/* Actions */}
          <div className="flex gap-3 pt-6 border-t border-border">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 py-3 px-4 border border-border rounded-lg hover:bg-accent transition-colors"
            >
              {language === 'fr' ? 'Annuler' : 'Cancel'}
            </button>
            <button
              type="submit"
              className="flex-1 py-3 px-4 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-lg hover:scale-105 transition-transform"
            >
              {isEditing
                ? language === 'fr' ? 'Enregistrer' : 'Save'
                : language === 'fr' ? 'Créer' : 'Create'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
