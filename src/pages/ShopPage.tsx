import { useEffect, useMemo, useState } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { ArrowRight, Search, SlidersHorizontal, X } from 'lucide-react';
import { CATEGORIES, PRODUCTS, getAllColorNames } from '../data/products';
import { ClothingSize, Product } from '../types';
import { ALL_SIZES, formatINR } from '../utils/format';
import ProductCard from '../components/ProductCard';
import QuickViewModal from '../components/QuickViewModal';

type SortOption = 'newest' | 'price-asc' | 'price-desc' | 'rating';

const COLOR_SWATCHES = getAllColorNames();
const MAX_CATALOG_PRICE = 20000;

export default function ShopPage() {
  const [searchParams, setSearchParams] = useSearchParams();

  const urlCategory = searchParams.get('category') || 'all';
  const urlSubcategory = searchParams.get('subcategory') || '';
  const urlTag = searchParams.get('tag') || '';
  const urlQuery = searchParams.get('q') || '';

  const [searchText, setSearchText] = useState(urlQuery);
  const [selectedCategory, setSelectedCategory] = useState(urlCategory);
  const [selectedSubcategory, setSelectedSubcategory] = useState(urlSubcategory);
  const [selectedTag, setSelectedTag] = useState(urlTag);
  const [selectedSizes, setSelectedSizes] = useState<ClothingSize[]>([]);
  const [selectedColors, setSelectedColors] = useState<string[]>([]);
  const [maxPrice, setMaxPrice] = useState<number>(MAX_CATALOG_PRICE);
  const [sortBy, setSortBy] = useState<SortOption>('newest');
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);
  const [isFiltering, setIsFiltering] = useState(false);

  // Sync URL params when navigating from Navbar links
  useEffect(() => {
    setSelectedCategory(urlCategory);
    setSelectedSubcategory(urlSubcategory);
    setSelectedTag(urlTag);
    setSearchText(urlQuery);
    setIsFiltering(true);
    const timer = window.setTimeout(() => setIsFiltering(false), 180);
    return () => window.clearTimeout(timer);
  }, [urlCategory, urlSubcategory, urlTag, urlQuery]);

  const activeCategoryMeta = useMemo(
    () => CATEGORIES.find((c) => c.slug === selectedCategory),
    [selectedCategory]
  );

  const toggleSize = (size: ClothingSize) => {
    setSelectedSizes((prev) =>
      prev.includes(size) ? prev.filter((s) => s !== size) : [...prev, size]
    );
  };

  const toggleColor = (colorName: string) => {
    setSelectedColors((prev) =>
      prev.includes(colorName)
        ? prev.filter((c) => c !== colorName)
        : [...prev, colorName]
    );
  };

  // Lock body scroll when mobile filter drawer is open
  useEffect(() => {
    if (!mobileFiltersOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileFiltersOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKey);
    };
  }, [mobileFiltersOpen]);

  const handleCategoryChange = (cat: string) => {
    setSelectedCategory(cat);
    setSelectedSubcategory('');
    setSelectedTag('');
    const next = new URLSearchParams();
    if (cat !== 'all') next.set('category', cat);
    if (searchText.trim()) next.set('q', searchText.trim());
    setSearchParams(next, { replace: true });
  };

  const handleSubcategoryChange = (sub: string) => {
    setSelectedSubcategory(sub);
    const next = new URLSearchParams(searchParams);
    if (sub) {
      next.set('subcategory', sub);
    } else {
      next.delete('subcategory');
    }
    if (searchText.trim()) {
      next.set('q', searchText.trim());
    } else {
      next.delete('q');
    }
    setSearchParams(next, { replace: true });
  };

  const handleClearTag = () => {
    setSelectedTag('');
    const next = new URLSearchParams(searchParams);
    next.delete('tag');
    if (searchText.trim()) {
      next.set('q', searchText.trim());
    } else {
      next.delete('q');
    }
    setSearchParams(next, { replace: true });
  };

  const resetAllFilters = () => {
    setSearchText('');
    setSelectedCategory('all');
    setSelectedSubcategory('');
    setSelectedTag('');
    setSelectedSizes([]);
    setSelectedColors([]);
    setMaxPrice(MAX_CATALOG_PRICE);
    setSortBy('newest');
    setSearchParams({}, { replace: true });
  };

  const filteredProducts = useMemo(() => {
    const q = searchText.trim().toLowerCase();

    const matches = PRODUCTS.filter((p) => {
      if (selectedCategory !== 'all' && p.category !== selectedCategory) return false;
      if (selectedSubcategory && p.subcategory !== selectedSubcategory) return false;
      if (selectedTag === 'new' && !p.isNew) return false;
      if (selectedTag === 'trending' && !p.isTrending) return false;
      if (selectedTag === 'bestseller' && !p.isBestSeller) return false;
      if (p.price > maxPrice) return false;
      if (selectedSizes.length > 0 && !selectedSizes.some((s) => p.sizes.includes(s))) {
        return false;
      }
      if (
        selectedColors.length > 0 &&
        !selectedColors.some((c) =>
          p.colors.some((pc) => pc.name.toLowerCase().includes(c.toLowerCase()))
        )
      ) {
        return false;
      }
      if (q) {
        const hay = `${p.name} ${p.categoryLabel} ${p.subcategory} ${p.description} ${p.fabric} ${p.colors
          .map((c) => c.name)
          .join(' ')}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    const sorted = [...matches];
    if (sortBy === 'price-asc') {
      sorted.sort((a, b) => a.price - b.price);
    } else if (sortBy === 'price-desc') {
      sorted.sort((a, b) => b.price - a.price);
    } else if (sortBy === 'rating') {
      sorted.sort((a, b) => b.rating - a.rating || b.reviewCount - a.reviewCount);
    } else {
      sorted.sort((a, b) => b.dateAdded.localeCompare(a.dateAdded));
    }
    return sorted;
  }, [
    searchText,
    selectedCategory,
    selectedSubcategory,
    selectedTag,
    selectedSizes,
    selectedColors,
    maxPrice,
    sortBy,
  ]);

  const activeFilterCount =
    (selectedCategory !== 'all' ? 1 : 0) +
    (selectedSubcategory ? 1 : 0) +
    (selectedTag ? 1 : 0) +
    selectedSizes.length +
    selectedColors.length +
    (maxPrice < MAX_CATALOG_PRICE ? 1 : 0) +
    (searchText.trim() ? 1 : 0);

  const pageHeading = selectedTag === 'new'
    ? 'New Arrivals'
    : selectedTag === 'trending'
    ? 'Trending Now'
    : selectedTag === 'bestseller'
    ? 'Best Sellers'
    : activeCategoryMeta
    ? activeCategoryMeta.name
    : 'All Collections';

  const pageSubtitle = activeCategoryMeta
    ? activeCategoryMeta.shortDescription
    : 'Explore timeless women’s dresses, mulberry silk tops, handwoven sarees, tailored western wear, and evening ensembles.';

  const FilterPanel = (
    <div className="space-y-8">
      {/* Categories */}
      <div>
        <h3 className="font-sans text-xs tracking-[0.12em] uppercase text-[#171717] font-medium mb-3">
          Category
        </h3>
        <div className="space-y-1.5 text-sm">
          <button
            type="button"
            onClick={() => handleCategoryChange('all')}
            className={`w-full text-left py-1 flex items-center justify-between transition-colors ${
              selectedCategory === 'all' && !selectedTag
                ? 'text-[#171717] font-medium'
                : 'text-[#665F57] hover:text-[#171717]'
            }`}
          >
            <span>All Collections</span>
            <span className="text-xs tabular-nums text-[#8E867C]">{PRODUCTS.length}</span>
          </button>
          {CATEGORIES.map((cat) => {
            const count = PRODUCTS.filter((p) => p.category === cat.slug).length;
            const active = selectedCategory === cat.slug;
            return (
              <div key={cat.slug}>
                <button
                  type="button"
                  onClick={() => handleCategoryChange(cat.slug)}
                  className={`w-full text-left py-1 flex items-center justify-between transition-colors ${
                    active ? 'text-[#171717] font-medium' : 'text-[#665F57] hover:text-[#171717]'
                  }`}
                >
                  <span>{cat.name}</span>
                  <span className="text-xs tabular-nums text-[#8E867C]">{count}</span>
                </button>
                {active && (
                  <div className="pl-3 mt-1.5 mb-2 space-y-1 border-l border-[#E4DDD2]">
                    <button
                      type="button"
                      onClick={() => handleSubcategoryChange('')}
                      className={`block text-xs py-0.5 transition-colors ${
                        !selectedSubcategory
                          ? 'text-[#8F6F3E] font-medium'
                          : 'text-[#665F57] hover:text-[#171717]'
                      }`}
                    >
                      All {cat.name}
                    </button>
                    {cat.subcategories.map((sub) => (
                      <button
                        key={sub}
                        type="button"
                        onClick={() => handleSubcategoryChange(sub)}
                        className={`block text-xs py-0.5 transition-colors ${
                          selectedSubcategory === sub
                            ? 'text-[#8F6F3E] font-medium'
                            : 'text-[#665F57] hover:text-[#171717]'
                        }`}
                      >
                        {sub}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Price Range */}
      <div className="pt-6 border-t border-[#E4DDD2]">
        <div className="flex items-center justify-between mb-3">
          <h3 className="font-sans text-xs tracking-[0.12em] uppercase text-[#171717] font-medium">
            Price Range
          </h3>
          <span className="text-xs text-[#665F57] tabular-nums">
            Up to {formatINR(maxPrice)}
          </span>
        </div>
        <input
          type="range"
          min={1500}
          max={MAX_CATALOG_PRICE}
          step={500}
          value={maxPrice}
          onChange={(e) => setMaxPrice(Number(e.target.value))}
          aria-label="Maximum price"
          className="w-full accent-[#171717] cursor-pointer"
        />
        <div className="mt-2 flex justify-between text-[11px] text-[#8E867C] tabular-nums">
          <span>₹1,500</span>
          <span>₹20,000</span>
        </div>
      </div>

      {/* Size Filter */}
      <div className="pt-6 border-t border-[#E4DDD2]">
        <h3 className="font-sans text-xs tracking-[0.12em] uppercase text-[#171717] font-medium mb-3">
          Size
        </h3>
        <div className="grid grid-cols-3 gap-2">
          {ALL_SIZES.map((sz) => {
            const active = selectedSizes.includes(sz);
            return (
              <button
                key={sz}
                type="button"
                onClick={() => toggleSize(sz)}
                className={`h-9 text-xs font-medium border transition-colors ${
                  active
                    ? 'bg-[#171717] text-[#F8F5F0] border-[#171717]'
                    : 'bg-white border-[#E4DDD2] text-[#171717] hover:border-[#171717]'
                }`}
              >
                {sz}
              </button>
            );
          })}
        </div>
      </div>

      {/* Color Filter */}
      <div className="pt-6 border-t border-[#E4DDD2]">
        <h3 className="font-sans text-xs tracking-[0.12em] uppercase text-[#171717] font-medium mb-3">
          Colour
        </h3>
        <div className="space-y-2">
          {COLOR_SWATCHES.map((swatch) => {
            const active = selectedColors.includes(swatch.name);
            return (
              <button
                key={swatch.name}
                type="button"
                onClick={() => toggleColor(swatch.name)}
                className={`w-full flex items-center gap-2.5 text-sm py-0.5 transition-colors ${
                  active ? 'text-[#171717] font-medium' : 'text-[#665F57] hover:text-[#171717]'
                }`}
              >
                <span
                  className={`w-4 h-4 rounded-full border shrink-0 ${
                    active ? 'border-[#171717] ring-1 ring-[#171717] ring-offset-1' : 'border-[#D8C8B5]'
                  }`}
                  style={{ backgroundColor: swatch.hex }}
                />
                <span>{swatch.name}</span>
              </button>
            );
          })}
        </div>
      </div>

      {activeFilterCount > 0 && (
        <div className="pt-6 border-t border-[#E4DDD2]">
          <button
            type="button"
            onClick={resetAllFilters}
            className="w-full h-10 border border-[#171717] text-[#171717] hover:bg-[#171717] hover:text-[#F8F5F0] text-xs tracking-[0.1em] uppercase transition-colors"
          >
            Clear All Filters
          </button>
        </div>
      )}
    </div>
  );

  return (
    <div className="bg-[#F8F5F0] min-h-[75vh]">
      {/* Header Banner */}
      <section className="bg-[#F2EDE6] border-b border-[#E4DDD2]">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 py-12 lg:py-16">
          <p className="text-[11px] tracking-[0.18em] uppercase text-[#8F6F3E] mb-2">
            ÉLORA Collection
          </p>
          <h1 className="font-serif-display text-4xl sm:text-5xl text-[#171717] leading-tight">
            {pageHeading}
          </h1>
          <p className="mt-3 text-sm sm:text-[15px] text-[#554E46] max-w-xl leading-relaxed">
            {pageSubtitle}
          </p>

          {/* Subcategory quick tabs when browsing a specific category */}
          {activeCategoryMeta && (
            <div className="mt-6 flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
              <button
                type="button"
                onClick={() => handleSubcategoryChange('')}
                className={`px-4 py-2 text-xs whitespace-nowrap shrink-0 border transition-colors ${
                  !selectedSubcategory
                    ? 'bg-[#171717] text-[#F8F5F0] border-[#171717]'
                    : 'bg-white border-[#E4DDD2] text-[#554E46] hover:border-[#171717]'
                }`}
              >
                All {activeCategoryMeta.name}
              </button>
              {activeCategoryMeta.subcategories.map((sub) => (
                <button
                  key={sub}
                  type="button"
                  onClick={() => handleSubcategoryChange(sub)}
                  className={`px-4 py-2 text-xs whitespace-nowrap shrink-0 border transition-colors ${
                    selectedSubcategory === sub
                      ? 'bg-[#171717] text-[#F8F5F0] border-[#171717]'
                      : 'bg-white border-[#E4DDD2] text-[#554E46] hover:border-[#171717]'
                  }`}
                >
                  {sub}
                </button>
              ))}
              {selectedCategory === 'ethnic-wear' && (
                <Link
                  to="/collections/sarees"
                  className="px-4 py-2 text-xs whitespace-nowrap shrink-0 border border-[#B08D57] bg-[#1E242C] text-[#DFC496] hover:bg-[#222933] inline-flex items-center gap-1.5 transition-colors"
                >
                  Curated Sarees Edit
                  <ArrowRight className="w-3 h-3" />
                </Link>
              )}
              {selectedCategory === 'tops' && (
                <Link
                  to="/collections/tops"
                  className="px-4 py-2 text-xs whitespace-nowrap shrink-0 border border-[#B08D57] bg-[#1E242C] text-[#DFC496] hover:bg-[#222933] inline-flex items-center gap-1.5 transition-colors"
                >
                  Curated Tops Edit
                  <ArrowRight className="w-3 h-3" />
                </Link>
              )}
            </div>
          )}
        </div>
      </section>

      {/* Main Content */}
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 py-10 lg:py-12">
        {/* Search & Sort Toolbar */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 mb-8 border-b border-[#E4DDD2]">
          <div className="flex items-center gap-3 flex-1 max-w-md">
            <div className="relative flex-1">
              <Search className="w-4 h-4 text-[#8E867C] absolute left-3.5 top-1/2 -translate-y-1/2" strokeWidth={1.5} />
              <input
                type="search"
                value={searchText}
                onChange={(e) => setSearchText(e.target.value)}
                placeholder="Search by name, fabric, or colour..."
                aria-label="Filter products by keyword"
                className="w-full h-10 pl-10 pr-4 bg-white border border-[#E4DDD2] text-sm text-[#171717] placeholder:text-[#8E867C] focus:outline-none focus:border-[#171717]"
              />
            </div>

            <button
              type="button"
              onClick={() => setMobileFiltersOpen(true)}
              className="lg:hidden h-10 px-4 bg-white border border-[#E4DDD2] text-xs font-medium text-[#171717] inline-flex items-center gap-2 shrink-0"
            >
              <SlidersHorizontal className="w-3.5 h-3.5" />
              Filters {activeFilterCount > 0 ? `(${activeFilterCount})` : ''}
            </button>
          </div>

          <div className="flex items-center justify-between md:justify-end gap-5">
            <p className="text-xs text-[#665F57] tabular-nums whitespace-nowrap">
              {filteredProducts.length}{' '}
              {filteredProducts.length === 1 ? 'piece' : 'pieces'}
            </p>
            <div className="flex items-center gap-2">
              <label htmlFor="sort-select" className="text-xs text-[#665F57] whitespace-nowrap">
                Sort:
              </label>
              <select
                id="sort-select"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as SortOption)}
                className="h-10 px-3 bg-white border border-[#E4DDD2] text-xs text-[#171717] focus:outline-none focus:border-[#171717]"
              >
                <option value="newest">Newest Arrivals</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
                <option value="rating">Highest Rated</option>
              </select>
            </div>
          </div>
        </div>

        {/* Active filter text summary */}
        {activeFilterCount > 0 && (
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2 mb-7 text-xs text-[#554E46]">
            <span>Active filters:</span>
            {selectedTag && (
              <button
                type="button"
                onClick={handleClearTag}
                className="inline-flex items-center gap-1 text-[#171717] underline underline-offset-4 decoration-[#B08D57]"
              >
                {selectedTag} <X className="w-3 h-3" />
              </button>
            )}
            {selectedSubcategory && (
              <button
                type="button"
                onClick={() => handleSubcategoryChange('')}
                className="inline-flex items-center gap-1 text-[#171717] underline underline-offset-4 decoration-[#B08D57]"
              >
                {selectedSubcategory} <X className="w-3 h-3" />
              </button>
            )}
            {selectedSizes.map((s) => (
              <button
                key={s}
                type="button"
                onClick={() => toggleSize(s)}
                className="inline-flex items-center gap-1 text-[#171717] underline underline-offset-4 decoration-[#B08D57]"
              >
                Size {s} <X className="w-3 h-3" />
              </button>
            ))}
            {selectedColors.map((c) => (
              <button
                key={c}
                type="button"
                onClick={() => toggleColor(c)}
                className="inline-flex items-center gap-1 text-[#171717] underline underline-offset-4 decoration-[#B08D57]"
              >
                {c} <X className="w-3 h-3" />
              </button>
            ))}
            {maxPrice < MAX_CATALOG_PRICE && (
              <button
                type="button"
                onClick={() => setMaxPrice(MAX_CATALOG_PRICE)}
                className="inline-flex items-center gap-1 text-[#171717] underline underline-offset-4 decoration-[#B08D57] tabular-nums"
              >
                Under {formatINR(maxPrice)} <X className="w-3 h-3" />
              </button>
            )}
            <button
              type="button"
              onClick={resetAllFilters}
              className="text-[#8F6F3E] hover:text-[#171717] ml-1"
            >
              Reset all
            </button>
          </div>
        )}

        {/* Layout: Sidebar + Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          <aside className="hidden lg:block lg:col-span-3 xl:col-span-2 pr-2">
            <div className="sticky top-24">{FilterPanel}</div>
          </aside>

          <div className="lg:col-span-9 xl:col-span-10">
            {isFiltering ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-10">
                {[...Array(6)].map((_, idx) => (
                  <div key={idx} className="animate-pulse">
                    <div className="aspect-[3/4] bg-[#EAE3D8]" />
                    <div className="h-3 bg-[#EAE3D8] w-1/3 mt-3" />
                    <div className="h-4 bg-[#EAE3D8] w-4/5 mt-2" />
                    <div className="h-4 bg-[#EAE3D8] w-1/4 mt-2" />
                  </div>
                ))}
              </div>
            ) : filteredProducts.length === 0 ? (
              <div className="py-20 text-center border border-[#E4DDD2] bg-white px-6">
                <p className="font-serif-display text-3xl text-[#171717]">
                  No Matching Pieces Found
                </p>
                <p className="mt-2 text-sm text-[#665F57] max-w-md mx-auto">
                  Try clearing a filter, raising your price range, or exploring another category in
                  our women’s collection.
                </p>
                <button
                  type="button"
                  onClick={resetAllFilters}
                  className="mt-6 h-11 px-7 bg-[#171717] text-[#F8F5F0] text-xs tracking-[0.12em] uppercase hover:bg-[#2A2826] transition-colors"
                >
                  View All {PRODUCTS.length} Pieces
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-12">
                {filteredProducts.map((product) => (
                  <ProductCard
                    key={product.id}
                    product={product}
                    onQuickView={setQuickViewProduct}
                  />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Mobile Filters Drawer */}
      {mobileFiltersOpen && (
        <div
          className="fixed inset-0 z-50 lg:hidden bg-[#171717]/45 flex justify-end animate-fade-in"
          onClick={() => setMobileFiltersOpen(false)}
        >
          <aside
            className="w-[86%] max-w-sm h-full bg-[#F8F5F0] flex flex-col animate-slide-in-right"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="px-5 h-16 border-b border-[#E4DDD2] flex items-center justify-between">
              <h2 className="font-serif-display text-2xl text-[#171717]">Refine Collection</h2>
              <button
                type="button"
                onClick={() => setMobileFiltersOpen(false)}
                aria-label="Close filters"
                className="p-2 text-[#171717]"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="flex-1 overflow-y-auto px-5 py-6">{FilterPanel}</div>
            <div className="p-4 border-t border-[#E4DDD2] bg-white">
              <button
                type="button"
                onClick={() => setMobileFiltersOpen(false)}
                className="w-full h-11 bg-[#171717] text-[#F8F5F0] text-xs tracking-[0.12em] uppercase"
              >
                Show {filteredProducts.length} Results
              </button>
            </div>
          </aside>
        </div>
      )}

      <QuickViewModal
        product={quickViewProduct}
        onClose={() => setQuickViewProduct(null)}
      />
    </div>
  );
}
