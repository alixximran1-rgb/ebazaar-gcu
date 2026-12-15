import React, { Suspense, useEffect, useRef, useState } from 'react';
import { Analytics } from '@vercel/analytics/react';
import type {
  CartItem,
  CategoryId,
  ChatThread,
  Listing,
  NotificationItem,
  OrderRecord,
  PendingAd,
  TabId,
  UserProfile,
} from './types';
import {
  INITIAL_CHATS,
  INITIAL_LISTINGS,
  INITIAL_NOTIFICATIONS,
  INITIAL_ORDERS,
  INITIAL_PENDING_ADS,
} from './data/marketplaceData';
import {
  createChatThreadDb,
  createListingDb,
  deleteListingDb,
  deletePendingAdDb,
  fetchBuyerChatsDb,
  fetchPublicListings,
  fetchUserOrdersDb,
  fetchUserProfileDb,
  getUserSession,
  insertChatMessageDb,
  insertOrderDb,
  insertPendingAdDb,
  isSupabaseConfigured,
  supabase,
  updateListingDb,
  updateOrderStatusDb,
  upsertUserProfileDb,
} from './lib/supabase';
import { Header } from './components/Header';
import { BottomNav } from './components/BottomNav';
import { Footer } from './components/Footer';
import { HomeView } from './components/HomeView';
import { BrowseView } from './components/BrowseView';
import { SellView } from './components/SellView';
import { ChatView } from './components/ChatView';
import { ProfileView } from './components/ProfileView';
import { AboutView } from './components/AboutView';
import { TermsView } from './components/TermsView';
const AdminDashboardView = React.lazy(() =>
  import('./components/AdminDashboardView').then((m) => ({
    default: m.AdminDashboardView,
  }))
);
import { ListingDetailModal } from './components/ListingDetailModal';
import { CartDrawer } from './components/CartDrawer';
import { TrustModal } from './components/TrustModal';

function readStored<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

function isAdminPath(): boolean {
  if (typeof window === 'undefined') return false;
  return window.location.pathname.replace(/\/+$/, '').endsWith('/admin');
}

export default function App() {
  const [activeTab, setActiveTab] = useState<TabId>(() =>
    isAdminPath() ? 'admin' : 'home'
  );

  const [listings, setListings] = useState<Listing[]>(() =>
    isSupabaseConfigured ? [] : readStored('gothichub_listings_v2', INITIAL_LISTINGS)
  );
  const [pendingAds, setPendingAds] = useState<PendingAd[]>(() =>
    isSupabaseConfigured ? [] : readStored('ebazar_pending_ads_v1', INITIAL_PENDING_ADS)
  );
  const [cartItems, setCartItems] = useState<CartItem[]>(() =>
    readStored('ebazar_cart_v1', [])
  );
  const [savedIds, setSavedIds] = useState<string[]>(() =>
    readStored('ebazar_saved_v1', ['gh-101', 'gh-102'])
  );
  const [chats, setChats] = useState<ChatThread[]>(() =>
    isSupabaseConfigured ? [] : readStored('gothichub_chats_v1', INITIAL_CHATS)
  );
  const [orders, setOrders] = useState<OrderRecord[]>(() =>
    isSupabaseConfigured ? [] : readStored('gothichub_orders_v1', INITIAL_ORDERS)
  );
  const [notifications, setNotifications] = useState<NotificationItem[]>(
    INITIAL_NOTIFICATIONS
  );

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<CategoryId | 'all'>('all');
  const [activeThreadId, setActiveThreadId] = useState<string | null>(
    INITIAL_CHATS[0]?.id ?? null
  );
  const [profileSection, setProfileSection] = useState<'wishlist' | 'ads' | 'orders'>(
    'wishlist'
  );

  const [adminChats, setAdminChats] = useState<ChatThread[]>([]);
  const [userProfile, setUserProfile] = useState<UserProfile | null>(null);
  const [detailListing, setDetailListing] = useState<Listing | null>(null);
  const [cartOpen, setCartOpen] = useState(false);
  const [trustModalOpen, setTrustModalOpen] = useState(false);
  const [cartToast, setCartToast] = useState<string | null>(null);
  const toastTimerRef = useRef<number | null>(null);
  const adminSyncedRef = useRef(false);

  useEffect(() => {
    const handlePopState = () => {
      if (isAdminPath()) {
        setActiveTab('admin');
      } else if (activeTab === 'admin') {
        setActiveTab('home');
      }
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, [activeTab]);

  useEffect(() => {
    try {
      localStorage.setItem('gothichub_listings_v2', JSON.stringify(listings));
    } catch {
      // Ignore storage quota errors
    }
  }, [listings]);

  useEffect(() => {
    if (!isSupabaseConfigured) return;
    let cancelled = false;

    const syncFromDb = () => {
      if (adminSyncedRef.current) return;
      fetchPublicListings().then((remote) => {
        if (!cancelled && remote !== null && !adminSyncedRef.current) {
          setListings(remote);
        }
      });
    };

    syncFromDb();

    fetchBuyerChatsDb().then((remoteChats) => {
      if (!cancelled && remoteChats !== null) {
        setChats(remoteChats);
        setActiveThreadId(remoteChats[0]?.id ?? null);
      }
    });

    getUserSession().then(async (session) => {
      if (cancelled || !session?.user) return;
      const profile = await fetchUserProfileDb(
        session.user.id,
        session.user.email ?? ''
      );
      if (cancelled) return;
      setUserProfile(profile);
      if (profile.savedIds.length > 0) setSavedIds(profile.savedIds);
      if (profile.cartItems.length > 0) setCartItems(profile.cartItems);
      const userOrders = await fetchUserOrdersDb(session.user.id);
      if (!cancelled && userOrders && !adminSyncedRef.current) {
        setOrders(userOrders);
      }
    });

    window.addEventListener('focus', syncFromDb);

    const channel = supabase
      ?.channel('public-listings-sync')
      .on(
        'postgres_changes',
        { event: '*', schema: 'public', table: 'listings' },
        () => {
          if (!adminSyncedRef.current) {
            syncFromDb();
          }
        }
      )
      .subscribe();

    return () => {
      cancelled = true;
      window.removeEventListener('focus', syncFromDb);
      if (channel && supabase) {
        void supabase.removeChannel(channel);
      }
    };
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem('ebazar_pending_ads_v1', JSON.stringify(pendingAds));
    } catch {
      // Ignore storage quota errors
    }
  }, [pendingAds]);

  useEffect(() => {
    try {
      localStorage.setItem('ebazar_cart_v1', JSON.stringify(cartItems));
    } catch {
      // Ignore storage quota errors
    }
  }, [cartItems]);

  useEffect(() => {
    try {
      localStorage.setItem('ebazar_saved_v1', JSON.stringify(savedIds));
    } catch {
      // Ignore storage quota errors
    }
  }, [savedIds]);

  useEffect(() => {
    try {
      localStorage.setItem('gothichub_chats_v1', JSON.stringify(chats));
    } catch {
      // Ignore storage quota errors
    }
  }, [chats]);

  useEffect(() => {
    try {
      localStorage.setItem('gothichub_orders_v1', JSON.stringify(orders));
    } catch {
      // Ignore storage quota errors
    }
  }, [orders]);

  useEffect(() => {
    if (!isSupabaseConfigured || !userProfile) return;
    const updated: UserProfile = {
      ...userProfile,
      savedIds,
      cartItems,
    };
    void upsertUserProfileDb(updated);
  }, [savedIds, cartItems, userProfile?.userId]);
  const unreadChatCount = chats.reduce((sum, thread) => sum + thread.unreadCount, 0);
  const cartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  const handleNavigate = (tab: TabId) => {
    setActiveTab(tab);
    const base = import.meta.env.BASE_URL.replace(/\/+$/, '');
    const targetPath = tab === 'admin' ? `${base}/admin` : base || '/';
    if (window.location.pathname !== targetPath) {
      window.history.pushState({}, '', targetPath);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectCategoryFromHome = (cat: CategoryId | 'all') => {
    setSelectedCategory(cat);
    handleNavigate('browse');
  };

  const handleSearchSubmit = (q: string) => {
    setSearchQuery(q);
    handleNavigate('browse');
  };

  const handleToggleSave = (listingId: string) => {
    setSavedIds((prev) =>
      prev.includes(listingId)
        ? prev.filter((id) => id !== listingId)
        : [...prev, listingId]
    );
  };

  const handleAddToCart = (listing: Listing) => {
    if (listing.status === 'sold') return;
    setCartItems((prev) => {
      const existing = prev.find((item) => item.listing.id === listing.id);
      if (existing) {
        return prev.map((item) =>
          item.listing.id === listing.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...prev, { listing, quantity: 1 }];
    });
    setCartToast(listing.title);
    if (toastTimerRef.current) {
      window.clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = window.setTimeout(() => {
      setCartToast(null);
    }, 3200);
  };

  const handleUpdateCartQty = (listingId: string, delta: number) => {
    setCartItems((prev) =>
      prev
        .map((item) =>
          item.listing.id === listingId
            ? { ...item, quantity: item.quantity + delta }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const handleRemoveCartItem = (listingId: string) => {
    setCartItems((prev) => prev.filter((item) => item.listing.id !== listingId));
  };

  const handlePlaceOrder = (order: OrderRecord) => {
    setOrders((prev) => [order, ...prev]);
    setCartItems([]);
    void insertOrderDb(order).then((saved) => {
      if (saved) {
        setOrders((prev) => prev.map((o) => (o.id === order.id ? saved : o)));
      }
    });
  };

  const handleSubmitPendingAd = (ad: PendingAd) => {
    setPendingAds((prev) => [ad, ...prev]);
    void insertPendingAdDb(ad).then((saved) => {
      if (saved) {
        setPendingAds((prev) => prev.map((a) => (a.id === ad.id ? saved : a)));
      }
    });
  };

  const handleApprovePendingAd = (adId: string, finalPricePkr?: number) => {
    const target = pendingAds.find((ad) => ad.id === adId);
    if (!target) return;

    const sellingPrice = finalPricePkr && finalPricePkr > 0 ? Math.round(finalPricePkr) : target.pricePkr;

    const approvedListing: Listing = {
      id: `gh-live-${Date.now()}`,
      title: target.title,
      pricePkr: sellingPrice,
      costPricePkr: target.costPricePkr ?? target.pricePkr,
      negotiable: false,
      category: target.category,
      condition: target.condition,
      city: 'Lahore',
      neighborhood: target.department,
      postedAt: 'Just now',
      description: target.description,
      artworkKey: target.artworkKey,
      customImageUrl: target.customImageUrl ?? target.imageUrls?.[0],
      imageUrls: target.imageUrls,
      featured: false,
      status: 'active',
      isUserOwned: true,
      specs: [target.condition, 'Fulfilled by Gothic Hub', 'Admin Approved'],
      seller: {
        id: `sel-${Date.now()}`,
        name: 'Gothic Hub',
        city: 'Lahore',
        department: target.department,
        whatsapp: target.whatsapp,
        memberSince: '2026',
        verified: true,
        rating: 4.9,
        responseTime: 'Typically replies in 10 mins',
      },
    };

    setListings((prev) => [approvedListing, ...prev]);
    setPendingAds((prev) => prev.filter((ad) => ad.id !== adId));
    void (async () => {
      const created = await createListingDb(approvedListing);
      if (created) {
        setListings((prev) =>
          prev.map((item) => (item.id === approvedListing.id ? created : item))
        );
      }
      await deletePendingAdDb(adId);
    })();
  };

  const handleRejectPendingAd = (adId: string) => {
    setPendingAds((prev) => prev.filter((ad) => ad.id !== adId));
    void deletePendingAdDb(adId);
  };

  const handleToggleFeatured = (listingId: string) => {
    const target = listings.find((l) => l.id === listingId);
    if (!target) return;
    const nextFeatured = !target.featured;
    setListings((prev) =>
      prev.map((item) =>
        item.id === listingId ? { ...item, featured: nextFeatured } : item
      )
    );
    if (isSupabaseConfigured) {
      void updateListingDb(listingId, { featured: nextFeatured }).then((ok) => {
        if (!ok) {
          setListings((prev) =>
            prev.map((item) =>
              item.id === listingId ? { ...item, featured: target.featured } : item
            )
          );
          alert('Could not update listing in database. Please sign in to Admin again.');
        }
      });
    }
  };

  const handleToggleListingStatus = (listingId: string) => {
    const target = listings.find((l) => l.id === listingId);
    if (!target) return;
    const nextStatus = target.status === 'active' ? 'sold' : 'active';
    setListings((prev) =>
      prev.map((item) =>
        item.id === listingId ? { ...item, status: nextStatus } : item
      )
    );
    if (isSupabaseConfigured) {
      void updateListingDb(listingId, { status: nextStatus }).then((ok) => {
        if (!ok) {
          setListings((prev) =>
            prev.map((item) =>
              item.id === listingId ? { ...item, status: target.status } : item
            )
          );
          alert('Could not update status in database. Please sign in to Admin again.');
        }
      });
    }
  };

  const handleUpdateLiveListing = (
    listingId: string,
    updates: Partial<Pick<Listing, 'title' | 'pricePkr' | 'costPricePkr'>>
  ) => {
    const previous = listings.find((l) => l.id === listingId);
    setListings((prev) =>
      prev.map((item) => (item.id === listingId ? { ...item, ...updates } : item))
    );
    if (isSupabaseConfigured) {
      void updateListingDb(listingId, {
        title: updates.title,
        pricePkr: updates.pricePkr,
        costPricePkr: updates.costPricePkr ?? null,
      }).then((ok) => {
        if (!ok && previous) {
          setListings((prev) =>
            prev.map((item) => (item.id === listingId ? previous : item))
          );
          alert('Could not save changes to database. Please sign in to Admin again.');
        }
      });
    }
  };

  const handleDeleteListing = (listingId: string) => {
    const previous = listings;
    setListings((prev) => prev.filter((item) => item.id !== listingId));
    setSavedIds((prev) => prev.filter((id) => id !== listingId));
    setCartItems((prev) => prev.filter((item) => item.listing.id !== listingId));
    if (isSupabaseConfigured) {
      void deleteListingDb(listingId).then((ok) => {
        if (!ok) {
          setListings(previous);
          alert('Could not delete from database. Please sign in to Admin at /admin first.');
        }
      });
    }
  };

  const handleSelectThread = (threadId: string) => {
    setActiveThreadId(threadId);
    setChats((prev) =>
      prev.map((t) => (t.id === threadId ? { ...t, unreadCount: 0 } : t))
    );
  };

  const handleChatWithSeller = (listing: Listing) => {
    setDetailListing(null);
    const existing = chats.find((t) => t.listingId === listing.id);
    if (existing) {
      handleSelectThread(existing.id);
      handleNavigate('chat');
      return;
    }

    const initialText = `Assalam-o-Alaikum! Thanks for asking about ${listing.title}. Free delivery in GCU & radius, Rs. 100 in Lahore, and Rs. 300 across Pakistan via COD or Bank Transfer.`;
    const newThread: ChatThread = {
      id: `chat-${Date.now()}`,
      listingId: listing.id,
      listingTitle: listing.title,
      listingPricePkr: listing.pricePkr,
      listingArtworkKey: listing.artworkKey,
      listingCustomImageUrl: listing.customImageUrl,
      sellerName: 'Gothic Hub Support',
      sellerCity: 'Student-Run Store Support',
      sellerVerified: true,
      unreadCount: 0,
      messages: [
        {
          id: `msg-${Date.now()}`,
          sender: 'seller',
          text: initialText,
          timestamp: 'Just now',
        },
      ],
    };

    setChats((prev) => [newThread, ...prev]);
    setActiveThreadId(newThread.id);
    handleNavigate('chat');

    void createChatThreadDb(listing, initialText).then((saved) => {
      if (saved) {
        setChats((prev) => prev.map((t) => (t.id === newThread.id ? saved : t)));
        setActiveThreadId((curr) => (curr === newThread.id ? saved.id : curr));
      }
    });
  };

  const handleSendMessage = (threadId: string, text: string) => {
    const now = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    setChats((prev) =>
      prev.map((thread) =>
        thread.id === threadId
          ? {
              ...thread,
              unreadCount: 0,
              messages: [
                ...thread.messages,
                {
                  id: `m-${Date.now()}`,
                  sender: 'me',
                  text,
                  timestamp: now,
                },
              ],
            }
          : thread
      )
    );
    void insertChatMessageDb(threadId, 'me', text);

    if (isSupabaseConfigured) {
      return;
    }

    window.setTimeout(() => {
      const replyTime = new Date().toLocaleTimeString([], {
        hour: '2-digit',
        minute: '2-digit',
      });
      const lower = text.toLowerCase();
      let reply =
        'Yes, it is in stock! Free delivery in GCU & radius, Rs. 100 in Lahore, or Rs. 300 nationwide.';
      if (lower.includes('bank') || lower.includes('transfer') || lower.includes('pay')) {
        reply =
          'We accept Cash on Delivery (COD) and Bank Transfer. Select Bank Transfer at checkout and our team will send account details on WhatsApp.';
      } else if (lower.includes('gcu') || lower.includes('free') || lower.includes('delivery')) {
        reply =
          'Orders inside GCU Lahore & its radius get Free delivery! Add to cart and choose your campus meetup point at checkout.';
      }

      setChats((prev) =>
        prev.map((thread) =>
          thread.id === threadId
            ? {
                ...thread,
                messages: [
                  ...thread.messages,
                  {
                    id: `m-rep-${Date.now()}`,
                    sender: 'seller',
                    text: reply,
                    timestamp: replyTime,
                  },
                ],
              }
            : thread
        )
      );
    }, 750);
  };

  const handleUpdateOrderStatus = (orderId: string, status: OrderRecord['status']) => {
    setOrders((prev) =>
      prev.map((order) => (order.id === orderId ? { ...order, status } : order))
    );
    void updateOrderStatusDb(orderId, status);
  };

  const handleMarkAllNotificationsRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
  };

  const handleNotificationClick = (item: NotificationItem) => {
    setNotifications((prev) =>
      prev.map((n) => (n.id === item.id ? { ...n, read: true } : n))
    );
    if (item.listingId) {
      const found = listings.find((l) => l.id === item.listingId);
      if (found) {
        setDetailListing(found);
        return;
      }
    }
    if (item.targetTab) {
      handleNavigate(item.targetTab);
    }
  };

  const detailCartQty = detailListing
    ? cartItems.find((c) => c.listing.id === detailListing.id)?.quantity ?? 0
    : 0;

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF3EB] text-[#2D090E]">
      <Header
        activeTab={activeTab}
        onNavigate={handleNavigate}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        onSearchSubmit={handleSearchSubmit}
        cartCount={cartCount}
        onOpenCart={() => setCartOpen(true)}
        unreadChatCount={unreadChatCount}
        notifications={notifications}
        onMarkAllRead={handleMarkAllNotificationsRead}
        onNotificationClick={handleNotificationClick}
        onOpenTrustModal={() => setTrustModalOpen(true)}
      />

      <main className="flex-1">
        {activeTab === 'home' && (
          <HomeView
            listings={listings}
            savedIds={savedIds}
            cartItems={cartItems}
            searchQuery={searchQuery}
            onSearchChange={setSearchQuery}
            onSearchSubmit={handleSearchSubmit}
            onSelectCategory={handleSelectCategoryFromHome}
            onExploreAll={() => {
              setSelectedCategory('all');
              handleNavigate('browse');
            }}
            onPostAd={() => handleNavigate('sell')}
            onToggleSave={handleToggleSave}
            onSelectListing={setDetailListing}
            onAddToCart={handleAddToCart}
            onOpenTrustModal={() => setTrustModalOpen(true)}
          />
        )}

        {activeTab === 'browse' && (
          <BrowseView
            listings={listings}
            savedIds={savedIds}
            cartItems={cartItems}
            searchQuery={searchQuery}
            onSearchChange={setSearchQuery}
            selectedCategory={selectedCategory}
            onCategoryChange={setSelectedCategory}
            onToggleSave={handleToggleSave}
            onSelectListing={setDetailListing}
            onAddToCart={handleAddToCart}
          />
        )}

        {activeTab === 'sell' && (
          <SellView
            onSubmitPendingAd={handleSubmitPendingAd}
            onBrowseMarketplace={() => handleNavigate('browse')}
          />
        )}

        {activeTab === 'chat' && (
          <ChatView
            threads={chats}
            activeThreadId={activeThreadId}
            onSelectThread={handleSelectThread}
            onSendMessage={handleSendMessage}
            listings={listings}
            onOpenListing={setDetailListing}
          />
        )}

        {activeTab === 'profile' && (
          <ProfileView
            listings={listings}
            pendingAds={pendingAds}
            savedIds={savedIds}
            cartItems={cartItems}
            orders={orders}
            userProfile={userProfile}
            onUserAuthChange={(profile) => {
              setUserProfile(profile);
              if (profile) {
                if (profile.savedIds.length > 0) setSavedIds(profile.savedIds);
                if (profile.cartItems.length > 0) setCartItems(profile.cartItems);
                void fetchUserOrdersDb(profile.userId).then((userOrders) => {
                  if (userOrders) setOrders(userOrders);
                });
              } else {
                setOrders([]);
              }
            }}
            initialSection={profileSection}
            onToggleSave={handleToggleSave}
            onSelectListing={setDetailListing}
            onAddToCart={handleAddToCart}
            onToggleListingStatus={handleToggleListingStatus}
            onDeleteListing={handleDeleteListing}
            onGoToBrowse={() => handleNavigate('browse')}
            onGoToSell={() => handleNavigate('sell')}
          />
        )}

        {activeTab === 'about' && <AboutView onNavigate={handleNavigate} />}

        {activeTab === 'terms' && <TermsView onNavigate={handleNavigate} />}

        {activeTab === 'admin' && (
          <Suspense
            fallback={
              <div className="max-w-7xl mx-auto px-4 py-16 text-center text-sm text-[#6F4E52]">
                Loading Admin Dashboard...
              </div>
            }
          >
            <AdminDashboardView
              orders={orders}
              pendingAds={pendingAds}
              liveListings={listings}
              onUpdateOrderStatus={handleUpdateOrderStatus}
              onApprovePendingAd={handleApprovePendingAd}
              onRejectPendingAd={handleRejectPendingAd}
              onCreateDirectAd={(newListing) => {
                setListings((prev) => [newListing, ...prev]);
                void createListingDb(newListing).then((created) => {
                  if (created) {
                    setListings((prev) =>
                      prev.map((item) => (item.id === newListing.id ? created : item))
                    );
                  }
                });
              }}
              onSyncAdminData={(data) => {
                adminSyncedRef.current = true;
                setListings(data.listings);
                setPendingAds(data.pendingAds);
                setOrders(data.orders);
                setAdminChats(data.chats);
              }}
              adminChats={adminChats}
              onAdminReplyChat={(threadId, replyText) => {
                const now = new Date().toLocaleTimeString([], {
                  hour: '2-digit',
                  minute: '2-digit',
                });
                setAdminChats((prev) =>
                  prev.map((t) =>
                    t.id === threadId
                      ? {
                          ...t,
                          messages: [
                            ...t.messages,
                            {
                              id: `adm-msg-${Date.now()}`,
                              sender: 'seller',
                              text: replyText,
                              timestamp: now,
                            },
                          ],
                        }
                      : t
                  )
                );
                void insertChatMessageDb(threadId, 'seller', replyText);
              }}
              onToggleFeatured={handleToggleFeatured}
              onToggleStatus={handleToggleListingStatus}
              onUpdateLiveListing={handleUpdateLiveListing}
              onDeleteLiveAd={handleDeleteListing}
            />
          </Suspense>
        )}
      </main>

      <Footer
        onNavigate={handleNavigate}
        onOpenTrustModal={() => setTrustModalOpen(true)}
      />

      <BottomNav
        activeTab={activeTab}
        onNavigate={handleNavigate}
        unreadChatCount={unreadChatCount}
      />

      <ListingDetailModal
        listing={detailListing}
        isSaved={detailListing ? savedIds.includes(detailListing.id) : false}
        cartQuantity={detailCartQty}
        onClose={() => setDetailListing(null)}
        onToggleSave={handleToggleSave}
        onChatWithSeller={handleChatWithSeller}
        onAddToCart={handleAddToCart}
        onOpenCart={() => setCartOpen(true)}
      />

      <CartDrawer
        open={cartOpen}
        cartItems={cartItems}
        onClose={() => setCartOpen(false)}
        onUpdateQty={handleUpdateCartQty}
        onRemoveItem={handleRemoveCartItem}
        onPlaceOrder={handlePlaceOrder}
        onViewOrders={() => {
          setProfileSection('orders');
          handleNavigate('profile');
        }}
      />

      <TrustModal
        open={trustModalOpen}
        onClose={() => setTrustModalOpen(false)}
      />

      <Analytics />

      {cartToast && !cartOpen && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-20 md:bottom-6 left-1/2 -translate-x-1/2 z-40 w-[calc(100%-2rem)] max-w-sm rounded-2xl bg-[#4A0E17] text-[#FAF3EB] border border-[#D4A359]/40 shadow-xl px-4 py-3 flex items-center justify-between gap-3"
        >
          <span className="text-xs font-medium truncate">
            Added <strong className="text-[#D4A359]">{cartToast}</strong> to cart
          </span>
          <button
            type="button"
            onClick={() => {
              setCartToast(null);
              setCartOpen(true);
            }}
            className="px-3 py-1.5 rounded-lg bg-[#D4A359] hover:bg-[#C49144] text-[#2D090E] text-[11px] font-bold shrink-0 cursor-pointer"
          >
            View Cart
          </button>
        </div>
      )}
    </div>
  );
}
