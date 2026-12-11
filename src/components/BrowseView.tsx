import React, { useMemo, useState } from 'react';
import { MapPin, RotateCcw, Search, SlidersHorizontal } from 'lucide-react';
import type { CartItem, CategoryId, Listing } from '../types';
import { CATEGORIES, PAKISTAN_CITIES } from '../data/marketplaceData';
import { CategoryIcon } from './CategoryIcon';
import { ProductCard } from './ProductCard';

interface BrowseViewProps {
  listings: Listing[];
  savedIds: string[];
  cartItems: CartItem[];
  searchQuery: string;
  onSearchChange: (q: string) => void;
  selectedCategory: CategoryId | 'all';
  onCategoryChange: (cat: CategoryId | 'all') => void;
  onToggleSave: (id: string) => void;
  onSelectListing: (listing: Listing) => void;
  onAddToCart: (listing: Listing) => void;
}

type SortOption = 'featured' | 'price-asc' | 'price-desc' | 'newest';

export function BrowseView({
  listings,
  savedIds,
  cartItems,
  searchQuery,
  onSearchChange,
  selectedCategory,
  onCategoryChange,
  onToggleSave,
  onSelectListing,
  onAddToCart,
}: BrowseViewProps) {
  const [selectedCity, setSelectedCity] = useState<string>('All Cities');
  const [minPrice, setMinPrice] = useState<string>('');
  const [maxPrice, setMaxPrice] = useState<string>('');
  const [sortBy, setSortBy] = useState<SortOption>('featured');
  const [showPriceBar, setShowPriceBar] = useState(false);

  const activeListings = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const min = minPrice ? Number(minPrice) : 0;
    const max = maxPrice ? Number(maxPrice) : Infinity;

    const filtered = listings.filter((item) => {
      if (item.status !== 'active') return false;
      if (selectedCategory !== 'all' && item.category !== selectedCategory) return false;
      if (selectedCity !== 'All Cities' && item.city !== selectedCity) return false;
      if (item.pricePkr < min || item.pricePkr > max) return false;
      if (q) {
        const haystack = `${item.title} ${item.description} ${item.city} ${item.neighborhood} ${item.category}`.toLowerCase();
        if (!haystack.includes(q)) return false;
      }
      return true;
    });

    return [...filtered].sort((a, b) => {
      if (sortBy === 'price-asc') return a.pricePkr - b.pricePkr;
      if (sortBy === 'price-desc') return b.pricePkr - a.pricePkr;
      if (sortBy === 'newest') return b.id.localeCompare(a.id);
      return Number(b.featured) - Number(a.featured);
    });
  }, [listings, searchQuery, selectedCategory, selectedCity, minPrice, maxPrice, sortBy]);

  const hasActiveFilters =
    searchQuery.trim() !== '' ||
    selectedCategory !== 'all' ||
    selectedCity !== 'All Cities' ||
    minPrice !== '' ||
    maxPrice !== '';

  const resetFilters = () => {
    onSearchChange('');
    onCategoryChange('all');
    setSelectedCity('All Cities');
    setMinPrice('');
    setMaxPrice('');
    setSortBy('featured');
  };

  const applyPricePreset = (min: string, max: string) => {
    setMinPrice(min);
    setMaxPrice(max);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 md:px-8 py-5 md:py-8 space-y-5">
      {/* Header & Controls */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl md:text-3xl font-bold text-[#2D090E]">
            Browse Marketplace
          </h1>
          <p className="text-xs md:text-sm text-[#6F4E52] mt-1">
            Explore verified ads across Pakistan ·{' '}
            <span className="font-semibold text-[#4A0E17] tabular-nums">
              {activeListings.length} {activeListings.length === 1 ? 'listing' : 'listings'}
            </span>
          </p>
        </div>

        {/* Search, City & Sort Row */}
        <div className="flex flex-wrap items-center gap-2.5">
          <div className="relative flex-1 sm:w-64 min-w-[200px]">
            <Search className="w-4 h-4 text-[#4A0E17] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="Search items, brands, cities..."
              aria-label="Search marketplace"
              className="w-full h-10 pl-10 pr-3 rounded-xl bg-[#EFE0CE]/70 border border-[#DEC9B0] text-sm text-[#2D090E] placeholder:text-[#7D5C60] focus:outline-none focus:ring-2 focus:ring-[#4A0E17]/25 focus:bg-[#FAF3EB]"
            />
          </div>

          <div className="relative">
            <MapPin className="w-4 h-4 text-[#4A0E17] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            <select
              aria-label="Filter by city"
              value={selectedCity}
              onChange={(e) => setSelectedCity(e.target.value)}
              className="h-10 pl-9 pr-8 rounded-xl bg-[#EFE0CE]/70 border border-[#DEC9B0] text-xs md:text-sm font-medium text-[#2D090E] focus:outline-none focus:ring-2 focus:ring-[#4A0E17]/25 cursor-pointer"
            >
              {PAKISTAN_CITIES.map((city) => (
                <option key={city} value={city}>
                  {city}
                </option>
              ))}
            </select>
          </div>

          <select
            aria-label="Sort listings"
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as SortOption)}
            className="h-10 px-3 rounded-xl bg-[#EFE0CE]/70 border border-[#DEC9B0] text-xs md:text-sm font-medium text-[#2D090E] focus:outline-none focus:ring-2 focus:ring-[#4A0E17]/25 cursor-pointer"
          >
            <option value="featured">Sort: Featured</option>
            <option value="price-asc">Price: Low to High</option>
            <option value="price-desc">Price: High to Low</option>
            <option value="newest">Newest First</option>
          </select>

          <button
            type="button"
            onClick={() => setShowPriceBar((prev) => !prev)}
            className={`h-10 px-3.5 rounded-xl border text-xs md:text-sm font-semibold inline-flex items-center gap-1.5 transition-colors cursor-pointer ${
              showPriceBar || minPrice || maxPrice
                ? 'bg-[#4A0E17] text-[#FAF3EB] border-[#4A0E17]'
                : 'bg-[#EFE0CE]/70 text-[#4A0E17] border-[#DEC9B0] hover:bg-[#EFE0CE]'
            }`}
          >
            <SlidersHorizontal className="w-4 h-4" />
            <span>Price</span>
          </button>
        </div>
      </div>

      {/* Expandable Price Filter Bar */}
      {showPriceBar && (
        <div className="p-4 rounded-2xl bg-[#EFE0CE]/70 border border-[#DEC9B0] flex flex-col md:flex-row md:items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs font-semibold text-[#4A0E17] mr-1">Price Range (PKR):</span>
            <input
              type="number"
              min={0}
              value={minPrice}
              onChange={(e) => setMinPrice(e.target.value)}
              placeholder="Min Rs."
              aria-label="Minimum price in PKR"
              className="w-28 h-9 px-3 rounded-lg bg-[#FAF3EB] border border-[#DEC9B0] text-xs tabular-nums focus:outline-none focus:ring-2 focus:ring-[#4A0E17]/25"
            />
            <span className="text-xs text-[#6F4E52]">to</span>
            <input
              type="number"
              min={0}
              value={maxPrice}
              onChange={(e) => setMaxPrice(e.target.value)}
              placeholder="Max Rs."
              aria-label="Maximum price in PKR"
              className="w-28 h-9 px-3 rounded-lg bg-[#FAF3EB] border border-[#DEC9B0] text-xs tabular-nums focus:outline-none focus:ring-2 focus:ring-[#4A0E17]/25"
            />
          </div>

          <div className="flex flex-wrap items-center gap-1.5">
            {[
              { label: 'Any', min: '', max: '' },
              { label: 'Under Rs. 30k', min: '', max: '30000' },
              { label: 'Rs. 30k – 150k', min: '30000', max: '150000' },
              { label: 'Rs. 150k+', min: '150000', max: '' },
            ].map((preset) => {
              const isSelected = minPrice === preset.min && maxPrice === preset.max;
              return (
                <button
                  key={preset.label}
                  type="button"
                  onClick={() => applyPricePreset(preset.min, preset.max)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                    isSelected
                      ? 'bg-[#4A0E17] text-[#FAF3EB]'
                      : 'bg-[#FAF3EB] text-[#2D090E] hover:bg-[#E7D4BF]'
                  }`}
                >
                  {preset.label}
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* Category Filter Bar */}
      <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
        <button
          type="button"
          onClick={() => onCategoryChange('all')}
          className={`px-3.5 py-2 rounded-xl text-xs font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
            selectedCategory === 'all'
              ? 'bg-[#4A0E17] text-[#FAF3EB]'
              : 'bg-[#EFE0CE]/80 text-[#2D090E] hover:bg-[#E6D1BA]'
          }`}
        >
          All Categories
        </button>

        {CATEGORIES.map((cat) => {
          const isActive = selectedCategory === cat.id;
          return (
            <button
              key={cat.id}
              type="button"
              onClick={() => onCategoryChange(cat.id)}
              className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                isActive
                  ? 'bg-[#4A0E17] text-[#FAF3EB]'
                  : 'bg-[#EFE0CE]/80 text-[#2D090E] hover:bg-[#E6D1BA]'
              }`}
            >
              <CategoryIcon name={cat.iconName} className="w-3.5 h-3.5" />
              <span>{cat.label}</span>
            </button>
          );
        })}

        {hasActiveFilters && (
          <button
            type="button"
            onClick={resetFilters}
            className="inline-flex items-center gap-1 px-3 py-2 rounded-xl text-xs font-semibold text-[#4A0E17] hover:bg-[#EFE0CE] whitespace-nowrap shrink-0 cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Reset</span>
          </button>
        )}
      </div>

      {/* Results Grid */}
      {activeListings.length === 0 ? (
        <div className="rounded-2xl bg-[#EFE0CE]/50 border border-[#E2CEB7] p-10 text-center max-w-lg mx-auto my-8">
          <p className="font-display text-xl font-bold text-[#4A0E17]">No matching listings found</p>
          <p className="text-sm text-[#6F4E52] mt-1.5">
            Try widening your price range, switching cities, or clearing your search query.
          </p>
          <button
            type="button"
            onClick={resetFilters}
            className="mt-4 px-5 py-2.5 rounded-xl bg-[#D4A359] hover:bg-[#C49144] text-[#2D090E] text-sm font-semibold transition-colors cursor-pointer"
          >
            Reset All Filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-5">
          {activeListings.map((listing) => {
            const qty = cartItems.find((c) => c.listing.id === listing.id)?.quantity ?? 0;
            return (
              <ProductCard
                key={listing.id}
                listing={listing}
                isSaved={savedIds.includes(listing.id)}
                cartQuantity={qty}
                onToggleSave={onToggleSave}
                onSelectListing={onSelectListing}
                onAddToCart={onAddToCart}
              />
            );
          })}
        </div>
      )}
    </div>
  );
}
