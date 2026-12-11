import React, { useState } from 'react';
import {
  Check,
  CheckCircle2,
  Clock,
  MapPin,
  MessageCircle,
  Package,
  Plus,
  ShieldCheck,
  Star,
  Trash2,
  X,
} from 'lucide-react';
import type { CategoryId, Listing, OrderRecord, PendingAd, ProductCondition } from '../types';
import { buildWhatsAppLink, CATEGORIES, formatPkr } from '../data/marketplaceData';
import { ProductArtwork } from './Artwork';

interface AdminDashboardViewProps {
  orders: OrderRecord[];
  pendingAds: PendingAd[];
  liveListings: Listing[];
  onUpdateOrderStatus: (orderId: string, status: OrderRecord['status']) => void;
  onApprovePendingAd: (adId: string) => void;
  onRejectPendingAd: (adId: string) => void;
  onCreateDirectAd: (listing: Listing) => void;
  onToggleFeatured: (listingId: string) => void;
  onToggleStatus: (listingId: string) => void;
  onDeleteLiveAd: (listingId: string) => void;
}

const CATEGORY_ARTWORK_FALLBACK: Record<CategoryId, string> = {
  mobiles: 'iphone',
  electronics: 'macbook',
  fashion: 'watch',
  home: 'espresso',
  vehicles: 'civic',
  jobs: 'service',
  sports: 'cricket',
  furniture: 'sofa',
  food: 'foodbox',
  more: 'service',
};

export function AdminDashboardView({
  orders,
  pendingAds,
  liveListings,
  onUpdateOrderStatus,
  onApprovePendingAd,
  onRejectPendingAd,
  onCreateDirectAd,
  onToggleFeatured,
  onToggleStatus,
  onDeleteLiveAd,
}: AdminDashboardViewProps) {
  const [activeSubTab, setActiveSubTab] = useState<'orders' | 'pending' | 'manage'>('orders');
  const [showNewAdForm, setShowNewAdForm] = useState(false);

  // Direct Admin Post Ad state
  const [title, setTitle] = useState('');
  const [price, setPrice] = useState('');
  const [category, setCategory] = useState<CategoryId>('electronics');
  const [condition, setCondition] = useState<ProductCondition>('Like New');
  const [city, setCity] = useState('Lahore');
  const [neighborhood, setNeighborhood] = useState('Main Campus');
  const [description, setDescription] = useState('');
  const [featured, setFeatured] = useState(true);

  const handleDirectPost = (e: React.FormEvent) => {
    e.preventDefault();
    const numericPrice = Number(price);
    if (!title.trim() || !numericPrice || numericPrice <= 0) return;

    const newListing: Listing = {
      id: `eb-adm-${Date.now()}`,
      title: title.trim(),
      pricePkr: Math.round(numericPrice),
      negotiable: true,
      category,
      condition,
      city,
      neighborhood: neighborhood.trim() || 'Main Campus',
      postedAt: 'Just now',
      description:
        description.trim() ||
        `${title.trim()} posted directly by E-bazar Admin Team.`,
      artworkKey: CATEGORY_ARTWORK_FALLBACK[category],
      featured,
      status: 'active',
      specs: [condition, 'Admin Verified', `${city} Campus`],
      seller: {
        id: 'sel-admin',
        name: 'E-bazar Official Desk',
        city,
        department: 'Marketplace Moderation',
        memberSince: '2024',
        verified: true,
        rating: 5.0,
        responseTime: 'Instant response',
      },
    };

    onCreateDirectAd(newListing);
    setTitle('');
    setPrice('');
    setDescription('');
    setShowNewAdForm(false);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 md:px-8 py-6 md:py-10 space-y-6">
      {/* Header Banner */}
      <section className="rounded-2xl bg-[#4A0E17] text-[#FAF3EB] p-5 md:p-7 flex flex-col md:flex-row md:items-center justify-between gap-4 shadow-md border border-[#D4A359]/30">
        <div className="flex items-start gap-3.5">
          <div className="w-11 h-11 rounded-xl bg-[#D4A359]/20 border border-[#D4A359]/40 flex items-center justify-center shrink-0">
            <ShieldCheck className="w-6 h-6 text-[#D4A359]" />
          </div>
          <div>
            <h1 className="font-display text-2xl md:text-3xl font-bold text-[#FAF3EB]">
              Admin Moderation Dashboard
            </h1>
            <p className="text-xs md:text-sm text-[#E6D4C0] mt-0.5">
              Review incoming student order requests, approve pending ads, and manage live campus listings.
            </p>
          </div>
        </div>

        <div className="flex items-center gap-5 border-t md:border-t-0 border-[#D4A359]/25 pt-3 md:pt-0">
          <div>
            <p className="text-xl font-bold text-[#D4A359] tabular-nums">{orders.length}</p>
            <p className="text-[11px] text-[#E6D4C0]">Orders</p>
          </div>
          <div>
            <p className="text-xl font-bold text-[#D4A359] tabular-nums">{pendingAds.length}</p>
            <p className="text-[11px] text-[#E6D4C0]">Pending Ads</p>
          </div>
          <div>
            <p className="text-xl font-bold text-[#D4A359] tabular-nums">{liveListings.length}</p>
            <p className="text-[11px] text-[#E6D4C0]">Live Ads</p>
          </div>
        </div>
      </section>

      {/* 3-Tab Navigation */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="inline-flex flex-wrap items-center gap-1 p-1 rounded-xl bg-[#EFE0CE] border border-[#4A0E17]/12">
          <button
            type="button"
            onClick={() => setActiveSubTab('orders')}
            className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs md:text-sm font-semibold transition-colors cursor-pointer ${
              activeSubTab === 'orders'
                ? 'bg-[#4A0E17] text-[#FAF3EB]'
                : 'text-[#2D090E] hover:bg-[#FAF3EB]/60'
            }`}
          >
            <Package className="w-4 h-4" />
            <span>Incoming Orders ({orders.length})</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveSubTab('pending')}
            className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs md:text-sm font-semibold transition-colors cursor-pointer ${
              activeSubTab === 'pending'
                ? 'bg-[#4A0E17] text-[#FAF3EB]'
                : 'text-[#2D090E] hover:bg-[#FAF3EB]/60'
            }`}
          >
            <Clock className="w-4 h-4" />
            <span>Pending Ad Requests ({pendingAds.length})</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveSubTab('manage')}
            className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs md:text-sm font-semibold transition-colors cursor-pointer ${
              activeSubTab === 'manage'
                ? 'bg-[#4A0E17] text-[#FAF3EB]'
                : 'text-[#2D090E] hover:bg-[#FAF3EB]/60'
            }`}
          >
            <CheckCircle2 className="w-4 h-4" />
            <span>Manage Live Ads ({liveListings.length})</span>
          </button>
        </div>

        {activeSubTab === 'manage' && (
          <button
            type="button"
            onClick={() => setShowNewAdForm((prev) => !prev)}
            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#D4A359] hover:bg-[#C49144] text-[#2D090E] text-xs font-bold transition-colors cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            <span>{showNewAdForm ? 'Cancel Form' : 'Post Live Ad Directly'}</span>
          </button>
        )}
      </div>

      {/* TAB 1: Incoming Orders */}
      {activeSubTab === 'orders' && (
        <div className="space-y-4">
          {orders.length === 0 ? (
            <div className="rounded-2xl bg-[#EFE0CE]/55 border border-[#4A0E17]/12 p-10 text-center">
              <p className="font-display text-lg font-bold text-[#4A0E17]">No incoming orders yet</p>
              <p className="text-xs text-[#6F4E52] mt-1">
                Student cart requests submitted through E-bazar will appear here.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
              {orders.map((order) => {
                const msg = [
                  `Assalam-o-Alaikum ${order.buyerName}!`,
                  `Regarding your E-bazar Order ${order.orderNumber}:`,
                  ...order.items.map((i) => `- ${i.title} (x${i.quantity})`),
                  `Total: ${formatPkr(order.totalPkr)}`,
                  `Meetup Point: ${order.meetupPoint}`,
                  `Let us know your exact availability to hand over your items.`,
                ].join('\n');

                const buyerWaHref = buildWhatsAppLink(order.whatsapp, msg);

                return (
                  <div
                    key={order.id}
                    className="rounded-2xl bg-white/95 border border-[#4A0E17]/12 p-5 shadow-[0_4px_14px_rgba(74,14,23,0.06)] flex flex-col justify-between gap-4"
                  >
                    <div className="space-y-3">
                      <div className="flex items-start justify-between gap-3 border-b border-[#EFE0CE] pb-3">
                        <div>
                          <div className="flex items-center gap-2">
                            <span className="text-xs font-bold text-[#4A0E17] tabular-nums">
                              {order.orderNumber}
                            </span>
                            <span className="text-[11px] text-[#7D5C60]">· {order.createdAt}</span>
                          </div>
                          <h3 className="text-base font-bold text-[#2D090E] mt-0.5">
                            {order.buyerName}{' '}
                            <span className="text-xs font-medium text-[#6F4E52]">
                              ({order.departmentRollNo})
                            </span>
                          </h3>
                        </div>

                        <select
                          aria-label={`Order status for ${order.orderNumber}`}
                          value={order.status}
                          onChange={(e) =>
                            onUpdateOrderStatus(order.id, e.target.value as OrderRecord['status'])
                          }
                          className="h-8 px-2.5 rounded-lg bg-[#EFE0CE] border border-[#4A0E17]/15 text-xs font-semibold text-[#4A0E17] cursor-pointer"
                        >
                          <option value="Pending Confirmation">Pending Confirmation</option>
                          <option value="Confirmed">Confirmed</option>
                          <option value="Completed">Completed</option>
                        </select>
                      </div>

                      {/* Itemized Cart List */}
                      <div className="space-y-2">
                        {order.items.map((item) => (
                          <div
                            key={`${order.id}-${item.listingId}`}
                            className="flex items-center justify-between gap-3 text-xs"
                          >
                            <div className="flex items-center gap-2.5 min-w-0">
                              <div className="w-10 h-9 rounded-lg overflow-hidden bg-[#EFE0CE] shrink-0">
                                <ProductArtwork
                                  artworkKey={item.artworkKey}
                                  title={item.title}
                                  customImageUrl={item.customImageUrl}
                                />
                              </div>
                              <span className="font-semibold text-[#2D090E] truncate">
                                {item.title}{' '}
                                <span className="text-[#6F4E52] font-normal">× {item.quantity}</span>
                              </span>
                            </div>
                            <span className="font-bold text-[#4A0E17] tabular-nums shrink-0">
                              {formatPkr(item.pricePkr * item.quantity)}
                            </span>
                          </div>
                        ))}
                      </div>

                      {/* Meetup & Contact */}
                      <div className="rounded-xl bg-[#EFE0CE]/55 border border-[#4A0E17]/10 p-3 text-xs space-y-1">
                        <div className="flex items-center justify-between">
                          <span className="inline-flex items-center gap-1 font-semibold text-[#4A0E17]">
                            <MapPin className="w-3.5 h-3.5" />
                            <span>Meetup: {order.meetupPoint}</span>
                          </span>
                          <span className="font-semibold text-[#2D090E] tabular-nums">
                            {order.whatsapp}
                          </span>
                        </div>
                        {order.note && (
                          <p className="text-[11px] text-[#6F4E52] pt-1">Note: {order.note}</p>
                        )}
                      </div>
                    </div>

                    <div className="flex items-center justify-between gap-3 pt-2 border-t border-[#EFE0CE]">
                      <div>
                        <span className="text-[11px] text-[#6F4E52] block">Total Payable</span>
                        <span className="text-base font-bold text-[#4A0E17] tabular-nums">
                          {formatPkr(order.totalPkr)}
                        </span>
                      </div>

                      <a
                        href={buyerWaHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#1F7A4C] hover:bg-[#18633D] text-white text-xs font-bold transition-colors"
                      >
                        <MessageCircle className="w-4 h-4" />
                        <span>Message Buyer on WhatsApp</span>
                      </a>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}

      {/* TAB 2: Pending Ad Requests */}
      {activeSubTab === 'pending' && (
        <div className="space-y-4">
          {pendingAds.length === 0 ? (
            <div className="rounded-2xl bg-[#EFE0CE]/55 border border-[#4A0E17]/12 p-10 text-center">
              <p className="font-display text-lg font-bold text-[#4A0E17]">
                All caught up — no pending ads
              </p>
              <p className="text-xs text-[#6F4E52] mt-1">
                New student ad submissions from the Post an Ad form will queue here for approval.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {pendingAds.map((ad) => {
                const catLabel =
                  CATEGORIES.find((c) => c.id === ad.category)?.label ?? ad.category;
                return (
                  <div
                    key={ad.id}
                    className="rounded-2xl bg-white/95 border border-[#4A0E17]/12 p-4 md:p-5 shadow-[0_4px_14px_rgba(74,14,23,0.06)] flex flex-col justify-between gap-4"
                  >
                    <div className="flex items-start gap-4">
                      <div className="w-24 h-20 rounded-xl overflow-hidden bg-[#EFE0CE] shrink-0 border border-[#4A0E17]/10">
                        <ProductArtwork
                          artworkKey={ad.artworkKey}
                          title={ad.title}
                          customImageUrl={ad.customImageUrl}
                        />
                      </div>

                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-[11px] font-semibold text-[#6F4E52]">
                            {catLabel} · {ad.condition}
                          </span>
                          <span className="text-[10px] text-[#7D5C60]">{ad.submittedAt}</span>
                        </div>
                        <h3 className="text-sm md:text-base font-bold text-[#2D090E] mt-0.5 truncate">
                          {ad.title}
                        </h3>
                        <p className="text-sm font-bold text-[#4A0E17] tabular-nums mt-0.5">
                          {formatPkr(ad.pricePkr)}
                        </p>
                        <p className="text-xs text-[#6F4E52] mt-1 line-clamp-2">{ad.description}</p>
                        <p className="text-[11px] font-medium text-[#4A0E17] mt-1.5">
                          {ad.sellerName} ({ad.department}) · {ad.whatsapp}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center justify-end gap-2.5 pt-2 border-t border-[#EFE0CE]">
                      <button
                        type="button"
                        onClick={() => onRejectPendingAd(ad.id)}
                        className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#EFE0CE] hover:bg-[#E4CEB5] text-[#4A0E17] text-xs font-semibold transition-colors cursor-pointer"
                      >
                        <X className="w-3.5 h-3.5" />
                        <span>Reject</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => onApprovePendingAd(ad.id)}
                        className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#4A0E17] hover:bg-[#5C141E] text-[#FAF3EB] text-xs font-bold transition-colors cursor-pointer"
                      >
                        <Check className="w-3.5 h-3.5 text-[#D4A359]" />
                        <span>Approve &amp; Publish</span>
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}

      {/* TAB 3: Manage Live Ads */}
      {activeSubTab === 'manage' && (
        <div className="space-y-5">
          {showNewAdForm && (
            <form
              onSubmit={handleDirectPost}
              className="rounded-2xl bg-[#EFE0CE]/75 border border-[#4A0E17]/15 p-5 space-y-4"
            >
              <h2 className="font-display text-lg font-bold text-[#4A0E17]">
                Post New Live Listing Directly
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <input
                  type="text"
                  required
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="Item title"
                  className="h-10 px-3.5 rounded-xl bg-white border border-[#4A0E17]/15 text-sm"
                />
                <input
                  type="number"
                  required
                  min={100}
                  value={price}
                  onChange={(e) => setPrice(e.target.value)}
                  placeholder="Price in PKR"
                  className="h-10 px-3.5 rounded-xl bg-white border border-[#4A0E17]/15 text-sm tabular-nums"
                />
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value as CategoryId)}
                  className="h-10 px-3 rounded-xl bg-white border border-[#4A0E17]/15 text-sm"
                >
                  {CATEGORIES.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.label}
                    </option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <select
                  value={condition}
                  onChange={(e) => setCondition(e.target.value as ProductCondition)}
                  className="h-10 px-3 rounded-xl bg-white border border-[#4A0E17]/15 text-sm"
                >
                  <option value="Brand New">Brand New</option>
                  <option value="Like New">Like New</option>
                  <option value="Gently Used">Gently Used</option>
                  <option value="Used">Used</option>
                </select>
                <input
                  type="text"
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  placeholder="City"
                  className="h-10 px-3.5 rounded-xl bg-white border border-[#4A0E17]/15 text-sm"
                />
                <input
                  type="text"
                  value={neighborhood}
                  onChange={(e) => setNeighborhood(e.target.value)}
                  placeholder="Campus / Neighborhood"
                  className="h-10 px-3.5 rounded-xl bg-white border border-[#4A0E17]/15 text-sm"
                />
              </div>

              <textarea
                rows={2}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Listing description..."
                className="w-full p-3 rounded-xl bg-white border border-[#4A0E17]/15 text-sm"
              />

              <div className="flex flex-wrap items-center justify-between gap-3">
                <label className="inline-flex items-center gap-2 text-xs font-semibold text-[#2D090E] cursor-pointer">
                  <input
                    type="checkbox"
                    checked={featured}
                    onChange={(e) => setFeatured(e.target.checked)}
                    className="w-4 h-4 accent-[#4A0E17]"
                  />
                  <span>Show in Home Featured Listings</span>
                </label>

                <button
                  type="submit"
                  className="px-5 py-2.5 rounded-xl bg-[#4A0E17] hover:bg-[#5C141E] text-[#FAF3EB] text-xs font-bold cursor-pointer"
                >
                  Publish Immediately
                </button>
              </div>
            </form>
          )}

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {liveListings.map((item) => (
              <div
                key={item.id}
                className="rounded-2xl bg-white/95 border border-[#4A0E17]/12 p-4 flex items-center gap-4 shadow-xs"
              >
                <div className="w-20 h-18 rounded-xl overflow-hidden bg-[#EFE0CE] shrink-0">
                  <ProductArtwork
                    artworkKey={item.artworkKey}
                    title={item.title}
                    customImageUrl={item.customImageUrl}
                  />
                </div>

                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="text-sm font-bold text-[#2D090E] truncate">{item.title}</h3>
                    <span
                      className={`text-[11px] font-bold shrink-0 ${
                        item.status === 'active' ? 'text-emerald-800' : 'text-[#7D5C60]'
                      }`}
                    >
                      {item.status === 'active' ? 'Live' : 'Sold'}
                    </span>
                  </div>
                  <p className="text-sm font-bold text-[#4A0E17] tabular-nums mt-0.5">
                    {formatPkr(item.pricePkr)}
                  </p>
                  <p className="text-[11px] text-[#6F4E52] truncate">
                    {item.seller.name} · {item.neighborhood}, {item.city}
                  </p>

                  <div className="mt-2.5 flex flex-wrap items-center gap-2">
                    <button
                      type="button"
                      onClick={() => onToggleFeatured(item.id)}
                      className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-[11px] font-semibold border transition-colors cursor-pointer ${
                        item.featured
                          ? 'bg-[#D4A359] text-[#2D090E] border-[#D4A359]'
                          : 'bg-[#FAF3EB] text-[#6F4E52] border-[#4A0E17]/15 hover:bg-[#EFE0CE]'
                      }`}
                    >
                      <Star className="w-3 h-3" fill={item.featured ? 'currentColor' : 'none'} />
                      <span>{item.featured ? 'Featured' : 'Feature'}</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => onToggleStatus(item.id)}
                      className="px-2.5 py-1 rounded-lg bg-[#EFE0CE] hover:bg-[#E4CEB5] text-[#4A0E17] text-[11px] font-semibold transition-colors cursor-pointer"
                    >
                      {item.status === 'active' ? 'Mark Sold' : 'Relist'}
                    </button>

                    <button
                      type="button"
                      aria-label={`Delete ${item.title}`}
                      onClick={() => onDeleteLiveAd(item.id)}
                      className="p-1.5 rounded-lg text-[#7D5C60] hover:text-[#4A0E17] hover:bg-[#EFE0CE] transition-colors cursor-pointer ml-auto"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
