import React, { useEffect, useRef, useState } from 'react';
import { ArrowLeft, BadgeCheck, MessageCircle, Send, ShieldCheck } from 'lucide-react';
import type { ChatThread, Listing } from '../types';
import { ADMIN_WHATSAPP_NUMBER, buildWhatsAppLink, formatPkr } from '../data/marketplaceData';
import { ProductArtwork } from './Artwork';

interface ChatViewProps {
  threads: ChatThread[];
  activeThreadId: string | null;
  onSelectThread: (threadId: string) => void;
  onSendMessage: (threadId: string, text: string) => void;
  listings: Listing[];
  onOpenListing: (listing: Listing) => void;
}

const QUICK_REPLIES = [
  'Is this in stock right now?',
  'How do I pay via Bank Transfer?',
  'Can I get Free GCU delivery?',
];

export function ChatView({
  threads,
  activeThreadId,
  onSelectThread,
  onSendMessage,
  listings,
  onOpenListing,
}: ChatViewProps) {
  const [draft, setDraft] = useState('');
  const [mobileShowThread, setMobileShowThread] = useState(Boolean(activeThreadId));
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const selectedThread =
    threads.find((t) => t.id === activeThreadId) || threads[0] || null;

  useEffect(() => {
    if (activeThreadId) {
      setMobileShowThread(true);
    }
  }, [activeThreadId]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [selectedThread?.messages.length]);

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedThread || !draft.trim()) return;
    onSendMessage(selectedThread.id, draft.trim());
    setDraft('');
  };

  const handleSelect = (id: string) => {
    onSelectThread(id);
    setMobileShowThread(true);
  };

  const linkedListing = selectedThread
    ? listings.find((l) => l.id === selectedThread.listingId)
    : undefined;

  return (
    <div className="max-w-6xl mx-auto px-4 md:px-8 py-5 md:py-8">
      <div className="mb-4 flex items-center justify-between">
        <div>
          <h1 className="font-display text-2xl md:text-3xl font-bold text-[#2D090E]">
            Gothic Hub Support
          </h1>
          <p className="text-xs md:text-sm text-[#6F4E52] mt-0.5">
            Chat directly with our team about stock, delivery, COD, or Bank Transfer
          </p>
        </div>
        <a
          href={buildWhatsAppLink(
            ADMIN_WHATSAPP_NUMBER,
            'Assalam-o-Alaikum Gothic Hub Support! I have a question about a product.'
          )}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-white bg-[#1F7A4C] hover:bg-[#18633D] px-3.5 py-2 rounded-xl transition-colors"
        >
          <MessageCircle className="w-4 h-4" />
          <span>WhatsApp Support</span>
        </a>
      </div>

      <div className="rounded-2xl overflow-hidden bg-white/85 border border-[#E6D4C0] shadow-xs grid grid-cols-1 md:grid-cols-12 min-h-[520px] max-h-[680px]">
        {/* Left Conversation List */}
        <div
          className={`md:col-span-4 border-r border-[#E6D4C0] bg-[#FAF3EB]/60 overflow-y-auto ${
            mobileShowThread ? 'hidden md:block' : 'block'
          }`}
        >
          <div className="p-3.5 border-b border-[#E6D4C0] text-xs font-bold text-[#4A0E17]">
            Active Chats ({threads.length})
          </div>
          <div className="divide-y divide-[#EFE0CE]">
            {threads.map((thread) => {
              const lastMsg = thread.messages[thread.messages.length - 1];
              const isSelected = selectedThread?.id === thread.id;
              return (
                <button
                  key={thread.id}
                  type="button"
                  onClick={() => handleSelect(thread.id)}
                  className={`w-full text-left p-3.5 flex items-start gap-3 transition-colors cursor-pointer ${
                    isSelected ? 'bg-[#EFE0CE]' : 'hover:bg-[#EFE0CE]/50'
                  }`}
                >
                  <div className="w-12 h-12 rounded-xl overflow-hidden bg-[#EFE0CE] shrink-0 border border-[#DEC9B0]">
                    <ProductArtwork
                      artworkKey={thread.listingArtworkKey}
                      title={thread.listingTitle}
                      customImageUrl={thread.listingCustomImageUrl}
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-bold text-[#2D090E] truncate inline-flex items-center gap-1">
                        {thread.sellerName}
                        {thread.sellerVerified && (
                          <BadgeCheck className="w-3.5 h-3.5 text-[#4A0E17] shrink-0" />
                        )}
                      </span>
                      <span className="text-[10px] text-[#7D5C60] shrink-0">
                        {lastMsg?.timestamp}
                      </span>
                    </div>
                    <p className="text-[11px] font-semibold text-[#4A0E17] truncate mt-0.5">
                      {thread.listingTitle} · {formatPkr(thread.listingPricePkr)}
                    </p>
                    <div className="flex items-center justify-between gap-2 mt-1">
                      <p className="text-xs text-[#6F4E52] truncate">{lastMsg?.text}</p>
                      {thread.unreadCount > 0 && (
                        <span className="min-w-[18px] h-[18px] px-1 rounded-full bg-[#4A0E17] text-white text-[10px] font-bold flex items-center justify-center tabular-nums shrink-0">
                          {thread.unreadCount}
                        </span>
                      )}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Right Active Message Drawer */}
        <div
          className={`md:col-span-8 flex flex-col bg-[#FAF3EB]/30 ${
            mobileShowThread ? 'flex' : 'hidden md:flex'
          }`}
        >
          {selectedThread ? (
            <>
              {/* Thread Header */}
              <div className="p-3.5 md:p-4 border-b border-[#E6D4C0] bg-[#FAF3EB] flex items-center justify-between gap-3">
                <div className="flex items-center gap-2.5 min-w-0">
                  <button
                    type="button"
                    aria-label="Back to conversations"
                    onClick={() => setMobileShowThread(false)}
                    className="md:hidden w-9 h-9 rounded-full bg-[#EFE0CE] flex items-center justify-center text-[#4A0E17] shrink-0"
                  >
                    <ArrowLeft className="w-4 h-4" />
                  </button>
                  <div className="w-10 h-10 rounded-xl overflow-hidden bg-[#EFE0CE] shrink-0">
                    <ProductArtwork
                      artworkKey={selectedThread.listingArtworkKey}
                      title={selectedThread.listingTitle}
                      customImageUrl={selectedThread.listingCustomImageUrl}
                    />
                  </div>
                  <div className="min-w-0">
                    <div className="flex items-center gap-1.5">
                      <h2 className="text-sm font-bold text-[#2D090E] truncate">
                        {selectedThread.sellerName}
                      </h2>
                      {selectedThread.sellerVerified && (
                        <BadgeCheck className="w-4 h-4 text-[#4A0E17] shrink-0" />
                      )}
                    </div>
                    <p className="text-[11px] text-[#6F4E52] truncate">
                      {selectedThread.listingTitle} ·{' '}
                      <span className="font-semibold text-[#4A0E17] tabular-nums">
                        {formatPkr(selectedThread.listingPricePkr)}
                      </span>
                    </p>
                  </div>
                </div>

                {linkedListing && (
                  <button
                    type="button"
                    onClick={() => onOpenListing(linkedListing)}
                    className="px-3 py-1.5 rounded-lg bg-[#EFE0CE] hover:bg-[#E4CEB5] text-[#4A0E17] text-xs font-semibold shrink-0 transition-colors cursor-pointer"
                  >
                    View Ad
                  </button>
                )}
              </div>

              {/* Messages Feed */}
              <div className="flex-1 overflow-y-auto p-4 space-y-3">
                {selectedThread.messages.map((msg) => (
                  <div
                    key={msg.id}
                    className={`flex flex-col ${msg.sender === 'me' ? 'items-end' : 'items-start'}`}
                  >
                    <div
                      className={`max-w-[82%] sm:max-w-[70%] px-3.5 py-2.5 rounded-2xl text-xs md:text-sm leading-relaxed ${
                        msg.sender === 'me'
                          ? 'bg-[#4A0E17] text-[#FAF3EB] rounded-br-xs'
                          : 'bg-[#EFE0CE] text-[#2D090E] rounded-bl-xs'
                      }`}
                    >
                      {msg.text}
                    </div>
                    <span className="text-[10px] text-[#8A696D] mt-1 px-1">{msg.timestamp}</span>
                  </div>
                ))}
                <div ref={messagesEndRef} />
              </div>

              {/* Quick Suggestions */}
              <div className="px-4 py-2 flex items-center gap-1.5 overflow-x-auto no-scrollbar border-t border-[#EFE0CE]">
                {QUICK_REPLIES.map((qr) => (
                  <button
                    key={qr}
                    type="button"
                    onClick={() => onSendMessage(selectedThread.id, qr)}
                    className="px-3 py-1 rounded-full bg-[#EFE0CE]/80 hover:bg-[#EFE0CE] text-[#4A0E17] text-[11px] font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer"
                  >
                    {qr}
                  </button>
                ))}
              </div>

              {/* Message Composer */}
              <form
                onSubmit={handleSend}
                className="p-3 md:p-4 bg-[#FAF3EB] border-t border-[#E6D4C0] flex items-center gap-2"
              >
                <input
                  type="text"
                  value={draft}
                  onChange={(e) => setDraft(e.target.value)}
                  placeholder="Write a message to seller..."
                  aria-label="Message input"
                  className="flex-1 h-10 px-4 rounded-full bg-[#EFE0CE]/70 border border-[#DEC9B0] text-sm text-[#2D090E] placeholder:text-[#7D5C60] focus:outline-none focus:ring-2 focus:ring-[#4A0E17]/25"
                />
                <button
                  type="submit"
                  aria-label="Send message"
                  className="w-10 h-10 rounded-full bg-[#4A0E17] hover:bg-[#5C141E] text-[#FAF3EB] flex items-center justify-center shrink-0 transition-colors cursor-pointer"
                >
                  <Send className="w-4 h-4" />
                </button>
              </form>
            </>
          ) : (
            <div className="flex-1 flex items-center justify-center p-8 text-center text-sm text-[#6F4E52]">
              Select a conversation to start messaging.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
