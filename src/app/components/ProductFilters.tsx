import { Search, Filter, X } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

interface ProductFiltersProps {
  selectedCategory: string;
  setSelectedCategory: (category: string) => void;
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  sortBy: string;
  setSortBy: (sort: string) => void;
}

export function ProductFilters({
  selectedCategory,
  setSelectedCategory,
  searchQuery,
  setSearchQuery,
  sortBy,
  setSortBy
}: ProductFiltersProps) {
  const { t } = useLanguage();

  const categories = [
    { id: 'all', label: t('allCategories') },
    { id: 'men', label: t('men') },
    { id: 'women', label: t('women') },
    { id: 'shoes', label: t('shoes') },
    { id: 'accessories', label: t('accessories') }
  ];

  const sortOptions = [
    { id: 'newest', label: t('sortNewest') },
    { id: 'price-low', label: t('sortPriceLow') },
    { id: 'price-high', label: t('sortPriceHigh') },
    { id: 'popular', label: t('sortPopular') }
  ];

  return (
    <div className="space-y-6">
      {/* Search Bar */}
      <div className="relative">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
        <input
          type="text"
          placeholder={t('searchPlaceholder')}
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="w-full pl-12 pr-10 py-3 bg-secondary border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 transition-all"
        />
        {searchQuery && (
          <button
            onClick={() => setSearchQuery('')}
            className="absolute right-4 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
          >
            <X className="w-5 h-5" />
          </button>
        )}
      </div>

      {/* Filters Row */}
      <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
        {/* Categories */}
        <div className="flex items-center gap-2 overflow-x-auto w-full sm:w-auto pb-2 sm:pb-0">
          <Filter className="w-5 h-5 text-muted-foreground flex-shrink-0" />
          <div className="flex gap-2">
            {categories.map((category) => (
              <button
                key={category.id}
                onClick={() => setSelectedCategory(category.id)}
                className={`px-4 py-2 rounded-full whitespace-nowrap transition-all ${
                  selectedCategory === category.id
                    ? 'bg-gradient-to-r from-purple-500 to-pink-500 text-white'
                    : 'bg-secondary hover:bg-accent'
                }`}
              >
                {category.label}
              </button>
            ))}
          </div>
        </div>

        {/* Sort */}
        <div className="flex items-center gap-2 w-full sm:w-auto">
          <label className="text-sm text-muted-foreground whitespace-nowrap">{t('sortBy')}:</label>
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="px-4 py-2 bg-secondary border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 cursor-pointer flex-1 sm:flex-initial"
          >
            {sortOptions.map((option) => (
              <option key={option.id} value={option.id}>
                {option.label}
              </option>
            ))}
          </select>
        </div>
      </div>
    </div>
  );
}
