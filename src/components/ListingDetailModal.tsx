import React, { useEffect, useState } from 'react';
import {
  Check,
  Clock,
  Heart,
  MessageCircle,
  MessageSquare,
  ShieldCheck,
  ShoppingCart,
  X,
} from 'lucide-react';
import type { Listing } from '../types';
import {
  ADMIN_WHATSAPP_NUMBER,
  buildWhatsAppLink,
  CATEGORIES,
  formatPkr,
} from '../data/marketplaceData';
import { ProductArtwork } from './Artwork';

interface ListingDetailModalProps {
  listing: Listing | null;
  isSaved: boolean;
  cartQuantity: number;
  onClose: () => void;
  onToggleSave: (listingId: string) => void;
  onChatWithSeller: (listing: Listing) => void;
  onAddToCart: (listing: Listing) => void;
  onOpenCart: () => void;
}

export function ListingDetailModal({
  listing,
  isSaved,
  cartQuantity,
  onClose,
  onToggleSave,
  onChatWithSeller,
  onAddToCart,
  onOpenCart,
}: ListingDetailModalProps) {
  const [activeImageIdx, setActiveImageIdx] = useState(0);

  useEffect(() => {
    setActiveImageIdx(0);
  }, [listing?.id]);

  if (!listing) return null;

  const gallery =
    listing.imageUrls && listing.imageUrls.length > 0
      ? listing.imageUrls
      : listing.customImageUrl
      ? [listing.customImageUrl]
      : [];
  const activeCustomUrl = gallery[activeImageIdx] ?? listing.customImageUrl;

  const categoryLabel =
    CATEGORIES.find((c) => c.id === listing.category)?.label || 'Marketplace';

  return (
    <div
      className="fixed inset-0 z-50 flex items-end md:items-center justify-center p-0 md:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="listing-detail-title"
    >
      <div
        className="fixed inset-0 bg-black/55 backdrop-blur-xs"
        onClick={onClose}
      />

      <div className="relative z-10 w-full md:max-w-4xl max-h-[92vh] overflow-y-auto rounded-t-3xl md:rounded-3xl bg-[#FAF3EB] border border-[#4A0E17]/15 shadow-2xl">
        {/* Top Close / Wishlist Bar */}
        <div className="sticky top-0 z-20 flex items-center justify-between px-5 py-3.5 bg-[#FAF3EB]/95 backdrop-blur-md border-b border-[#4A0E17]/10">
          <span className="text-xs font-medium text-[#6F4E52]">
            {categoryLabel} · {listing.condition}
          </span>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => onToggleSave(listing.id)}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold border transition-colors cursor-pointer ${
                isSaved
                  ? 'bg-[#4A0E17] text-[#D4A359] border-[#4A0E17]'
                  : 'bg-[#EFE0CE] text-[#4A0E17] border-[#4A0E17]/15 hover:bg-[#E5D0B9]'
              }`}
            >
              <Heart className="w-3.5 h-3.5" fill={isSaved ? 'currentColor' : 'none'} />
              <span>{isSaved ? 'Saved' : 'Save'}</span>
            </button>
            <button
              type="button"
              aria-label="Close listing details"
              onClick={onClose}
              className="w-8 h-8 rounded-full bg-[#EFE0CE] hover:bg-[#E4CEB5] text-[#4A0E17] flex items-center justify-center cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Two-column PDP content */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 p-5 md:p-7">
          {/* Left: Product Visual */}
          <div className="md:col-span-6">
            <div className="aspect-[4/3] w-full rounded-2xl overflow-hidden bg-[#EFE0CE] border border-[#4A0E17]/12">
              <ProductArtwork
                artworkKey={listing.artworkKey}
                title={listing.title}
                customImageUrl={activeCustomUrl}
              />
            </div>

            {gallery.length > 1 && (
              <div className="mt-2.5 flex items-center gap-2 overflow-x-auto pb-1">
                {gallery.map((imgUrl, idx) => (
                  <button
                    key={`${imgUrl}-${idx}`}
                    type="button"
                    onClick={() => setActiveImageIdx(idx)}
                    className={`w-14 h-12 rounded-lg overflow-hidden border-2 shrink-0 cursor-pointer transition-all ${
                      activeImageIdx === idx
                        ? 'border-[#4A0E17] scale-[1.03]'
                        : 'border-transparent opacity-70 hover:opacity-100'
                    }`}
                  >
                    <img
                      src={imgUrl}
                      alt={`${listing.title} view ${idx + 1}`}
                      className="w-full h-full object-cover"
                    />
                  </button>
                ))}
              </div>
            )}

            {/* Highlights */}
            {listing.specs && listing.specs.length > 0 && (
              <div className="mt-4 grid grid-cols-3 gap-2">
                {listing.specs.map((spec) => (
                  <div
                    key={spec}
                    className="p-2.5 rounded-xl bg-[#EFE0CE]/65 border border-[#4A0E17]/12 text-[11px] font-medium text-[#2D090E] text-center"
                  >
                    {spec}
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Right: Contiguous Purchase Module */}
          <div className="md:col-span-6 flex flex-col justify-between space-y-5">
            <div>
              <h2
                id="listing-detail-title"
                className="font-display text-2xl md:text-3xl font-bold text-[#2D090E] leading-tight"
              >
                {listing.title}
              </h2>

              <div className="mt-2 flex items-baseline gap-2.5">
                <span className="text-2xl md:text-3xl font-bold text-[#4A0E17] tabular-nums">
                  {formatPkr(listing.pricePkr)}
                </span>
                {listing.negotiable && (
                  <span className="text-xs font-medium text-[#6F4E52]">Negotiable</span>
                )}
              </div>

              <div className="mt-2.5 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-[#6F4E52]">
                <span className="inline-flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5 text-[#4A0E17]" />
                  {listing.postedAt}
                </span>
              </div>

              <p className="mt-4 text-sm text-[#3F1F23] leading-relaxed">
                {listing.description}
              </p>
            </div>

            {/* Action CTAs */}
            <div className="space-y-2.5 pt-2">
              <div className="grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => onChatWithSeller(listing)}
                  className="h-12 rounded-xl bg-[#4A0E17] hover:bg-[#5C141E] text-[#FAF3EB] text-sm font-semibold inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
                >
                  <MessageSquare className="w-4 h-4 text-[#D4A359]" />
                  <span>Chat Support</span>
                </button>

                <button
                  type="button"
                  disabled={listing.status === 'sold'}
                  onClick={() => onAddToCart(listing)}
                  className="h-12 rounded-xl bg-[#D4A359] hover:bg-[#C49144] disabled:opacity-50 text-[#2D090E] text-sm font-bold inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
                >
                  {cartQuantity > 0 ? (
                    <>
                      <Check className="w-4 h-4" strokeWidth={2.5} />
                      <span>Added ({cartQuantity})</span>
                    </>
                  ) : (
                    <>
                      <ShoppingCart className="w-4 h-4" />
                      <span>{listing.status === 'sold' ? 'Item Sold' : 'Add to Cart'}</span>
                    </>
                  )}
                </button>
              </div>

              {listing.status !== 'sold' && (
                <a
                  href={buildWhatsAppLink(
                    ADMIN_WHATSAPP_NUMBER,
                    `Assalam-o-Alaikum Gothic Hub! I want to order:\n- ${listing.title} (${formatPkr(
                      listing.pricePkr
                    )})`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full h-11 rounded-xl bg-[#1F7A4C] hover:bg-[#18633D] text-white text-xs font-bold inline-flex items-center justify-center gap-2 transition-colors shadow-xs"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>1-Tap Order on WhatsApp</span>
                </a>
              )}

              {cartQuantity > 0 && (
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onOpenCart();
                  }}
                  className="w-full h-10 rounded-xl bg-[#EFE0CE] hover:bg-[#E4CEB5] text-[#4A0E17] text-xs font-bold transition-colors cursor-pointer"
                >
                  View Cart &amp; Checkout
                </button>
              )}

              <p className="text-[11px] text-[#6F4E52] inline-flex items-center gap-1.5">
                <ShieldCheck className="w-3.5 h-3.5 text-[#4A0E17] shrink-0" />
                <span>Curated &amp; fulfilled by Gothic Hub · Free GCU Delivery &amp; Nationwide COD.</span>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
