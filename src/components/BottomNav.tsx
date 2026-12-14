import React from 'react';
import { Home, MessageSquare, Plus, Search, User } from 'lucide-react';
import type { TabId } from '../types';

interface BottomNavProps {
  activeTab: TabId;
  onNavigate: (tab: TabId) => void;
  unreadChatCount: number;
}

export function BottomNav({ activeTab, onNavigate, unreadChatCount }: BottomNavProps) {
  return (
    <nav
      aria-label="Mobile Navigation"
      className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-[#FAF3EB]/95 backdrop-blur-md border-t border-[#E6D4C0] shadow-[0_-4px_16px_rgba(74,14,23,0.06)]"
    >
      <div className="grid grid-cols-5 items-end h-16 px-2 pb-1.5">
        {/* Home */}
        <button
          type="button"
          onClick={() => onNavigate('home')}
          className={`flex flex-col items-center justify-center gap-1 min-h-[44px] cursor-pointer transition-colors ${
            activeTab === 'home' ? 'text-[#4A0E17]' : 'text-[#6F4E52]'
          }`}
        >
          <Home className="w-5 h-5" strokeWidth={activeTab === 'home' ? 2.3 : 1.75} />
          <span className={`text-[11px] leading-none ${activeTab === 'home' ? 'font-bold' : 'font-medium'}`}>
            Home
          </span>
          <span
            className={`h-0.5 w-6 rounded-full transition-opacity ${
              activeTab === 'home' ? 'bg-[#D4A359] opacity-100' : 'opacity-0'
            }`}
          />
        </button>

        {/* Browse */}
        <button
          type="button"
          onClick={() => onNavigate('browse')}
          className={`flex flex-col items-center justify-center gap-1 min-h-[44px] cursor-pointer transition-colors ${
            activeTab === 'browse' ? 'text-[#4A0E17]' : 'text-[#6F4E52]'
          }`}
        >
          <Search className="w-5 h-5" strokeWidth={activeTab === 'browse' ? 2.3 : 1.75} />
          <span className={`text-[11px] leading-none ${activeTab === 'browse' ? 'font-bold' : 'font-medium'}`}>
            Browse
          </span>
          <span
            className={`h-0.5 w-6 rounded-full transition-opacity ${
              activeTab === 'browse' ? 'bg-[#D4A359] opacity-100' : 'opacity-0'
            }`}
          />
        </button>

        {/* Elevated Center Sell Button */}
        <button
          type="button"
          onClick={() => onNavigate('sell')}
          className="flex flex-col items-center justify-end gap-1 -mt-5 min-h-[44px] cursor-pointer"
        >
          <span
            className={`w-12 h-12 rounded-full flex items-center justify-center shadow-lg transition-transform active:scale-95 border-2 border-[#FAF3EB] ${
              activeTab === 'sell'
                ? 'bg-[#D4A359] text-[#2D090E]'
                : 'bg-[#4A0E17] text-white'
            }`}
          >
            <Plus className="w-6 h-6" strokeWidth={2.5} />
          </span>
          <span
            className={`text-[11px] leading-none ${
              activeTab === 'sell' ? 'font-bold text-[#4A0E17]' : 'font-medium text-[#6F4E52]'
            }`}
          >
            Sell
          </span>
        </button>

        {/* Chat */}
        <button
          type="button"
          onClick={() => onNavigate('chat')}
          className={`relative flex flex-col items-center justify-center gap-1 min-h-[44px] cursor-pointer transition-colors ${
            activeTab === 'chat' ? 'text-[#4A0E17]' : 'text-[#6F4E52]'
          }`}
        >
          <div className="relative">
            <MessageSquare className="w-5 h-5" strokeWidth={activeTab === 'chat' ? 2.3 : 1.75} />
            {unreadChatCount > 0 && (
              <span className="absolute -top-1.5 -right-2 min-w-[16px] h-4 px-1 rounded-full bg-[#4A0E17] text-white text-[9px] font-bold flex items-center justify-center tabular-nums">
                {unreadChatCount}
              </span>
            )}
          </div>
          <span className={`text-[11px] leading-none ${activeTab === 'chat' ? 'font-bold' : 'font-medium'}`}>
            Support
          </span>
          <span
            className={`h-0.5 w-6 rounded-full transition-opacity ${
              activeTab === 'chat' ? 'bg-[#D4A359] opacity-100' : 'opacity-0'
            }`}
          />
        </button>

        {/* Profile */}
        <button
          type="button"
          onClick={() => onNavigate('profile')}
          className={`flex flex-col items-center justify-center gap-1 min-h-[44px] cursor-pointer transition-colors ${
            activeTab === 'profile' ? 'text-[#4A0E17]' : 'text-[#6F4E52]'
          }`}
        >
          <User className="w-5 h-5" strokeWidth={activeTab === 'profile' ? 2.3 : 1.75} />
          <span className={`text-[11px] leading-none ${activeTab === 'profile' ? 'font-bold' : 'font-medium'}`}>
            Profile
          </span>
          <span
            className={`h-0.5 w-6 rounded-full transition-opacity ${
              activeTab === 'profile' ? 'bg-[#D4A359] opacity-100' : 'opacity-0'
            }`}
          />
        </button>
      </div>
    </nav>
  );
}
