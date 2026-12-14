import React, { useState } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Headphones,
  Send,
  ShieldCheck,
} from 'lucide-react';
import type { CartItem, CategoryId, Listing } from '../types';
import { HERO_ARCHES_IMAGE, HERO_SLIDE_2_IMAGE, HERO_SLIDE_3_IMAGE } from './Artwork';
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
    badge: 'Student-Led Initiative · GCU Lahore',
    brandTitle: 'Gothic Hub',
    headline: 'Buy & Sell Smarter.',
    subcopy:
      'An independent student-run marketplace for curated tech, accessories, and everyday essentials across Lahore and Pakistan.',
    cta: 'Explore Store',
    action: 'explore' as const,
    image: HERO_ARCHES_IMAGE,
    imageAlt: 'GCU Lahore red-brick Gothic heritage building and Clock Tower',
    imagePosition: 'object-top',
  },
  {
    badge: 'Nationwide Delivery',
    brandTitle: 'Gothic Hub',
    headline: 'COD & Bank Transfer',
    subcopy:
      'Order online with Cash on Delivery or Bank Transfer—from campus meetups to doorstep delivery across Pakistan.',
    cta: 'Shop All Products',
    action: 'explore' as const,
    image: HERO_SLIDE_2_IMAGE,
    imageAlt: 'GCU Lahore Gothic arched hall and vaulted wooden ceiling',
    imagePosition: 'object-[center_42%]',
  },
  {
    badge: 'Dropship With Us',
    brandTitle: 'Gothic Hub',
    headline: 'Submit Products to Our Store',
    subcopy:
      'Have quality items to sell? Submit your product for Gothic Hub review and reach buyers nationwide.',
    cta: 'Submit Product',
    action: 'sell' as const,
    image: HERO_SLIDE_3_IMAGE,
    imageAlt: 'GCU Lahore red-brick amphitheater and heritage courtyard',
    imagePosition: 'object-[center_62%]',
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

  const activeFeatured = listings.filter((item) => item.status === 'active' && item.featured);
  const featuredListings = (
    activeFeatured.length > 0
      ? activeFeatured
      : listings.filter((item) => item.status === 'active')
  ).slice(0, 8);

  const activeSlide = HERO_SLIDES[slideIdx];

  const handleNewsletter = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !email.includes('@')) return;
    setSubscribed(true);
    setEmail('');
  };

  return (
    <div className="max-w-7xl mx-auto px-3.5 sm:px-4 md:px-8 pt-3 md:pt-6 pb-8 space-y-5 md:space-y-9">
      {/* Hero Banner: Compact Split Layout so image fits cleanly without cropping */}
      <section className="relative rounded-2xl md:rounded-3xl overflow-hidden bg-[#4A0E17] border border-[#4A0E17]/15 shadow-[0_14px_34px_rgba(74,14,23,0.16)] grid grid-cols-1 md:grid-cols-12">
        {/* Image Frame (Top on Mobile, Right on Desktop) */}
        <div className="relative md:order-2 md:col-span-7 h-[210px] sm:h-[250px] md:h-[340px] bg-[#4A0E17] overflow-hidden">
          <img
            src={activeSlide.image}
            alt={activeSlide.imageAlt}
            referrerPolicy="no-referrer"
            className={`w-full h-full object-cover ${activeSlide.imagePosition} transition-all duration-500`}
          />
          <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(74,14,23,0)_30%,rgba(74,14,23,0.65)_72%,#4A0E17_100%)] md:bg-[linear-gradient(90deg,#4A0E17_0%,rgba(74,14,23,0.85)_18%,rgba(74,14,23,0.35)_45%,rgba(74,14,23,0)_75%)]" />
        </div>

        {/* Copy & Controls (Bottom on Mobile, Left on Desktop) */}
        <div className="relative z-10 md:order-1 md:col-span-5 p-5 pb-14 md:p-10 md:pr-4 flex flex-col justify-center">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#D4A359]/20 border border-[#D4A359]/40 text-[#F3D19E] text-[11px] md:text-xs font-medium mb-2.5 w-fit">
            <ShieldCheck className="w-3.5 h-3.5 text-[#F3D19E] shrink-0" />
            <span>{activeSlide.badge}</span>
          </div>

          <h1 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold text-[#D4A359] tracking-tight leading-none">
            {activeSlide.brandTitle}
          </h1>

          <p className="font-display text-lg sm:text-xl md:text-2xl font-bold text-white mt-2 leading-tight text-balance">
            {activeSlide.headline}
          </p>

          <p className="text-xs md:text-sm text-[#EFE0CE] mt-2 max-w-md leading-relaxed">
            {activeSlide.subcopy}
          </p>

          <button
            type="button"
            onClick={() => (activeSlide.action === 'sell' ? onPostAd() : onExploreAll())}
            className="mt-4 w-fit inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#D4A359] hover:bg-[#C49144] text-[#2D090E] text-xs md:text-sm font-bold shadow-md transition-all duration-200 hover:-translate-y-0.5 cursor-pointer"
          >
            <span>{activeSlide.cta}</span>
            <ArrowRight className="w-4 h-4" strokeWidth={2.2} />
          </button>
        </div>

        {/* Manual Slide Controls: Arrows + Dots */}
        <div className="absolute bottom-3.5 right-4 md:bottom-4 md:right-5 z-20 flex items-center gap-2">
          <button
            type="button"
            aria-label="Previous banner slide"
            onClick={() =>
              setSlideIdx((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length)
            }
            className="w-8 h-8 rounded-full bg-black/45 hover:bg-[#4A0E17] text-white border border-white/25 flex items-center justify-center transition-colors cursor-pointer backdrop-blur-xs"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>

          <div className="flex items-center gap-1.5">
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

          <button
            type="button"
            aria-label="Next banner slide"
            onClick={() => setSlideIdx((prev) => (prev + 1) % HERO_SLIDES.length)}
            className="w-8 h-8 rounded-full bg-black/45 hover:bg-[#4A0E17] text-white border border-white/25 flex items-center justify-center transition-colors cursor-pointer backdrop-blur-xs"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </section>

      {/* Featured Listings (2 cols on Mobile, 4 cols on Desktop — 8 items / 2 rows) */}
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
            <span>Subscribed to Gothic Hub weekly deals.</span>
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
