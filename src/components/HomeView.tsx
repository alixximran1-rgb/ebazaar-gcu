import React, { useState } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  ChevronRight,
  Headphones,
  Search,
  Send,
  ShieldCheck,
} from 'lucide-react';
import type { CartItem, CategoryId, Listing } from '../types';
import { CATEGORIES } from '../data/marketplaceData';
import { HERO_ARCHES_IMAGE } from './Artwork';
import { CategoryIcon } from './CategoryIcon';
import { ProductCard } from './ProductCard';

interface HomeViewProps {
  listings: Listing[];
  savedIds: string[];
  cartItems: CartItem[];
  searchQuery: string;
  onSearchChange: (q: string) => void;
  onSearchSubmit: (q: string) => void;
  onSelectCategory: (cat: CategoryId | 'all') => void;
  onExploreAll: () => void;
  onPostAd: () => void;
  onToggleSave: (id: string) => void;
  onSelectListing: (listing: Listing) => void;
  onAddToCart: (listing: Listing) => void;
  onOpenTrustModal: () => void;
}

const HERO_SLIDES = [
  {
    badge: "Pakistan's Trusted Marketplace",
    brandTitle: 'E-bazar',
    headline: 'Buy & Sell Anything, Easily!',
    subcopy: 'Discover great deals, sell your items, and shop smarter with E-bazar.',
    cta: 'Explore Now',
    action: 'explore' as const,
    imagePosition: 'object-center',
  },
  {
    badge: 'Verified Local Sellers',
    brandTitle: 'E-bazar',
    headline: 'Lahore, Karachi & Islamabad',
    subcopy: 'Inspect electronics, watches, vehicles, and artisan furniture near you.',
    cta: 'Browse Verified Ads',
    action: 'explore' as const,
    imagePosition: 'object-[65%_40%]',
  },
  {
    badge: 'Zero Listing Fees',
    brandTitle: 'E-bazar',
    headline: 'Sell in Under 60 Seconds',
    subcopy: 'Reach thousands of local buyers today with direct in-app chat.',
    cta: 'Post Your Ad',
    action: 'sell' as const,
    imagePosition: 'object-[35%_55%]',
  },
];

export function HomeView({
  listings,
  savedIds,
  cartItems,
  searchQuery,
  onSearchChange,
  onSearchSubmit,
  onSelectCategory,
  onExploreAll,
  onPostAd,
  onToggleSave,
  onSelectListing,
  onAddToCart,
  onOpenTrustModal,
}: HomeViewProps) {
  const [slideIdx, setSlideIdx] = useState(0);
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const featuredListings = listings
    .filter((item) => item.status === 'active' && item.featured)
    .slice(0, 4);

  const activeSlide = HERO_SLIDES[slideIdx];

  const handleNewsletter = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !email.includes('@')) return;
    setSubscribed(true);
    setEmail('');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 md:px-8 pt-3 md:pt-6 pb-10 space-y-6 md:space-y-9">
      {/* Mobile Search Bar (Desktop search lives inside the single sleek top header) */}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          onSearchSubmit(searchQuery);
        }}
        className="relative md:hidden"
      >
        <Search
          className="w-4 h-4 text-[#4A0E17] absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none"
          strokeWidth={2}
        />
        <input
          type="search"
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
          placeholder="Search for anything..."
          aria-label="Search for anything"
          className="w-full h-11 pl-10 pr-24 rounded-full bg-[#EFE0CE]/65 border border-[#4A0E17]/12 text-sm text-[#2D090E] placeholder:text-[#7D5C60] focus:outline-none focus:ring-2 focus:ring-[#4A0E17]/25 focus:bg-white transition-colors"
        />
        <button
          type="submit"
          className="absolute right-1.5 top-1/2 -translate-y-1/2 h-8 px-3.5 rounded-full bg-[#4A0E17] text-[#FAF3EB] text-xs font-semibold cursor-pointer"
        >
          Search
        </button>
      </form>

      {/* Hero Banner with GCU Photo + Warm Editorial Maroon & Gold Blend */}
      <section className="relative rounded-3xl overflow-hidden min-h-[340px] md:min-h-[420px] flex items-center border border-[#D4A359]/30 shadow-[0_14px_34px_rgba(74,14,23,0.16)]">
        <img
          src={HERO_ARCHES_IMAGE}
          alt="Historic Lahore red-brick arches and clock tower at golden hour"
          className="absolute inset-0 z-0 w-full h-full object-cover object-[75%_18%] contrast-110 saturate-110"
        />
        <div
          className="absolute inset-0 z-10 pointer-events-none"
          style={{
            background:
              'linear-gradient(90deg, rgba(42, 7, 12, 0.94) 0%, rgba(74, 14, 23, 0.78) 42%, rgba(74, 14, 23, 0.15) 75%, rgba(0, 0, 0, 0) 100%)',
          }}
        />

        <div className="relative z-20 p-6 md:p-12 max-w-xl">
          {/* Warm Translucent Gold-Tinted Glass Pill */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#D4A359]/20 border border-[#D4A359]/40 backdrop-blur-xs text-[#F3D19E] text-xs font-medium mb-3">
            <ShieldCheck className="w-3.5 h-3.5 text-[#F3D19E] shrink-0" />
            <span>{activeSlide.badge}</span>
          </div>

          <h1 className="font-display text-4xl md:text-6xl font-bold text-[#D4A359] tracking-tight leading-none">
            {activeSlide.brandTitle}
          </h1>

          <p className="font-display text-xl md:text-3xl font-bold text-white mt-2 leading-tight text-balance">
            {activeSlide.headline}
          </p>

          <p className="text-xs md:text-base text-[#EFE0CE] mt-2.5 max-w-md leading-relaxed">
            {activeSlide.subcopy}
          </p>

          <button
            type="button"
            onClick={() => (activeSlide.action === 'sell' ? onPostAd() : onExploreAll())}
            className="mt-5 inline-flex items-center gap-2 px-5 md:px-6 py-2.5 md:py-3 rounded-full bg-[#D4A359] hover:bg-[#C49144] text-[#2D090E] text-sm font-bold shadow-md transition-all duration-200 hover:-translate-y-0.5 cursor-pointer"
          >
            <span>{activeSlide.cta}</span>
            <ArrowRight className="w-4 h-4" strokeWidth={2.2} />
          </button>
        </div>

        {/* Interactive Slide Indicators */}
        <div className="absolute bottom-4 right-5 z-20 flex items-center gap-2">
          {HERO_SLIDES.map((slide, idx) => (
            <button
              key={slide.headline}
              type="button"
              aria-label={`Show slide ${idx + 1}`}
              onClick={() => setSlideIdx(idx)}
              className={`h-2.5 rounded-full transition-all cursor-pointer ${
                slideIdx === idx
                  ? 'w-5 bg-[#D4A359]'
                  : 'w-2.5 bg-white/80 hover:bg-white'
              }`}
            />
          ))}
        </div>
      </section>

      {/* Shop by Category (5x2 on Mobile, 1x10 Single Row on Desktop) */}
      <section aria-labelledby="shop-by-category-heading">
        <div className="flex items-center justify-between mb-3.5 md:mb-4">
          <div className="flex items-center gap-2.5">
            <span className="w-1 h-5 rounded-full bg-[#4A0E17]" aria-hidden="true" />
            <h2
              id="shop-by-category-heading"
              className="font-display text-lg md:text-2xl font-bold text-[#2D090E]"
            >
              Shop by Category
            </h2>
          </div>
          <button
            type="button"
            onClick={() => onSelectCategory('all')}
            className="inline-flex items-center gap-1 text-xs md:text-sm font-semibold text-[#4A0E17] hover:text-[#5C141E] transition-colors cursor-pointer"
          >
            <span>View All</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="grid grid-cols-5 md:grid-cols-10 gap-2 md:gap-3">
          {CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => onSelectCategory(cat.id)}
              className="group flex flex-col items-center justify-center text-center p-2 md:p-2.5 rounded-xl bg-[#EFE0CE]/80 hover:bg-[#F6ECE1] border border-[#4A0E17]/12 shadow-[0_2px_8px_rgba(74,14,23,0.05)] hover:-translate-y-1 hover:shadow-lg hover:shadow-[#4A0E17]/10 transition-all duration-200 min-h-[78px] md:min-h-[94px] cursor-pointer"
            >
              <span className="text-[#4A0E17] group-hover:scale-110 transition-transform duration-200">
                <CategoryIcon name={cat.iconName} className="w-5 h-5 md:w-6 md:h-6" />
              </span>
              <span className="mt-1.5 text-[10px] md:text-[11px] font-medium text-[#2D090E] leading-tight line-clamp-2">
                {cat.label}
              </span>
            </button>
          ))}
        </div>
      </section>

      {/* Featured Listings (2 cols on Mobile, 4 cols on Desktop) */}
      <section aria-labelledby="featured-listings-heading">
        <div className="flex items-center justify-between mb-3.5 md:mb-4">
          <div className="flex items-center gap-2.5">
            <span className="w-1 h-5 rounded-full bg-[#4A0E17]" aria-hidden="true" />
            <h2
              id="featured-listings-heading"
              className="font-display text-lg md:text-2xl font-bold text-[#2D090E]"
            >
              Featured Listings
            </h2>
          </div>
          <button
            type="button"
            onClick={onExploreAll}
            className="inline-flex items-center gap-1 text-xs md:text-sm font-semibold text-[#4A0E17] hover:text-[#5C141E] transition-colors cursor-pointer"
          >
            <span>View All</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-5">
          {featuredListings.map((listing) => {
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
      </section>

      {/* Deep Maroon Trust Banner */}
      <section aria-label="Marketplace Guarantees">
        <button
          type="button"
          onClick={onOpenTrustModal}
          className="w-full text-left rounded-2xl bg-gradient-to-r from-[#4A0E17] via-[#5C141E] to-[#4A0E17] text-[#FAF3EB] px-4 md:px-8 py-4 md:py-5 flex items-center justify-between gap-4 border border-[#4A0E17]/20 shadow-[0_8px_22px_rgba(74,14,23,0.16)] hover:-translate-y-0.5 hover:shadow-lg transition-all duration-200 cursor-pointer"
        >
          <div className="grid grid-cols-2 flex-1 gap-3 md:gap-8 items-center">
            <div className="flex items-center gap-3 pr-2 border-r border-[#D4A359]/30">
              <div className="w-9 h-9 md:w-11 md:h-11 rounded-xl bg-[#D4A359]/18 border border-[#D4A359]/30 flex items-center justify-center shrink-0">
                <ShieldCheck className="w-5 h-5 md:w-6 md:h-6 text-[#D4A359]" />
              </div>
              <div>
                <p className="text-xs md:text-base font-bold leading-tight">Secure Transactions</p>
                <p className="text-[10px] md:text-xs text-[#E6D4C0] mt-0.5">
                  Shop with confidence
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3 pl-1">
              <div className="w-9 h-9 md:w-11 md:h-11 rounded-xl bg-[#D4A359]/18 border border-[#D4A359]/30 flex items-center justify-center shrink-0">
                <Headphones className="w-5 h-5 md:w-6 md:h-6 text-[#D4A359]" />
              </div>
              <div>
                <p className="text-xs md:text-base font-bold leading-tight">24/7 Support</p>
                <p className="text-[10px] md:text-xs text-[#E6D4C0] mt-0.5">
                  We&apos;re here to help
                </p>
              </div>
            </div>
          </div>

          <ChevronRight className="w-5 h-5 text-[#D4A359] shrink-0" />
        </button>
      </section>

      {/* Stay Updated Newsletter Strip */}
      <section
        aria-label="Stay Updated Newsletter"
        className="rounded-2xl bg-[#EFE0CE] border border-[#4A0E17]/12 shadow-[0_3px_12px_rgba(74,14,23,0.05)] px-4 md:px-8 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3.5"
      >
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-[#FAF3EB] border border-[#4A0E17]/10 flex items-center justify-center text-[#4A0E17] shrink-0">
            <Send className="w-4 h-4" />
          </div>
          <div>
            <h3 className="text-sm md:text-base font-bold text-[#2D090E] leading-tight">
              Stay Updated
            </h3>
            <p className="text-xs text-[#6F4E52] mt-0.5">
              Get the latest deals and updates.
            </p>
          </div>
        </div>

        {subscribed ? (
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#FAF3EB] text-[#4A0E17] text-xs font-semibold border border-[#D4A359]/40">
            <CheckCircle2 className="w-4 h-4 text-[#4A0E17]" />
            <span>Subscribed to E-bazar weekly deals.</span>
          </div>
        ) : (
          <form onSubmit={handleNewsletter} className="flex items-center gap-2 w-full sm:w-auto">
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email"
              aria-label="Enter your email"
              className="flex-1 sm:w-64 h-10 px-4 rounded-full bg-[#FAF3EB] border border-[#4A0E17]/12 text-xs md:text-sm text-[#2D090E] placeholder:text-[#8A696D] focus:outline-none focus:ring-2 focus:ring-[#4A0E17]/25"
            />
            <button
              type="submit"
              aria-label="Subscribe to newsletter"
              className="w-10 h-10 rounded-full bg-[#4A0E17] hover:bg-[#5C141E] text-[#FAF3EB] flex items-center justify-center shrink-0 transition-colors cursor-pointer"
            >
              <ArrowRight className="w-4 h-4" />
            </button>
          </form>
        )}
      </section>
    </div>
  );
}
