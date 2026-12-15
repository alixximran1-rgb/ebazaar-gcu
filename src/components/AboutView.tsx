import React from 'react';
import {
  ArrowRight,
  Banknote,
  Building2,
  MapPin,
  MessageCircle,
  PackageCheck,
  ShieldCheck,
  Truck,
} from 'lucide-react';
import type { TabId } from '../types';
import { GOTHIC_HUB_EMBLEM } from './Artwork';

interface AboutViewProps {
  onNavigate: (tab: TabId) => void;
}

export function AboutView({ onNavigate }: AboutViewProps) {
  return (
    <div className="max-w-5xl mx-auto px-4 md:px-8 py-8 md:py-12 space-y-8">
      {/* Hero Intro Card */}
      <section className="rounded-3xl bg-white/95 border border-[#4A0E17]/12 shadow-[0_10px_30px_rgba(74,14,23,0.07)] p-6 md:p-10 flex flex-col md:flex-row items-center gap-6 md:gap-10">
        <div className="shrink-0 bg-[#FAF3EB] rounded-2xl p-4 border border-[#4A0E17]/10 flex items-center gap-3">
          <img
            src={GOTHIC_HUB_EMBLEM}
            alt="Gothic Hub"
            className="h-20 md:h-24 w-auto object-contain"
          />
          <div className="leading-none">
            <div className="font-display text-2xl md:text-3xl font-bold text-[#4A0E17]">
              Gothic <span className="text-[#B88435]">Hub</span>
            </div>
            <div className="text-[10px] font-semibold text-[#6F4E52] tracking-[0.18em] uppercase mt-1">
              Buy · Sell · Connect
            </div>
          </div>
        </div>
        <div className="space-y-3 text-center md:text-left">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#EFE0CE] text-[#4A0E17] text-xs font-semibold">
            <Building2 className="w-3.5 h-3.5" />
            Independent Student-Led Initiative · Not Official GCU
          </span>
          <h1 className="font-display text-2xl md:text-4xl font-bold text-[#2D090E]">
            About Gothic Hub
          </h1>
          <p className="text-sm text-[#5A3A3E] leading-relaxed max-w-2xl">
            <strong>Gothic Hub</strong> is an independent, student-based marketplace and dropshipping
            initiative started by students at GCU Lahore (not officially affiliated with university
            administration). We curate, verify, and deliver tech, lifestyle, and everyday essentials
            across campus, Lahore, and all of Pakistan.
          </p>
          <div className="pt-2 flex flex-wrap items-center justify-center md:justify-start gap-3">
            <button
              type="button"
              onClick={() => onNavigate('browse')}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#4A0E17] hover:bg-[#5C141E] text-[#FAF3EB] text-sm font-semibold transition-colors cursor-pointer"
            >
              <span>Explore Store</span>
              <ArrowRight className="w-4 h-4 text-[#D4A359]" />
            </button>
            <button
              type="button"
              onClick={() => onNavigate('sell')}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#EFE0CE] hover:bg-[#E4CEB5] text-[#4A0E17] text-sm font-semibold transition-colors cursor-pointer"
            >
              <span>Submit a Product</span>
            </button>
          </div>
        </div>
      </section>

      {/* Delivery Zones */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <Truck className="w-5 h-5 text-[#4A0E17]" />
          <h2 className="font-display text-xl md:text-2xl font-bold text-[#2D090E]">
            Simple, Flat Delivery Rates
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="rounded-2xl bg-[#4A0E17] text-[#FAF3EB] p-5 shadow-md">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold uppercase tracking-wider text-[#D4A359]">
                GCU &amp; Radius
              </span>
              <MapPin className="w-4 h-4 text-[#D4A359]" />
            </div>
            <p className="font-display text-3xl font-bold mt-2">Free</p>
            <p className="text-xs text-[#E6D4C0] mt-2 leading-relaxed">
              Rs. 0 delivery at Clock Tower, Main Gate, Library, Hostel, Bukhari Auditorium, or
              nearby GCU radius.
            </p>
          </div>

          <div className="rounded-2xl bg-white/95 border border-[#4A0E17]/12 p-5 shadow-xs">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold uppercase tracking-wider text-[#6F4E52]">
                Lahore City
              </span>
              <Truck className="w-4 h-4 text-[#4A0E17]" />
            </div>
            <p className="font-display text-3xl font-bold text-[#4A0E17] mt-2">Rs. 100</p>
            <p className="text-xs text-[#6F4E52] mt-2 leading-relaxed">
              Fast doorstep delivery anywhere across Lahore with Cash on Delivery or Bank Transfer.
            </p>
          </div>

          <div className="rounded-2xl bg-white/95 border border-[#4A0E17]/12 p-5 shadow-xs">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold uppercase tracking-wider text-[#6F4E52]">
                Rest of Pakistan
              </span>
              <PackageCheck className="w-4 h-4 text-[#4A0E17]" />
            </div>
            <p className="font-display text-3xl font-bold text-[#4A0E17] mt-2">Rs. 300</p>
            <p className="text-xs text-[#6F4E52] mt-2 leading-relaxed">
              Nationwide tracked courier delivery to Karachi, Islamabad, Rawalpindi, Multan, and
              beyond.
            </p>
          </div>
        </div>
      </section>

      {/* How Payments & Support Work */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="rounded-2xl bg-[#EFE0CE]/65 border border-[#4A0E17]/12 p-6 space-y-2.5">
          <div className="inline-flex items-center gap-2 text-[#4A0E17] font-bold text-sm">
            <Banknote className="w-4 h-4" />
            <span>Cash on Delivery &amp; Bank Transfer</span>
          </div>
          <p className="text-xs md:text-sm text-[#4D2E32] leading-relaxed">
            Choose <strong>Cash on Delivery (COD)</strong> or <strong>Bank Transfer</strong> at
            checkout. If you select Bank Transfer, our team sends our official account details via
            WhatsApp right after you place your order.
          </p>
        </div>

        <div className="rounded-2xl bg-[#EFE0CE]/65 border border-[#4A0E17]/12 p-6 space-y-2.5">
          <div className="inline-flex items-center gap-2 text-[#4A0E17] font-bold text-sm">
            <ShieldCheck className="w-4 h-4" />
            <span>Curated &amp; Verified by Gothic Hub</span>
          </div>
          <p className="text-xs md:text-sm text-[#4D2E32] leading-relaxed">
            Every product submitted to Gothic Hub is reviewed by our admin team before going live.
            Have a question before ordering? Reach us anytime via{' '}
            <button
              type="button"
              onClick={() => onNavigate('chat')}
              className="inline-flex items-center gap-1 font-semibold text-[#4A0E17] underline cursor-pointer"
            >
              <MessageCircle className="w-3.5 h-3.5" />
              Gothic Hub Support
            </button>
            .
          </p>
        </div>
      </section>
      {/* Why We Started & Leadership Team */}
      <section className="rounded-3xl bg-white/95 border border-[#4A0E17]/12 p-6 md:p-8 space-y-6 shadow-xs">
        <div className="space-y-2">
          <h2 className="font-display text-xl md:text-2xl font-bold text-[#2D090E]">
            Why We Started Gothic Hub
          </h2>
          <p className="text-xs md:text-sm text-[#4D2E32] leading-relaxed">
            Gothic Hub started with a simple goal on campus: students at GCU Lahore needed a
            reliable, affordable way to buy everyday tech, accessories, and essentials without
            overpaying or worrying about unreliable online sellers. What began as a small
            student-led initiative quickly grew into a curated storefront serving both campus
            students and buyers across Pakistan.
          </p>
        </div>

        <div className="pt-4 border-t border-[#EFE0CE] space-y-3">
          <h3 className="font-display text-lg font-bold text-[#4A0E17]">Our Team</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {[
              { name: 'Ali Imran Naqvi', role: 'Head Development' },
              { name: 'Hammad Rashid', role: 'Head Finance' },
              { name: 'Syed Rohan Mehdi', role: 'Head Marketing' },
              { name: 'Faizan Mughal', role: 'Head Logistics and Support' },
            ].map((member) => (
              <div
                key={member.name}
                className="rounded-2xl bg-[#FAF3EB] border border-[#4A0E17]/12 p-4 space-y-1"
              >
                <p className="text-sm font-bold text-[#2D090E]">{member.name}</p>
                <p className="text-xs font-semibold text-[#4A0E17]">{member.role}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
