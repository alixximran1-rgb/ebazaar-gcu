import React from 'react';
import { Facebook, Instagram, Share2, Youtube } from 'lucide-react';
import type { TabId } from '../types';
import { GOTHIC_HUB_EMBLEM } from './Artwork';

interface FooterProps {
  onNavigate: (tab: TabId) => void;
  onOpenTrustModal: () => void;
}

export function Footer({ onNavigate, onOpenTrustModal }: FooterProps) {
  return (
    <footer className="bg-[#4A0E17] text-[#FAF3EB] pb-24 md:pb-10 pt-8 md:pt-12 border-t border-[#5C141E]">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="grid grid-cols-2 md:grid-cols-12 gap-6 md:gap-8 items-start">
          {/* Left: Brand */}
          <div className="col-span-2 md:col-span-5 flex flex-col gap-2">
            <div className="flex items-center gap-2.5">
              <div className="w-10 h-11 rounded-xl bg-[#FAF3EB]/95 p-1 flex items-center justify-center shrink-0">
                <img
                  src={GOTHIC_HUB_EMBLEM}
                  alt="Gothic Hub"
                  className="h-full w-auto object-contain"
                />
              </div>
              <div className="leading-none">
                <span className="font-display text-xl md:text-2xl font-bold text-[#FAF3EB]">
                  Gothic{' '}
                </span>
                <span className="font-display text-xl md:text-2xl font-bold text-[#D4A359]">
                  Hub
                </span>
                <span className="text-[10px] md:text-xs text-[#E6D4C0] tracking-[0.14em] uppercase block mt-1">
                  Buy · Sell · Connect
                </span>
              </div>
            </div>
            <p className="hidden md:block text-xs text-[#DFCBB4] max-w-sm mt-1.5 leading-relaxed">
              An independent student-led marketplace initiative from Lahore, delivering curated tech,
              accessories, and essentials across campus and all of Pakistan.
            </p>
          </div>

          {/* Center: Quick Links (including /admin link) */}
          <div className="col-span-1 md:col-span-4 md:border-x md:border-[#D4A359]/25 md:px-8">
            <h3 className="text-xs md:text-sm font-semibold text-[#D4A359] mb-2">Quick Links</h3>
            <ul className="space-y-1.5 text-xs md:text-sm text-[#F5EAE0]">
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('home')}
                  className="hover:text-[#D4A359] transition-colors cursor-pointer"
                >
                  Home
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('browse')}
                  className="hover:text-[#D4A359] transition-colors cursor-pointer"
                >
                  Browse
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('sell')}
                  className="hover:text-[#D4A359] transition-colors cursor-pointer"
                >
                  Submit a Product
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('about')}
                  className="hover:text-[#D4A359] transition-colors cursor-pointer"
                >
                  About Gothic Hub
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('terms')}
                  className="hover:text-[#D4A359] transition-colors cursor-pointer"
                >
                  Terms &amp; Conditions
                </button>
              </li>
              <li>
                <a
                  href={`${import.meta.env.BASE_URL}admin`}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('admin');
                  }}
                  className="hover:text-[#D4A359] transition-colors cursor-pointer"
                >
                  Admin Dashboard
                </a>
              </li>
            </ul>
          </div>

          {/* Right: Follow Us */}
          <div className="col-span-1 md:col-span-3 border-l border-[#D4A359]/25 md:border-l-0 pl-3 md:pl-0">
            <h3 className="text-xs md:text-sm font-semibold text-[#D4A359] mb-2.5">Follow Us</h3>
            <div className="flex flex-wrap items-center gap-2">
              {[
                { label: 'Facebook', Icon: Facebook },
                { label: 'Instagram', Icon: Instagram },
                { label: 'Share', Icon: Share2 },
                { label: 'YouTube', Icon: Youtube },
              ].map(({ label, Icon }) => (
                <button
                  key={label}
                  type="button"
                  aria-label={label}
                  onClick={onOpenTrustModal}
                  className="w-7 h-7 md:w-9 md:h-9 rounded-full bg-[#FAF3EB] text-[#4A0E17] hover:bg-[#D4A359] hover:text-[#2D090E] flex items-center justify-center transition-colors cursor-pointer"
                >
                  <Icon className="w-3.5 h-3.5 md:w-4 md:h-4" strokeWidth={2} />
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-7 pt-4 border-t border-[#D4A359]/20 flex flex-col sm:flex-row items-center justify-between gap-2 text-[11px] text-[#D7BEA5]">
          <span>© 2026 Gothic Hub. All rights reserved.</span>
          <span>GCU Free Delivery · COD &amp; Bank Transfer Across Pakistan</span>
        </div>
      </div>
    </footer>
  );
}
