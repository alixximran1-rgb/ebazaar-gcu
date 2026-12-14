import React, { useEffect, useState } from 'react';
import {
  Banknote,
  Check,
  CheckCircle2,
  Clock,
  Lock,
  MapPin,
  MessageCircle,
  MessageSquare,
  Package,
  Pencil,
  Plus,
  Search,
  Send,
  ShieldCheck,
  Star,
  Trash2,
  TrendingUp,
  Upload,
  X,
} from 'lucide-react';
import type {
  CategoryId,
  ChatThread,
  Listing,
  OrderRecord,
  PendingAd,
  ProductCondition,
} from '../types';
import { buildWhatsAppLink, CATEGORIES, formatPkr } from '../data/marketplaceData';
import {
  fetchAdminData,
  getAdminSession,
  isSupabaseConfigured,
  signInAdmin,
  signOutAdmin,
  uploadProductImage,
} from '../lib/supabase';
import { ProductArtwork } from './Artwork';

const ADMIN_PIN = '1234';

interface AdminDashboardViewProps {
  orders: OrderRecord[];
  pendingAds: PendingAd[];
  liveListings: Listing[];
  onUpdateOrderStatus: (orderId: string, status: OrderRecord['status']) => void;
  onApprovePendingAd: (adId: string, finalPricePkr?: number) => void;
  onRejectPendingAd: (adId: string) => void;
  onCreateDirectAd: (listing: Listing) => void;
  onToggleFeatured: (listingId: string) => void;
  onToggleStatus: (listingId: string) => void;
  onUpdateLiveListing: (
    listingId: string,
    updates: Partial<Pick<Listing, 'title' | 'pricePkr' | 'costPricePkr'>>
  ) => void;
  onDeleteLiveAd: (listingId: string) => void;
  onSyncAdminData?: (data: {
    listings: Listing[];
    pendingAds: PendingAd[];
    orders: OrderRecord[];
    chats: ChatThread[];
  }) => void;
  adminChats?: ChatThread[];
  onAdminReplyChat?: (threadId: string, text: string) => void;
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
  onUpdateLiveListing,
  onDeleteLiveAd,
  onSyncAdminData,
  adminChats = [],
  onAdminReplyChat,
}: AdminDashboardViewProps) {
  const [unlocked, setUnlocked] = useState<boolean>(() => {
    if (isSupabaseConfigured) return false;
    try {
      return sessionStorage.getItem('gothichub_admin_unlocked') === '1';
    } catch {
      return false;
    }
  });
  const [authEmail, setAuthEmail] = useState('');
  const [authPassword, setAuthPassword] = useState('');
  const [authLoading, setAuthLoading] = useState(false);
  const [pinInput, setPinInput] = useState('');
  const [pinError, setPinError] = useState('');

  useEffect(() => {
    if (!isSupabaseConfigured) return;
    getAdminSession().then((session) => {
      if (session) {
        setUnlocked(true);
        fetchAdminData().then((data) => {
          if (data && onSyncAdminData) onSyncAdminData(data);
        });
      }
    });
  }, []);

  const [activeSubTab, setActiveSubTab] = useState<'orders' | 'pending' | 'manage' | 'chats'>('orders');
  const [showNewAdForm, setShowNewAdForm] = useState(false);
  const [markupPrices, setMarkupPrices] = useState<Record<string, string>>({});
  const [orderSearch, setOrderSearch] = useState('');
  const [orderStatusFilter, setOrderStatusFilter] = useState<'All' | OrderRecord['status']>('All');
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editTitle, setEditTitle] = useState('');
  const [editPrice, setEditPrice] = useState('');
  const [editCost, setEditCost] = useState('');
  const [replyDrafts, setReplyDrafts] = useState<Record<string, string>>({});

  // Direct Admin Post Ad state
  const [title, setTitle] = useState('');
  const [price, setPrice] = useState('');
  const [category, setCategory] = useState<CategoryId>('electronics');
  const [condition, setCondition] = useState<ProductCondition>('Like New');
  const [city, setCity] = useState('Lahore');
  const [neighborhood, setNeighborhood] = useState('GCU Campus');
  const [description, setDescription] = useState('');
  const [customImageUrl, setCustomImageUrl] = useState<string | undefined>(undefined);
  const [uploadingPhoto, setUploadingPhoto] = useState(false);
  const [featured, setFeatured] = useState(true);

  const handleAdminPhotoUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (isSupabaseConfigured) {
      setUploadingPhoto(true);
      const url = await uploadProductImage(file);
      setUploadingPhoto(false);
      if (url) {
        setCustomImageUrl(url);
        return;
      }
    }
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') setCustomImageUrl(reader.result);
    };
    reader.readAsDataURL(file);
  };

  const handleUnlock = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isSupabaseConfigured) {
      setAuthLoading(true);
      setPinError('');
      const { error } = await signInAdmin(authEmail.trim(), authPassword);
      setAuthLoading(false);
      if (error) {
        setPinError(error);
        return;
      }
      setUnlocked(true);
      const data = await fetchAdminData();
      if (data && onSyncAdminData) {
        onSyncAdminData(data);
      }
      return;
    }

    if (pinInput.trim() === ADMIN_PIN) {
      setUnlocked(true);
      setPinError('');
      setPinInput('');
      try {
        sessionStorage.setItem('gothichub_admin_unlocked', '1');
      } catch {
        // Ignore
      }
    } else {
      setPinError('Incorrect PIN. Try 1234.');
    }
  };

  const handleLock = () => {
    setUnlocked(false);
    if (isSupabaseConfigured) {
      void signOutAdmin();
      return;
    }
    try {
      sessionStorage.removeItem('gothichub_admin_unlocked');
    } catch {
      // Ignore
    }
  };

  if (!unlocked) {
    return (
      <div className="max-w-md mx-auto px-4 py-16">
        <form
          onSubmit={handleUnlock}
          className="rounded-3xl bg-white/95 border border-[#4A0E17]/15 shadow-[0_14px_34px_rgba(74,14,23,0.1)] p-7 text-center space-y-5"
        >
          <div className="w-12 h-12 rounded-2xl bg-[#4A0E17] text-[#D4A359] flex items-center justify-center mx-auto">
            <Lock className="w-6 h-6" />
          </div>
          <div>
            <h1 className="font-display text-2xl font-bold text-[#2D090E]">
              Gothic Hub Admin
            </h1>
            <p className="text-xs text-[#6F4E52] mt-1">
              {isSupabaseConfigured
                ? 'Sign in with your Supabase Admin account to manage orders & listings.'
                : 'Enter your Admin PIN to manage orders, markup pricing, and listings.'}
            </p>
          </div>
          {isSupabaseConfigured ? (
            <div className="space-y-3 text-left">
              <input
                type="email"
                required
                value={authEmail}
                onChange={(e) => {
                  setAuthEmail(e.target.value);
                  setPinError('');
                }}
                placeholder="Admin email"
                aria-label="Admin email"
                className="w-full h-11 px-4 rounded-xl bg-[#FAF3EB] border border-[#4A0E17]/20 text-sm text-[#2D090E] focus:outline-none focus:ring-2 focus:ring-[#4A0E17]/30"
              />
              <input
                type="password"
                required
                value={authPassword}
                onChange={(e) => {
                  setAuthPassword(e.target.value);
                  setPinError('');
                }}
                placeholder="Password"
                aria-label="Admin password"
                className="w-full h-11 px-4 rounded-xl bg-[#FAF3EB] border border-[#4A0E17]/20 text-sm text-[#2D090E] focus:outline-none focus:ring-2 focus:ring-[#4A0E17]/30"
              />
              {pinError && <p className="text-xs text-red-700 font-medium">{pinError}</p>}
            </div>
          ) : (
            <div>
              <input
                type="password"
                inputMode="numeric"
                value={pinInput}
                onChange={(e) => {
                  setPinInput(e.target.value);
                  setPinError('');
                }}
                placeholder="Enter PIN (default: 1234)"
                aria-label="Admin PIN"
                className="w-full h-11 px-4 rounded-xl bg-[#FAF3EB] border border-[#4A0E17]/20 text-center text-sm font-semibold tracking-widest text-[#2D090E] focus:outline-none focus:ring-2 focus:ring-[#4A0E17]/30"
              />
              {pinError && <p className="text-xs text-red-700 font-medium mt-2">{pinError}</p>}
            </div>
          )}
          <button
            type="submit"
            disabled={authLoading}
            className="w-full h-11 rounded-xl bg-[#4A0E17] hover:bg-[#5C141E] text-[#FAF3EB] text-sm font-bold transition-colors cursor-pointer disabled:opacity-60"
          >
            {authLoading ? 'Signing in...' : isSupabaseConfigured ? 'Sign In' : 'Unlock Dashboard'}
          </button>
        </form>
      </div>
    );
  }

  const totalRevenuePkr = orders.reduce((sum, o) => sum + o.totalPkr, 0);
  const pendingOrdersCount = orders.filter((o) => o.status === 'Pending Confirmation').length;
  const activeListingsCount = liveListings.filter((l) => l.status === 'active').length;
  const featuredListingsCount = liveListings.filter((l) => l.featured && l.status === 'active').length;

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
        `${title.trim()} curated and fulfilled by Gothic Hub.`,
      artworkKey: CATEGORY_ARTWORK_FALLBACK[category],
      customImageUrl,
      featured,
      status: 'active',
      specs: [condition, 'Fulfilled by Gothic Hub', 'Admin Verified'],
      seller: {
        id: 'sel-admin',
        name: 'Gothic Hub Official',
        city,
        department: 'Store Fulfillment',
        memberSince: '2026',
        verified: true,
        rating: 5.0,
        responseTime: 'Instant response',
      },
    };

    onCreateDirectAd(newListing);
    setTitle('');
    setPrice('');
    setDescription('');
    setCustomImageUrl(undefined);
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
              Gothic Hub Admin Dashboard
            </h1>
            <p className="text-xs md:text-sm text-[#E6D4C0] mt-0.5">
              Manage orders, set dropshipping markup prices on pending products, and curate live listings.
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={handleLock}
          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#5C141E] hover:bg-[#6E1A26] border border-[#D4A359]/30 text-xs font-semibold text-[#FAF3EB] self-start md:self-auto cursor-pointer"
        >
          <Lock className="w-3.5 h-3.5 text-[#D4A359]" />
          <span>Lock Admin</span>
        </button>
      </section>

      {/* Overview Stats Cards */}
      <section className="grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-4" aria-label="Store Overview">
        <div className="rounded-2xl bg-white/95 border border-[#4A0E17]/12 p-4 shadow-xs">
          <div className="flex items-center justify-between text-xs text-[#6F4E52]">
            <span>Total Revenue</span>
            <TrendingUp className="w-4 h-4 text-[#4A0E17]" />
          </div>
          <p className="text-xl md:text-2xl font-bold text-[#4A0E17] tabular-nums mt-1">
            {formatPkr(totalRevenuePkr)}
          </p>
          <p className="text-[11px] text-[#6F4E52] mt-0.5">Across {orders.length} orders</p>
        </div>

        <div className="rounded-2xl bg-white/95 border border-[#4A0E17]/12 p-4 shadow-xs">
          <div className="flex items-center justify-between text-xs text-[#6F4E52]">
            <span>Orders</span>
            <Package className="w-4 h-4 text-[#4A0E17]" />
          </div>
          <p className="text-xl md:text-2xl font-bold text-[#2D090E] tabular-nums mt-1">
            {orders.length}
          </p>
          <p className="text-[11px] text-[#6F4E52] mt-0.5">
            {pendingOrdersCount} pending confirmation
          </p>
        </div>

        <div className="rounded-2xl bg-white/95 border border-[#4A0E17]/12 p-4 shadow-xs">
          <div className="flex items-center justify-between text-xs text-[#6F4E52]">
            <span>Active Listings</span>
            <CheckCircle2 className="w-4 h-4 text-[#4A0E17]" />
          </div>
          <p className="text-xl md:text-2xl font-bold text-[#2D090E] tabular-nums mt-1">
            {activeListingsCount}
          </p>
          <p className="text-[11px] text-[#6F4E52] mt-0.5">{featuredListingsCount} featured on Home</p>
        </div>

        <div className="rounded-2xl bg-white/95 border border-[#4A0E17]/12 p-4 shadow-xs">
          <div className="flex items-center justify-between text-xs text-[#6F4E52]">
            <span>Pending Review</span>
            <Clock className="w-4 h-4 text-[#4A0E17]" />
          </div>
          <p className="text-xl md:text-2xl font-bold text-[#4A0E17] tabular-nums mt-1">
            {pendingAds.length}
          </p>
          <p className="text-[11px] text-[#6F4E52] mt-0.5">Awaiting markup &amp; approval</p>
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

          <button
            type="button"
            onClick={() => setActiveSubTab('chats')}
            className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs md:text-sm font-semibold transition-colors cursor-pointer ${
              activeSubTab === 'chats'
                ? 'bg-[#4A0E17] text-[#FAF3EB]'
                : 'text-[#2D090E] hover:bg-[#FAF3EB]/60'
            }`}
          >
            <MessageSquare className="w-4 h-4" />
            <span>Support Chats ({adminChats.length})</span>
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
          {orders.length > 0 && (
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="relative flex-1 max-w-sm">
                <Search className="w-4 h-4 text-[#6F4E52] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="search"
                  value={orderSearch}
                  onChange={(e) => setOrderSearch(e.target.value)}
                  placeholder="Search order #, buyer, or WhatsApp..."
                  className="w-full h-9 pl-9 pr-3 rounded-xl bg-white border border-[#4A0E17]/15 text-xs text-[#2D090E] focus:outline-none focus:ring-2 focus:ring-[#4A0E17]/25"
                />
              </div>

              <div className="flex flex-wrap items-center gap-1.5">
                {(['All', 'Pending Confirmation', 'Confirmed', 'Completed'] as const).map(
                  (status) => (
                    <button
                      key={status}
                      type="button"
                      onClick={() => setOrderStatusFilter(status)}
                      className={`px-3 py-1.5 rounded-lg text-[11px] font-semibold transition-colors cursor-pointer ${
                        orderStatusFilter === status
                          ? 'bg-[#4A0E17] text-[#FAF3EB]'
                          : 'bg-[#EFE0CE]/80 text-[#4A0E17] hover:bg-[#EFE0CE]'
                      }`}
                    >
                      {status}
                    </button>
                  )
                )}
              </div>
            </div>
          )}

          {orders.length === 0 ? (
            <div className="rounded-2xl bg-[#EFE0CE]/55 border border-[#4A0E17]/12 p-10 text-center">
              <p className="font-display text-lg font-bold text-[#4A0E17]">No incoming orders yet</p>
              <p className="text-xs text-[#6F4E52] mt-1">
                Orders placed through Gothic Hub will appear here.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
              {orders
                .filter((order) => {
                  if (orderStatusFilter !== 'All' && order.status !== orderStatusFilter) {
                    return false;
                  }
                  const q = orderSearch.trim().toLowerCase();
                  if (!q) return true;
                  return `${order.orderNumber} ${order.buyerName} ${order.whatsapp}`
                    .toLowerCase()
                    .includes(q);
                })
                .map((order) => {
                const deliverySummary =
                  order.deliveryZone === 'gcu'
                    ? `GCU Meetup: ${order.meetupPoint ?? 'Campus'} (Free)`
                    : `${order.city ?? 'Delivery'}: ${order.deliveryAddress ?? ''} (${formatPkr(
                        order.deliveryFeePkr
                      )})`;

                const msg = [
                  `Assalam-o-Alaikum ${order.buyerName}!`,
                  `Regarding your Gothic Hub Order ${order.orderNumber}:`,
                  ...order.items.map((i) => `- ${i.title} (x${i.quantity})`),
                  `Delivery: ${deliverySummary}`,
                  `Payment: ${order.paymentMethod}`,
                  `Total: ${formatPkr(order.totalPkr)}`,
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
                            {order.departmentRollNo && (
                              <span className="text-xs font-medium text-[#6F4E52]">
                                ({order.departmentRollNo})
                              </span>
                            )}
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

                      {/* Delivery & Payment */}
                      <div className="rounded-xl bg-[#EFE0CE]/55 border border-[#4A0E17]/10 p-3 text-xs space-y-1.5">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <span className="inline-flex items-center gap-1 font-semibold text-[#4A0E17]">
                            <MapPin className="w-3.5 h-3.5 shrink-0" />
                            <span>{deliverySummary}</span>
                          </span>
                          <span className="font-semibold text-[#2D090E] tabular-nums">
                            {order.whatsapp}
                          </span>
                        </div>
                        <div className="flex items-center gap-1.5 text-[11px] text-[#4A0E17] font-semibold">
                          <Banknote className="w-3.5 h-3.5" />
                          <span>Payment: {order.paymentMethod}</span>
                        </div>
                        {order.note && (
                          <p className="text-[11px] text-[#6F4E52]">Note: {order.note}</p>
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
                const supplierCost = ad.costPricePkr ?? ad.pricePkr;
                const draftPriceStr = markupPrices[ad.id] ?? String(ad.pricePkr);
                const sellingPrice = Number(draftPriceStr) || 0;
                const profit = sellingPrice - supplierCost;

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
                        <p className="text-xs text-[#6F4E52] mt-1 line-clamp-2">{ad.description}</p>
                        <p className="text-[11px] font-medium text-[#4A0E17] mt-1.5">
                          Supplier: {ad.sellerName} ({ad.department}) · {ad.whatsapp}
                        </p>
                      </div>
                    </div>

                    {/* Dropshipping Markup Control */}
                    <div className="rounded-xl bg-[#EFE0CE]/60 border border-[#4A0E17]/12 p-3 flex flex-wrap items-center justify-between gap-3 text-xs">
                      <div>
                        <span className="text-[#6F4E52] block text-[11px]">Supplier Cost</span>
                        <span className="font-bold text-[#2D090E] tabular-nums">
                          {formatPkr(supplierCost)}
                        </span>
                      </div>

                      <div className="flex items-center gap-2">
                        <label
                          htmlFor={`markup-${ad.id}`}
                          className="text-[11px] font-semibold text-[#4A0E17]"
                        >
                          Selling Price:
                        </label>
                        <input
                          id={`markup-${ad.id}`}
                          type="number"
                          min={1}
                          value={draftPriceStr}
                          onChange={(e) =>
                            setMarkupPrices((prev) => ({ ...prev, [ad.id]: e.target.value }))
                          }
                          className="w-28 h-8 px-2.5 rounded-lg bg-white border border-[#4A0E17]/20 text-xs font-bold text-[#4A0E17] tabular-nums"
                        />
                      </div>

                      <div className="text-right">
                        <span className="text-[#6F4E52] block text-[11px]">Your Profit</span>
                        <span
                          className={`font-bold tabular-nums ${
                            profit >= 0 ? 'text-emerald-800' : 'text-red-700'
                          }`}
                        >
                          {profit >= 0 ? `+${formatPkr(profit)}` : formatPkr(profit)}
                        </span>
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
                        onClick={() => onApprovePendingAd(ad.id, sellingPrice)}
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

              <div className="flex flex-wrap items-center gap-3">
                <label className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white border border-[#4A0E17]/15 text-xs font-semibold text-[#4A0E17] cursor-pointer hover:bg-[#FAF3EB]">
                  <Upload className="w-3.5 h-3.5" />
                  <span>{uploadingPhoto ? 'Uploading...' : customImageUrl ? 'Change Photo' : 'Upload Product Photo'}</span>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleAdminPhotoUpload}
                    className="hidden"
                  />
                </label>
                {customImageUrl && (
                  <span className="text-[11px] font-medium text-emerald-800">
                    Photo ready
                  </span>
                )}
              </div>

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
            {liveListings.map((item) => {
              const isEditing = editingId === item.id;
              return (
                <div
                  key={item.id}
                  className="rounded-2xl bg-white/95 border border-[#4A0E17]/12 p-4 flex flex-col gap-3 shadow-xs"
                >
                  <div className="flex items-center gap-4">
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
                        {item.costPricePkr !== undefined && (
                          <span className="ml-2 text-[11px] font-medium text-[#6F4E52]">
                            (Cost: {formatPkr(item.costPricePkr)})
                          </span>
                        )}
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
                          onClick={() => {
                            if (isEditing) {
                              setEditingId(null);
                            } else {
                              setEditingId(item.id);
                              setEditTitle(item.title);
                              setEditPrice(String(item.pricePkr));
                              setEditCost(item.costPricePkr !== undefined ? String(item.costPricePkr) : '');
                            }
                          }}
                          className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[#FAF3EB] hover:bg-[#EFE0CE] border border-[#4A0E17]/15 text-[#4A0E17] text-[11px] font-semibold transition-colors cursor-pointer"
                        >
                          <Pencil className="w-3 h-3" />
                          <span>{isEditing ? 'Cancel' : 'Edit'}</span>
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

                  {isEditing && (
                    <form
                      onSubmit={(e) => {
                        e.preventDefault();
                        const nextPrice = Number(editPrice);
                        if (!editTitle.trim() || !nextPrice || nextPrice <= 0) return;
                        onUpdateLiveListing(item.id, {
                          title: editTitle.trim(),
                          pricePkr: Math.round(nextPrice),
                          costPricePkr: editCost ? Math.round(Number(editCost)) : undefined,
                        });
                        setEditingId(null);
                      }}
                      className="pt-3 border-t border-[#EFE0CE] grid grid-cols-1 sm:grid-cols-4 gap-2"
                    >
                      <input
                        type="text"
                        required
                        value={editTitle}
                        onChange={(e) => setEditTitle(e.target.value)}
                        placeholder="Title"
                        className="sm:col-span-2 h-8 px-2.5 rounded-lg bg-[#FAF3EB] border border-[#4A0E17]/15 text-xs"
                      />
                      <input
                        type="number"
                        required
                        min={1}
                        value={editPrice}
                        onChange={(e) => setEditPrice(e.target.value)}
                        placeholder="Sell PKR"
                        className="h-8 px-2.5 rounded-lg bg-[#FAF3EB] border border-[#4A0E17]/15 text-xs tabular-nums"
                      />
                      <div className="flex items-center gap-1.5">
                        <input
                          type="number"
                          min={0}
                          value={editCost}
                          onChange={(e) => setEditCost(e.target.value)}
                          placeholder="Cost"
                          className="w-full h-8 px-2 rounded-lg bg-[#FAF3EB] border border-[#4A0E17]/15 text-xs tabular-nums"
                        />
                        <button
                          type="submit"
                          className="h-8 px-3 rounded-lg bg-[#4A0E17] text-[#FAF3EB] text-[11px] font-bold shrink-0 cursor-pointer"
                        >
                          Save
                        </button>
                      </div>
                    </form>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* TAB 4: Support Chats */}
      {activeSubTab === 'chats' && (
        <div className="space-y-4">
          {adminChats.length === 0 ? (
            <div className="rounded-2xl bg-[#EFE0CE]/55 border border-[#4A0E17]/12 p-10 text-center">
              <p className="font-display text-lg font-bold text-[#4A0E17]">
                No support messages yet
              </p>
              <p className="text-xs text-[#6F4E52] mt-1">
                Buyer inquiries from Gothic Hub Support will appear here.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {adminChats.map((thread) => {
                const draft = replyDrafts[thread.id] ?? '';
                return (
                  <div
                    key={thread.id}
                    className="rounded-2xl bg-white/95 border border-[#4A0E17]/12 p-4 flex flex-col justify-between gap-3 shadow-xs"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2 pb-2 border-b border-[#EFE0CE]">
                        <div>
                          <h3 className="text-sm font-bold text-[#2D090E]">{thread.listingTitle}</h3>
                          <p className="text-[11px] text-[#6F4E52]">
                            {thread.sellerName} · {thread.sellerCity}
                          </p>
                        </div>
                        <span className="text-xs font-bold text-[#4A0E17] tabular-nums">
                          {formatPkr(thread.listingPricePkr)}
                        </span>
                      </div>

                      <div className="mt-3 space-y-2 max-h-48 overflow-y-auto pr-1">
                        {thread.messages.map((m) => (
                          <div
                            key={m.id}
                            className={`text-xs px-3 py-2 rounded-xl ${
                              m.sender === 'seller'
                                ? 'bg-[#4A0E17] text-[#FAF3EB] ml-6'
                                : 'bg-[#EFE0CE]/80 text-[#2D090E] mr-6'
                            }`}
                          >
                            <p>{m.text}</p>
                            <span className="text-[10px] opacity-70 block mt-0.5">{m.timestamp}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <form
                      onSubmit={(e) => {
                        e.preventDefault();
                        if (!draft.trim() || !onAdminReplyChat) return;
                        onAdminReplyChat(thread.id, draft.trim());
                        setReplyDrafts((prev) => ({ ...prev, [thread.id]: '' }));
                      }}
                      className="flex items-center gap-2 pt-2 border-t border-[#EFE0CE]"
                    >
                      <input
                        type="text"
                        value={draft}
                        onChange={(e) =>
                          setReplyDrafts((prev) => ({ ...prev, [thread.id]: e.target.value }))
                        }
                        placeholder="Reply as Gothic Hub Support..."
                        className="flex-1 h-9 px-3 rounded-xl bg-[#FAF3EB] border border-[#4A0E17]/15 text-xs"
                      />
                      <button
                        type="submit"
                        className="h-9 px-3 rounded-xl bg-[#4A0E17] text-[#FAF3EB] text-xs font-bold inline-flex items-center gap-1 cursor-pointer"
                      >
                        <Send className="w-3.5 h-3.5" />
                        <span>Send</span>
                      </button>
                    </form>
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
