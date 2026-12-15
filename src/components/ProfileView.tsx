import React, { useState } from 'react';
import {
  BadgeCheck,
  Clock,
  Heart,
  LogIn,
  LogOut,
  MapPin,
  PackageCheck,
  Plus,
  Search,
  ShoppingBag,
  Trash2,
  UserPlus,
} from 'lucide-react';
import type { CartItem, Listing, OrderRecord, PendingAd, UserProfile } from '../types';
import { formatPkr } from '../data/marketplaceData';
import {
  isSupabaseConfigured,
  lookupOrderStatusDb,
  signInUser,
  signOutUser,
  signUpUser,
} from '../lib/supabase';
import { ProductArtwork } from './Artwork';
import { ProductCard } from './ProductCard';

interface ProfileViewProps {
  listings: Listing[];
  pendingAds: PendingAd[];
  savedIds: string[];
  cartItems: CartItem[];
  orders: OrderRecord[];
  userProfile: UserProfile | null;
  onUserAuthChange: (profile: UserProfile | null) => void;
  initialSection?: 'wishlist' | 'ads' | 'orders';
  onToggleSave: (id: string) => void;
  onSelectListing: (listing: Listing) => void;
  onAddToCart: (listing: Listing) => void;
  onToggleListingStatus: (listingId: string) => void;
  onDeleteListing: (listingId: string) => void;
  onGoToBrowse: () => void;
  onGoToSell: () => void;
}

export function ProfileView({
  listings,
  pendingAds,
  savedIds,
  cartItems,
  orders,
  userProfile,
  onUserAuthChange,
  initialSection = 'wishlist',
  onToggleSave,
  onSelectListing,
  onAddToCart,
  onToggleListingStatus,
  onDeleteListing,
  onGoToBrowse,
  onGoToSell,
}: ProfileViewProps) {
  const [section, setSection] = useState<'wishlist' | 'ads' | 'orders'>(initialSection);
  const [lookupInput, setLookupInput] = useState('');
  const [lookupResult, setLookupResult] = useState<{
    orderNumber: string;
    status: string;
    totalPkr: number;
    paymentMethod: string;
  } | null>(null);
  const [lookupError, setLookupError] = useState('');
  const [lookupLoading, setLookupLoading] = useState(false);

  const [authMode, setAuthMode] = useState<'closed' | 'signin' | 'signup'>('closed');
  const [authEmail, setAuthEmail] = useState('');
  const [authPassword, setAuthPassword] = useState('');
  const [authName, setAuthName] = useState('');
  const [authDept, setAuthDept] = useState('');
  const [authWhatsapp, setAuthWhatsapp] = useState('');
  const [authError, setAuthError] = useState('');
  const [authNotice, setAuthNotice] = useState('');
  const [authLoading, setAuthLoading] = useState(false);

  const handleAuthSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError('');
    setAuthNotice('');
    setAuthLoading(true);
    if (authMode === 'signup') {
      const res = await signUpUser(
        authEmail.trim(),
        authPassword,
        authName.trim(),
        authDept.trim(),
        authWhatsapp.trim()
      );
      setAuthLoading(false);
      if (res.error) {
        setAuthError(res.error);
        return;
      }
      if (res.needsEmailConfirm) {
        setAuthNotice('Account created! Check your email to confirm, then sign in.');
        setAuthMode('signin');
        return;
      }
      if (res.user) {
        onUserAuthChange(res.user);
        setAuthMode('closed');
      }
      return;
    }

    const res = await signInUser(authEmail.trim(), authPassword);
    setAuthLoading(false);
    if (res.error) {
      setAuthError(res.error);
      return;
    }
    if (res.user) {
      onUserAuthChange(res.user);
      setAuthMode('closed');
    }
  };

  const handleSignOut = async () => {
    await signOutUser();
    onUserAuthChange(null);
  };

  const handleOrderLookup = async (e: React.FormEvent) => {
    e.preventDefault();
    const q = lookupInput.trim();
    if (!q) return;
    setLookupError('');
    setLookupResult(null);

    const localMatch = orders.find(
      (o) => o.orderNumber.toLowerCase() === q.toLowerCase()
    );
    if (localMatch) {
      setLookupResult({
        orderNumber: localMatch.orderNumber,
        status: localMatch.status,
        totalPkr: localMatch.totalPkr,
        paymentMethod: localMatch.paymentMethod,
      });
      return;
    }

    if (isSupabaseConfigured) {
      setLookupLoading(true);
      const remote = await lookupOrderStatusDb(q);
      setLookupLoading(false);
      if (remote) {
        setLookupResult({
          orderNumber: remote.orderNumber,
          status: remote.status,
          totalPkr: remote.totalPkr,
          paymentMethod: remote.paymentMethod,
        });
        return;
      }
    }

    setLookupError('Order not found. Check your #GH-XXXXX order number.');
  };

  const savedListings = listings.filter((item) => savedIds.includes(item.id));
  const myAds = listings.filter((item) => item.isUserOwned);

  return (
    <div className="max-w-7xl mx-auto px-4 md:px-8 py-6 md:py-10 space-y-6">
      {/* Profile Header Card */}
      <section className="rounded-2xl bg-[#4A0E17] text-[#FAF3EB] p-5 md:p-7 space-y-4 shadow-md">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-5">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 md:w-16 md:h-16 rounded-2xl bg-[#D4A359] text-[#2D090E] flex items-center justify-center font-display text-xl md:text-2xl font-bold shrink-0">
              {userProfile
                ? userProfile.fullName
                    .split(' ')
                    .map((p) => p[0])
                    .join('')
                    .slice(0, 2)
                    .toUpperCase()
                : 'GH'}
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="font-display text-xl md:text-2xl font-bold">
                  {userProfile ? userProfile.fullName : 'Guest Shopper'}
                </h1>
                {userProfile && <BadgeCheck className="w-5 h-5 text-[#D4A359]" />}
              </div>
              <p className="text-xs md:text-sm text-[#E6D4C0] inline-flex items-center gap-1 mt-0.5">
                <MapPin className="w-3.5 h-3.5 text-[#D4A359]" />
                <span>
                  {userProfile
                    ? `${userProfile.department || userProfile.email} · Progress Synced`
                    : 'Sign in to save your wishlist, cart & orders across devices'}
                </span>
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-4 sm:gap-6 border-t sm:border-t-0 border-[#D4A359]/25 pt-3 sm:pt-0">
            <div>
              <p className="text-lg md:text-xl font-bold text-[#D4A359] tabular-nums">
                {savedListings.length}
              </p>
              <p className="text-[11px] text-[#E6D4C0]">Saved</p>
            </div>
            <div>
              <p className="text-lg md:text-xl font-bold text-[#D4A359] tabular-nums">
                {myAds.length + pendingAds.length}
              </p>
              <p className="text-[11px] text-[#E6D4C0]">My Ads</p>
            </div>
            <div>
              <p className="text-lg md:text-xl font-bold text-[#D4A359] tabular-nums">{orders.length}</p>
              <p className="text-[11px] text-[#E6D4C0]">Orders</p>
            </div>

            {isSupabaseConfigured && (
              userProfile ? (
                <button
                  type="button"
                  onClick={handleSignOut}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#5C141E] hover:bg-[#6E1A26] border border-[#D4A359]/30 text-xs font-semibold text-[#FAF3EB] cursor-pointer"
                >
                  <LogOut className="w-3.5 h-3.5 text-[#D4A359]" />
                  <span>Sign Out</span>
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => setAuthMode((m) => (m === 'closed' ? 'signin' : 'closed'))}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#D4A359] hover:bg-[#C49144] text-[#2D090E] text-xs font-bold cursor-pointer"
                >
                  <LogIn className="w-3.5 h-3.5" />
                  <span>{authMode === 'closed' ? 'Sign In / Join' : 'Close'}</span>
                </button>
              )
            )}
          </div>
        </div>

        {authMode !== 'closed' && !userProfile && (
          <form
            onSubmit={handleAuthSubmit}
            className="pt-4 border-t border-[#D4A359]/25 grid grid-cols-1 sm:grid-cols-2 gap-3"
          >
            {authMode === 'signup' && (
              <>
                <input
                  type="text"
                  required
                  value={authName}
                  onChange={(e) => setAuthName(e.target.value)}
                  placeholder="Full Name"
                  className="h-10 px-3.5 rounded-xl bg-[#FAF3EB] text-[#2D090E] text-xs md:text-sm"
                />
                <input
                  type="text"
                  value={authDept}
                  onChange={(e) => setAuthDept(e.target.value)}
                  placeholder="Department / City (e.g. BSCS GCU)"
                  className="h-10 px-3.5 rounded-xl bg-[#FAF3EB] text-[#2D090E] text-xs md:text-sm"
                />
                <input
                  type="tel"
                  value={authWhatsapp}
                  onChange={(e) => setAuthWhatsapp(e.target.value)}
                  placeholder="WhatsApp (e.g. 03001234567)"
                  className="h-10 px-3.5 rounded-xl bg-[#FAF3EB] text-[#2D090E] text-xs md:text-sm"
                />
              </>
            )}
            <input
              type="email"
              required
              value={authEmail}
              onChange={(e) => setAuthEmail(e.target.value)}
              placeholder="Email address"
              className="h-10 px-3.5 rounded-xl bg-[#FAF3EB] text-[#2D090E] text-xs md:text-sm"
            />
            <input
              type="password"
              required
              minLength={6}
              value={authPassword}
              onChange={(e) => setAuthPassword(e.target.value)}
              placeholder="Password (min 6 chars)"
              className="h-10 px-3.5 rounded-xl bg-[#FAF3EB] text-[#2D090E] text-xs md:text-sm"
            />
            <div className="sm:col-span-2 flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <button
                  type="submit"
                  disabled={authLoading}
                  className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl bg-[#D4A359] hover:bg-[#C49144] text-[#2D090E] text-xs font-bold cursor-pointer disabled:opacity-60"
                >
                  {authMode === 'signup' ? (
                    <UserPlus className="w-3.5 h-3.5" />
                  ) : (
                    <LogIn className="w-3.5 h-3.5" />
                  )}
                  <span>
                    {authLoading
                      ? 'Please wait...'
                      : authMode === 'signup'
                      ? 'Create Account'
                      : 'Sign In'}
                  </span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setAuthError('');
                    setAuthMode((m) => (m === 'signin' ? 'signup' : 'signin'));
                  }}
                  className="text-xs text-[#D4A359] hover:underline cursor-pointer"
                >
                  {authMode === 'signin'
                    ? 'New here? Create an account'
                    : 'Already have an account? Sign In'}
                </button>
              </div>
              {authError && <p className="text-xs text-red-300 font-medium">{authError}</p>}
              {authNotice && <p className="text-xs text-[#D4A359] font-medium">{authNotice}</p>}
            </div>
          </form>
        )}
      </section>

      {/* Segmented Switcher */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="inline-flex flex-wrap items-center gap-1 p-1 rounded-xl bg-[#EFE0CE] border border-[#4A0E17]/12">
          <button
            type="button"
            onClick={() => setSection('wishlist')}
            className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs md:text-sm font-semibold transition-colors cursor-pointer ${
              section === 'wishlist'
                ? 'bg-[#4A0E17] text-[#FAF3EB]'
                : 'text-[#2D090E] hover:bg-[#FAF3EB]/60'
            }`}
          >
            <Heart className="w-4 h-4" />
            <span>Saved Wishlist ({savedListings.length})</span>
          </button>

          <button
            type="button"
            onClick={() => setSection('ads')}
            className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs md:text-sm font-semibold transition-colors cursor-pointer ${
              section === 'ads'
                ? 'bg-[#4A0E17] text-[#FAF3EB]'
                : 'text-[#2D090E] hover:bg-[#FAF3EB]/60'
            }`}
          >
            <ShoppingBag className="w-4 h-4" />
            <span>My Ads ({myAds.length + pendingAds.length})</span>
          </button>

          <button
            type="button"
            onClick={() => setSection('orders')}
            className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs md:text-sm font-semibold transition-colors cursor-pointer ${
              section === 'orders'
                ? 'bg-[#4A0E17] text-[#FAF3EB]'
                : 'text-[#2D090E] hover:bg-[#FAF3EB]/60'
            }`}
          >
            <PackageCheck className="w-4 h-4" />
            <span>Orders ({orders.length})</span>
          </button>
        </div>

        <button
          type="button"
          onClick={onGoToSell}
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#D4A359] hover:bg-[#C49144] text-[#2D090E] text-xs font-bold transition-colors cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          <span>Submit New Ad</span>
        </button>
      </div>

      {/* Section 1: Saved Wishlist */}
      {section === 'wishlist' && (
        <div>
          {savedListings.length === 0 ? (
            <div className="rounded-2xl bg-[#EFE0CE]/55 border border-[#4A0E17]/12 p-10 text-center max-w-md mx-auto">
              <Heart className="w-8 h-8 text-[#4A0E17] mx-auto mb-2" />
              <h2 className="font-display text-lg font-bold text-[#2D090E]">
                Your wishlist is empty
              </h2>
              <p className="text-xs md:text-sm text-[#6F4E52] mt-1">
                Tap the heart icon on any product card to save items for quick comparison.
              </p>
              <button
                type="button"
                onClick={onGoToBrowse}
                className="mt-4 px-5 py-2.5 rounded-xl bg-[#4A0E17] text-[#FAF3EB] text-xs font-semibold hover:bg-[#5C141E] transition-colors cursor-pointer"
              >
                Explore Marketplace
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-5">
              {savedListings.map((listing) => {
                const qty = cartItems.find((c) => c.listing.id === listing.id)?.quantity ?? 0;
                return (
                  <ProductCard
                    key={listing.id}
                    listing={listing}
                    isSaved={true}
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
      )}

      {/* Section 2: My Ads (Live + Pending Review) */}
      {section === 'ads' && (
        <div className="space-y-5">
          {pendingAds.length > 0 && (
            <div className="space-y-2.5">
              <h2 className="text-xs font-bold text-[#4A0E17] inline-flex items-center gap-1.5">
                <Clock className="w-3.5 h-3.5" />
                <span>Awaiting Admin Approval ({pendingAds.length})</span>
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {pendingAds.map((pend) => (
                  <div
                    key={pend.id}
                    className="rounded-2xl bg-[#EFE0CE]/60 border border-[#4A0E17]/12 p-4 flex items-center gap-4"
                  >
                    <div className="w-20 h-18 rounded-xl overflow-hidden bg-[#EFE0CE] shrink-0">
                      <ProductArtwork
                        artworkKey={pend.artworkKey}
                        title={pend.title}
                        customImageUrl={pend.customImageUrl}
                      />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-sm font-bold text-[#2D090E] truncate">
                          {pend.title}
                        </span>
                        <span className="text-[11px] font-bold text-[#8A5A19] shrink-0">
                          Pending Review
                        </span>
                      </div>
                      <p className="text-sm font-bold text-[#4A0E17] tabular-nums mt-0.5">
                        {formatPkr(pend.pricePkr)}
                      </p>
                      <p className="text-[11px] text-[#6F4E52] mt-0.5 truncate">
                        {pend.sellerName} · {pend.department} · {pend.submittedAt}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {myAds.length === 0 && pendingAds.length === 0 ? (
            <div className="rounded-2xl bg-[#EFE0CE]/55 border border-[#4A0E17]/12 p-10 text-center max-w-md mx-auto">
              <h2 className="font-display text-lg font-bold text-[#2D090E]">No posted ads yet</h2>
              <p className="text-xs md:text-sm text-[#6F4E52] mt-1">
                Submit your first item and connect with campus buyers.
              </p>
              <button
                type="button"
                onClick={onGoToSell}
                className="mt-4 px-5 py-2.5 rounded-xl bg-[#D4A359] text-[#2D090E] text-xs font-bold hover:bg-[#C49144] transition-colors cursor-pointer"
              >
                Submit an Ad
              </button>
            </div>
          ) : (
            myAds.length > 0 && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {myAds.map((ad) => (
                  <div
                    key={ad.id}
                    className="rounded-2xl bg-white/95 border border-[#4A0E17]/12 p-4 flex items-center gap-4 shadow-xs"
                  >
                    <button
                      type="button"
                      onClick={() => onSelectListing(ad)}
                      className="w-24 h-20 rounded-xl overflow-hidden bg-[#EFE0CE] shrink-0 cursor-pointer"
                    >
                      <ProductArtwork
                        artworkKey={ad.artworkKey}
                        title={ad.title}
                        customImageUrl={ad.customImageUrl}
                      />
                    </button>

                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between gap-2">
                        <button
                          type="button"
                          onClick={() => onSelectListing(ad)}
                          className="text-sm font-bold text-[#2D090E] hover:text-[#4A0E17] truncate text-left cursor-pointer"
                        >
                          {ad.title}
                        </button>
                        <span
                          className={`text-[11px] font-bold shrink-0 ${
                            ad.status === 'active' ? 'text-emerald-800' : 'text-[#7D5C60]'
                          }`}
                        >
                          {ad.status === 'active' ? 'Active' : 'Sold'}
                        </span>
                      </div>
                      <p className="text-sm font-bold text-[#4A0E17] tabular-nums mt-0.5">
                        {formatPkr(ad.pricePkr)}
                      </p>
                      <p className="text-[11px] text-[#6F4E52] mt-0.5">
                        {ad.neighborhood} · {ad.city} · {ad.postedAt}
                      </p>

                      <div className="mt-2.5 flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => onToggleListingStatus(ad.id)}
                          className="px-3 py-1.5 rounded-lg bg-[#EFE0CE] hover:bg-[#E4CEB5] text-[#4A0E17] text-xs font-semibold transition-colors cursor-pointer"
                        >
                          {ad.status === 'active' ? 'Mark as Sold' : 'Relist Item'}
                        </button>
                        <button
                          type="button"
                          aria-label={`Delete ${ad.title}`}
                          onClick={() => onDeleteListing(ad.id)}
                          className="p-1.5 rounded-lg text-[#7D5C60] hover:text-[#4A0E17] hover:bg-[#EFE0CE]/70 transition-colors cursor-pointer"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )
          )}
        </div>
      )}

      {/* Section 3: Orders & Order # Lookup */}
      {section === 'orders' && (
        <div className="space-y-4">
          <form
            onSubmit={handleOrderLookup}
            className="rounded-2xl bg-[#EFE0CE]/65 border border-[#4A0E17]/12 p-4 flex flex-col sm:flex-row sm:items-center gap-2.5"
          >
            <div className="relative flex-1">
              <Search className="w-4 h-4 text-[#6F4E52] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={lookupInput}
                onChange={(e) => setLookupInput(e.target.value)}
                placeholder="Track any order by #GH-XXXXX..."
                className="w-full h-10 pl-9 pr-3 rounded-xl bg-white border border-[#4A0E17]/15 text-xs md:text-sm text-[#2D090E] focus:outline-none focus:ring-2 focus:ring-[#4A0E17]/25"
              />
            </div>
            <button
              type="submit"
              disabled={lookupLoading}
              className="h-10 px-4 rounded-xl bg-[#4A0E17] hover:bg-[#5C141E] text-[#FAF3EB] text-xs font-bold shrink-0 cursor-pointer disabled:opacity-60"
            >
              {lookupLoading ? 'Checking...' : 'Track Order'}
            </button>
          </form>

          {lookupResult && (
            <div className="rounded-2xl bg-white border border-[#4A0E17]/15 p-4 flex items-center justify-between gap-3 text-xs">
              <div>
                <span className="font-bold text-[#4A0E17] tabular-nums">{lookupResult.orderNumber}</span>
                <p className="text-[#6F4E52] mt-0.5">
                  Total: <strong className="text-[#2D090E]">{formatPkr(lookupResult.totalPkr)}</strong> ·{' '}
                  {lookupResult.paymentMethod}
                </p>
              </div>
              <span className="px-3 py-1 rounded-full bg-[#EFE0CE] text-[#4A0E17] font-bold">
                {lookupResult.status}
              </span>
            </div>
          )}

          {lookupError && (
            <p className="text-xs text-red-700 font-medium px-1">{lookupError}</p>
          )}

          {orders.length === 0 ? (
            <div className="rounded-2xl bg-[#EFE0CE]/55 border border-[#4A0E17]/12 p-10 text-center max-w-md mx-auto">
              <PackageCheck className="w-8 h-8 text-[#4A0E17] mx-auto mb-2" />
              <h2 className="font-display text-lg font-bold text-[#2D090E]">No orders placed yet</h2>
              <p className="text-xs md:text-sm text-[#6F4E52] mt-1">
                Add items to your Cart to place a campus meetup order request.
              </p>
              <button
                type="button"
                onClick={onGoToBrowse}
                className="mt-4 px-5 py-2.5 rounded-xl bg-[#4A0E17] text-[#FAF3EB] text-xs font-semibold hover:bg-[#5C141E] transition-colors cursor-pointer"
              >
                Browse Deals
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {orders.map((order) => {
                const firstItem = order.items[0];
                return (
                  <div
                    key={order.id}
                    className="rounded-2xl bg-white/95 border border-[#4A0E17]/12 p-4 flex items-start gap-4 shadow-xs"
                  >
                    {firstItem && (
                      <div className="w-20 h-20 rounded-xl overflow-hidden bg-[#EFE0CE] shrink-0">
                        <ProductArtwork
                          artworkKey={firstItem.artworkKey}
                          title={firstItem.title}
                          customImageUrl={firstItem.customImageUrl}
                        />
                      </div>
                    )}
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-xs font-bold text-[#4A0E17] tabular-nums">
                          {order.orderNumber}
                        </span>
                        <span className="text-[11px] font-semibold text-emerald-800">
                          {order.status}
                        </span>
                      </div>
                      <h3 className="text-sm font-bold text-[#2D090E] mt-0.5 truncate">
                        {order.items.map((i) => `${i.title} (×${i.quantity})`).join(', ')}
                      </h3>
                      <p className="text-sm font-bold text-[#4A0E17] tabular-nums mt-0.5">
                        {formatPkr(order.totalPkr)}
                      </p>
                      <p className="text-[11px] text-[#6F4E52] mt-1">
                        {order.deliveryZone === 'gcu'
                          ? `GCU Meetup: ${order.meetupPoint ?? 'Campus'}${
                              order.departmentRollNo ? ` · ${order.departmentRollNo}` : ''
                            }`
                          : `${order.city ?? 'Delivery'} · ${order.deliveryAddress ?? ''}`}
                        {' · '}
                        <span className="font-semibold text-[#4A0E17]">{order.paymentMethod}</span>
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
