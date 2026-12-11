import React from 'react';
import { Check, Heart, ShoppingCart } from 'lucide-react';
import type { Listing } from '../types';
import { formatPkr } from '../data/marketplaceData';
import { ProductArtwork } from './Artwork';

interface ProductCardProps {
  listing: Listing;
  isSaved: boolean;
  cartQuantity?: number;
  onToggleSave: (listingId: string) => void;
  onSelectListing: (listing: Listing) => void;
  onAddToCart: (listing: Listing) => void;
}

export function ProductCard({
  listing,
  isSaved,
  cartQuantity = 0,
  onToggleSave,
  onSelectListing,
  onAddToCart,
}: ProductCardProps) {
  return (
    <article
      onClick={() => onSelectListing(listing)}
      className="group relative flex flex-col rounded-2xl overflow-hidden bg-white/95 border border-[#4A0E17]/12 shadow-[0_4px_14px_rgba(74,14,23,0.06)] hover:shadow-lg hover:shadow-[#4A0E17]/12 hover:-translate-y-1 transition-all duration-200 cursor-pointer"
    >
      {/* Product Photo */}
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#EFE0CE] border-b border-[#4A0E17]/8">
        <ProductArtwork
          artworkKey={listing.artworkKey}
          title={listing.title}
          customImageUrl={listing.customImageUrl}
        />

        {/* Sold overlay */}
        {listing.status === 'sold' && (
          <div className="absolute inset-0 bg-[#2D090E]/60 flex items-center justify-center">
            <span className="px-3 py-1 bg-[#FAF3EB] text-[#4A0E17] text-xs font-bold tracking-wide rounded-md">
              Sold
            </span>
          </div>
        )}

        {/* Wishlist toggle button */}
        <button
          type="button"
          aria-label={isSaved ? `Remove ${listing.title} from wishlist` : `Save ${listing.title} to wishlist`}
          onClick={(e) => {
            e.stopPropagation();
            onToggleSave(listing.id);
          }}
          className={`absolute top-2.5 right-2.5 w-8 h-8 rounded-full flex items-center justify-center transition-colors cursor-pointer shadow-xs ${
            isSaved
              ? 'bg-[#4A0E17] text-[#D4A359]'
              : 'bg-black/40 backdrop-blur-xs text-white hover:bg-[#4A0E17]'
          }`}
        >
          <Heart className="w-4 h-4" fill={isSaved ? 'currentColor' : 'none'} strokeWidth={2} />
        </button>
      </div>

      {/* Card Content */}
      <div className="p-3.5 flex flex-col flex-1 justify-between">
        <div>
          <h3 className="text-[13px] md:text-sm font-semibold text-[#2D090E] line-clamp-1 group-hover:text-[#4A0E17] transition-colors">
            {listing.title}
          </h3>
          <p className="text-[11px] text-[#7D5C60] mt-0.5 truncate">
            {listing.neighborhood} · {listing.city}
          </p>
        </div>

        <div className="mt-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <span className="text-[14px] md:text-[15px] font-bold text-[#4A0E17] tabular-nums whitespace-nowrap">
            {formatPkr(listing.pricePkr)}
          </span>
          <button
            type="button"
            disabled={listing.status === 'sold'}
            onClick={(e) => {
              e.stopPropagation();
              onAddToCart(listing);
            }}
            className={`inline-flex items-center justify-center gap-1.5 px-2.5 md:px-3 py-1.5 rounded-lg text-[11px] md:text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer shadow-xs disabled:opacity-50 disabled:cursor-not-allowed ${
              cartQuantity > 0
                ? 'bg-[#4A0E17] text-[#FAF3EB] hover:bg-[#5C141E]'
                : 'bg-[#D4A359] hover:bg-[#C49144] text-[#2D090E]'
            }`}
          >
            {cartQuantity > 0 ? (
              <>
                <Check className="w-3.5 h-3.5 text-[#D4A359]" strokeWidth={2.5} />
                <span>In Cart ({cartQuantity})</span>
              </>
            ) : (
              <>
                <ShoppingCart className="w-3.5 h-3.5" strokeWidth={2} />
                <span>Add to Cart</span>
              </>
            )}
          </button>
        </div>
      </div>
    </article>
  );
}
