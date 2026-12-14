import React, { useState } from 'react';
import {
  Bell,
  CheckCheck,
  Menu,
  Plus,
  Search,
  ShieldCheck,
  ShoppingCart,
  X,
} from 'lucide-react';
import type { NotificationItem, TabId } from '../types';
import { GOTHIC_HUB_EMBLEM } from './Artwork';

interface HeaderProps {
  activeTab: TabId;
  onNavigate: (tab: TabId) => void;
  searchQuery: string;
  onSearchChange: (q: string) => void;
  onSearchSubmit: (q: string) => void;
  cartCount: number;
  onOpenCart: () => void;
  unreadChatCount: number;
  notifications: NotificationItem[];
  onMarkAllRead: () => void;
  onNotificationClick: (item: NotificationItem) => void;
  onOpenTrustModal: () => void;
}

export function Header({
  activeTab,
  onNavigate,
  searchQuery,
  onSearchChange,
  onSearchSubmit,
  cartCount,
  onOpenCart,
  unreadChatCount,
  notifications,
  onMarkAllRead,
  onNotificationClick,
  onOpenTrustModal,
}: HeaderProps) {
  const [notifOpen, setNotifOpen] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);

  const unreadNotifs = notifications.filter((n) => !n.read).length;

  const navItems: { id: TabId; label: string }[] = [
    { id: 'browse', label: 'Browse' },
    { id: 'chat', label: 'Support' },
    { id: 'profile', label: 'Profile' },
    { id: 'about', label: 'About' },
  ];

  return (
    <>
      <header className="sticky top-0 z-30 bg-[#FAF3EB]/95 backdrop-blur-md border-b border-[#4A0E17]/12 shadow-[0_2px_12px_rgba(74,14,23,0.04)]">
        <div className="max-w-7xl mx-auto px-3.5 sm:px-4 md:px-8 h-[60px] md:h-[74px] flex items-center justify-between gap-2 md:gap-6">
          {/* Left: Seamless Gothic Hub Emblem + Crisp Typography */}
          <button
            type="button"
            onClick={() => onNavigate('home')}
            className="flex items-center gap-2 text-left whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#4A0E17] rounded-lg"
          >
            <img
              src={GOTHIC_HUB_EMBLEM}
              alt="Gothic Hub Clock Tower Emblem"
              className="h-9 md:h-12 w-auto object-contain shrink-0"
            />
            <div className="flex flex-col leading-none">
              <div className="flex items-baseline gap-1">
                <span className="font-display text-xl md:text-2xl font-bold tracking-tight text-[#4A0E17]">
                  Gothic
                </span>
                <span className="font-display text-xl md:text-2xl font-bold tracking-tight text-[#B88435]">
                  Hub
                </span>
              </div>
              <span className="text-[8px] md:text-[10px] font-semibold text-[#6F4E52] tracking-[0.16em] uppercase mt-0.5">
                Buy · Sell · Connect
              </span>
            </div>
          </button>

          {/* Center (Desktop): Integrated Pill Search Bar */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              onSearchSubmit(searchQuery);
            }}
            className="hidden md:flex flex-1 max-w-md lg:max-w-lg items-center relative"
          >
            <Search
              className="w-4 h-4 text-[#6F4E52] absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none"
              strokeWidth={2}
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="Search for anything..."
              aria-label="Search for anything"
              className="w-full h-11 pl-10 pr-24 rounded-full bg-[#EFE0CE]/75 border border-[#4A0E17]/12 text-sm text-[#2D090E] placeholder:text-[#7D5C60] focus:outline-none focus:ring-2 focus:ring-[#4A0E17]/25 focus:bg-white transition-colors"
            />
            <button
              type="submit"
              className="absolute right-1.5 top-1/2 -translate-y-1/2 h-8 px-4 rounded-full bg-[#4A0E17] hover:bg-[#5C141E] text-[#FAF3EB] text-xs font-semibold inline-flex items-center gap-1.5 transition-colors cursor-pointer"
            >
              <span>Search</span>
            </button>
          </form>

          {/* Right (Desktop): Browse, Chat, Profile + Cart Icon + Post Ad CTA */}
          <div className="hidden md:flex items-center gap-5 shrink-0">
            <nav className="flex items-center gap-5" aria-label="Primary Navigation">
              {navItems.map((item) => {
                const isActive = activeTab === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => onNavigate(item.id)}
                    className={`relative py-1.5 text-sm font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                      isActive
                        ? 'text-[#4A0E17] font-semibold'
                        : 'text-[#6F4E52] hover:text-[#4A0E17]'
                    }`}
                  >
                    <span>{item.label}</span>
                    {item.id === 'chat' && unreadChatCount > 0 && (
                      <span className="ml-1 text-xs font-bold text-[#4A0E17] tabular-nums">
                        ({unreadChatCount})
                      </span>
                    )}
                    {isActive && (
                      <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#4A0E17] rounded-full" />
                    )}
                  </button>
                );
              })}
            </nav>

            {/* Cart Button with Count Badge */}
            <button
              type="button"
              aria-label={`Open shopping cart with ${cartCount} items`}
              onClick={onOpenCart}
              className="relative w-10 h-10 rounded-full bg-[#EFE0CE]/80 hover:bg-[#EFE0CE] border border-[#4A0E17]/15 flex items-center justify-center text-[#4A0E17] transition-colors cursor-pointer shrink-0"
            >
              <ShoppingCart className="w-4.5 h-4.5" strokeWidth={2} />
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 min-w-[19px] h-[19px] px-1 rounded-full bg-[#4A0E17] text-[#D4A359] text-[10px] font-bold flex items-center justify-center tabular-nums shadow-xs">
                  {cartCount}
                </span>
              )}
            </button>

            <button
              type="button"
              onClick={() => onNavigate('sell')}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full bg-[#4A0E17] hover:bg-[#5C141E] text-[#FAF3EB] text-sm font-semibold shadow-xs transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Plus className="w-4 h-4 text-[#D4A359]" strokeWidth={2.5} />
              <span>Post Ad</span>
            </button>
          </div>

          {/* Right (Mobile): Cart + Bell + Menu */}
          <div className="relative md:hidden flex items-center gap-2 shrink-0">
            <button
              type="button"
              aria-label={`Open shopping cart with ${cartCount} items`}
              onClick={onOpenCart}
              className="relative w-10 h-10 rounded-full bg-[#FAF3EB] border border-[#4A0E17]/15 flex items-center justify-center text-[#4A0E17] hover:bg-[#EFE0CE] transition-colors cursor-pointer"
            >
              <ShoppingCart className="w-4.5 h-4.5" strokeWidth={1.9} />
              {cartCount > 0 && (
                <span className="absolute -top-0.5 -right-0.5 min-w-[18px] h-[18px] px-1 rounded-full bg-[#4A0E17] text-[#D4A359] text-[10px] font-bold flex items-center justify-center tabular-nums">
                  {cartCount}
                </span>
              )}
            </button>

            <button
              type="button"
              aria-label="Notifications"
              onClick={() => setNotifOpen((prev) => !prev)}
              className="relative w-10 h-10 rounded-full bg-[#FAF3EB] border border-[#4A0E17]/15 flex items-center justify-center text-[#4A0E17] hover:bg-[#EFE0CE] transition-colors cursor-pointer"
            >
              <Bell className="w-5 h-5" strokeWidth={1.8} />
              {unreadNotifs > 0 && (
                <span className="absolute -top-0.5 -right-0.5 min-w-[18px] h-[18px] px-1 rounded-full bg-[#7A1422] text-white text-[10px] font-bold flex items-center justify-center tabular-nums">
                  {unreadNotifs}
                </span>
              )}
            </button>

            <button
              type="button"
              aria-label="Open menu"
              onClick={() => setDrawerOpen(true)}
              className="w-10 h-10 rounded-full bg-[#4A0E17] text-[#FAF3EB] flex items-center justify-center hover:bg-[#5C141E] transition-colors cursor-pointer"
            >
              <Menu className="w-5 h-5" strokeWidth={2} />
            </button>
          </div>
        </div>

        {/* Mobile Search Bar (Single unified search bar across the app) */}
        <div className="md:hidden px-4 pb-3">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              onSearchSubmit(searchQuery);
            }}
            className="relative"
          >
            <Search
              className="w-4 h-4 text-[#4A0E17] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
              strokeWidth={2}
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="Search Gothic Hub..."
              aria-label="Search Gothic Hub"
              className="w-full h-10 pl-10 pr-20 rounded-full bg-[#EFE0CE]/75 border border-[#4A0E17]/12 text-sm text-[#2D090E] placeholder:text-[#7D5C60] focus:outline-none focus:ring-2 focus:ring-[#4A0E17]/25 focus:bg-white transition-colors"
            />
            <button
              type="submit"
              className="absolute right-1 top-1/2 -translate-y-1/2 h-8 px-3.5 rounded-full bg-[#4A0E17] text-[#FAF3EB] text-xs font-semibold cursor-pointer"
            >
              Search
            </button>
          </form>
        </div>

        {/* Mobile Notifications Popover */}
        {notifOpen && (
          <div className="md:hidden absolute right-4 top-16 w-80 max-w-[calc(100vw-2rem)] rounded-2xl bg-[#FAF3EB] border border-[#4A0E17]/15 shadow-xl p-4 z-50">
            <div className="flex items-center justify-between pb-2.5 border-b border-[#EAD9C7]">
              <h3 className="font-display text-base font-bold text-[#4A0E17]">Notifications</h3>
              <div className="flex items-center gap-2">
                {unreadNotifs > 0 && (
                  <button
                    type="button"
                    onClick={onMarkAllRead}
                    className="inline-flex items-center gap-1 text-xs font-medium text-[#4A0E17] hover:underline cursor-pointer"
                  >
                    <CheckCheck className="w-3.5 h-3.5" />
                    <span>Mark read</span>
                  </button>
                )}
                <button
                  type="button"
                  aria-label="Close notifications"
                  onClick={() => setNotifOpen(false)}
                  className="p-1 text-[#6F4E52] hover:text-[#4A0E17]"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>
            <div className="mt-2 divide-y divide-[#EAD9C7]">
              {notifications.map((n) => (
                <button
                  key={n.id}
                  type="button"
                  onClick={() => {
                    onNotificationClick(n);
                    setNotifOpen(false);
                  }}
                  className={`w-full text-left py-2.5 px-2 rounded-lg transition-colors cursor-pointer ${
                    n.read ? 'opacity-70' : 'bg-[#EFE0CE]/60'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-semibold text-[#2D090E]">{n.title}</span>
                    <span className="text-[10px] text-[#7D5C60] shrink-0">{n.time}</span>
                  </div>
                  <p className="text-xs text-[#6F4E52] mt-0.5 line-clamp-2">{n.body}</p>
                </button>
              ))}
            </div>
          </div>
        )}
      </header>

      {/* Mobile Slide-Over Menu Drawer */}
      {drawerOpen && (
        <div className="fixed inset-0 z-50 md:hidden">
          <div
            className="fixed inset-0 bg-black/50 backdrop-blur-xs"
            onClick={() => setDrawerOpen(false)}
          />
          <aside className="fixed top-0 right-0 bottom-0 w-72 bg-[#FAF3EB] border-l border-[#4A0E17]/15 shadow-2xl p-6 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between pb-4 border-b border-[#E5D3BE]">
                <div className="flex items-center gap-2">
                  <img
                    src={GOTHIC_HUB_EMBLEM}
                    alt="Gothic Hub"
                    className="h-9 w-auto object-contain"
                  />
                  <div className="leading-none">
                    <span className="font-display text-lg font-bold text-[#4A0E17]">Gothic </span>
                    <span className="font-display text-lg font-bold text-[#B88435]">Hub</span>
                  </div>
                </div>
                <button
                  type="button"
                  aria-label="Close menu"
                  onClick={() => setDrawerOpen(false)}
                  className="w-9 h-9 rounded-full bg-[#EFE0CE] flex items-center justify-center text-[#4A0E17]"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="mt-5 space-y-1.5">
                {[
                  { id: 'home' as TabId, label: 'Home Showcase' },
                  { id: 'browse' as TabId, label: 'Browse All Products' },
                  { id: 'sell' as TabId, label: 'Submit a Product' },
                  { id: 'chat' as TabId, label: 'Gothic Hub Support' },
                  { id: 'profile' as TabId, label: 'Wishlist & Orders' },
                  { id: 'about' as TabId, label: 'About Gothic Hub' },
                  { id: 'terms' as TabId, label: 'Terms & Conditions' },
                  { id: 'admin' as TabId, label: 'Admin Dashboard' },
                ].map((link) => (
                  <button
                    key={link.id}
                    type="button"
                    onClick={() => {
                      onNavigate(link.id);
                      setDrawerOpen(false);
                    }}
                    className={`w-full text-left px-3.5 py-2.5 rounded-xl text-sm font-semibold transition-colors cursor-pointer ${
                      activeTab === link.id
                        ? 'bg-[#4A0E17] text-[#FAF3EB]'
                        : 'text-[#2D090E] hover:bg-[#EFE0CE]'
                    }`}
                  >
                    {link.label}
                  </button>
                ))}
              </div>
            </div>

            <button
              type="button"
              onClick={() => {
                setDrawerOpen(false);
                onOpenTrustModal();
              }}
              className="flex items-center gap-2.5 p-3.5 rounded-xl bg-[#4A0E17] text-[#FAF3EB] text-left cursor-pointer"
            >
              <ShieldCheck className="w-5 h-5 text-[#D4A359] shrink-0" />
              <div>
                <p className="text-xs font-bold">Buyer Protection</p>
                <p className="text-[11px] text-[#E6D4C0]">Verified campus meetups &amp; 24/7 support</p>
              </div>
            </button>
          </aside>
        </div>
      )}
    </>
  );
}
