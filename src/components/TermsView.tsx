import React from 'react';
import { ArrowLeft, FileText, MessageCircle, ShieldCheck } from 'lucide-react';
import type { TabId } from '../types';
import { ADMIN_WHATSAPP_NUMBER, buildWhatsAppLink } from '../data/marketplaceData';

interface TermsViewProps {
  onNavigate: (tab: TabId) => void;
}

const TERMS_SECTIONS = [
  {
    title: '1. Independent Student-Led Initiative',
    body: 'Gothic Hub is an independent, student-run marketplace and curated dropshipping initiative started by students at Government College University (GCU) Lahore. Gothic Hub is not officially affiliated with, endorsed by, or operated by GCU Lahore administration.',
  },
  {
    title: '2. Products, Availability & Pricing',
    body: 'All product prices are listed in Pakistani Rupees (PKR). Because items are curated and sourced on demand, availability and prices may occasionally change. We reserve the right to cancel or adjust any unconfirmed order if a supplier runs out of stock, with immediate notice to the buyer.',
  },
  {
    title: '3. Delivery Zones & Charges',
    body: 'Delivery fees are calculated by zone at checkout: Free (Rs. 0) inside GCU Lahore & its immediate radius, Rs. 100 flat across Lahore, and Rs. 300 flat for the rest of Pakistan. Campus meetup orders are handed over at designated points (Main Gate, Clock Tower, Library, Hostel, or Bukhari Auditorium).',
  },
  {
    title: '4. Payment Methods (COD & Bank Transfer)',
    body: 'Buyers may choose Cash on Delivery (COD) or Bank Transfer. If Bank Transfer is selected, our team shares official payment details on WhatsApp after order confirmation. Orders requiring advance transfer are dispatched once payment is verified.',
  },
  {
    title: '5. Inspection, Returns & Claims',
    body: 'For GCU campus meetups, buyers are encouraged to inspect items at handover. For courier deliveries across Lahore and Pakistan, any damaged, defective, or wrong item must be reported within 24 hours of delivery via Gothic Hub Support or WhatsApp with clear photos/unboxing proof.',
  },
  {
    title: '6. Product Submissions (Post Ad)',
    body: 'Products submitted through the Post Ad form are reviewed by the Gothic Hub Admin team before publishing. Gothic Hub reserves the right to set final storefront pricing, edit descriptions for clarity, or decline any submission that violates campus guidelines or quality standards.',
  },
  {
    title: '7. Privacy & Contact Information',
    body: 'Information you provide at checkout or in product submissions (name, department/roll number, address, and WhatsApp number) is used strictly to confirm orders, coordinate deliveries, and provide customer support. We never sell or share your personal details with unrelated third parties.',
  },
];

export function TermsView({ onNavigate }: TermsViewProps) {
  return (
    <div className="max-w-4xl mx-auto px-4 md:px-8 py-8 md:py-12 space-y-6">
      <div className="flex items-center justify-between gap-3">
        <button
          type="button"
          onClick={() => onNavigate('home')}
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#4A0E17] hover:underline cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Home</span>
        </button>

        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#EFE0CE] text-[#4A0E17] text-[11px] font-semibold">
          <ShieldCheck className="w-3.5 h-3.5" />
          <span>Last updated: Dec 2026</span>
        </span>
      </div>

      <section className="rounded-3xl bg-white/95 border border-[#4A0E17]/12 shadow-[0_10px_30px_rgba(74,14,23,0.06)] p-6 md:p-10 space-y-6">
        <div className="border-b border-[#EFE0CE] pb-5">
          <div className="inline-flex items-center gap-2 text-xs font-semibold text-[#4A0E17] mb-2">
            <FileText className="w-4 h-4" />
            <span>Gothic Hub Policies</span>
          </div>
          <h1 className="font-display text-2xl md:text-4xl font-bold text-[#2D090E]">
            Terms &amp; Conditions
          </h1>
          <p className="text-xs md:text-sm text-[#6F4E52] mt-1.5 leading-relaxed">
            By browsing, placing an order, or submitting a product on Gothic Hub, you agree to the
            terms below.
          </p>
        </div>

        <div className="space-y-5">
          {TERMS_SECTIONS.map((sec) => (
            <div key={sec.title} className="space-y-1.5">
              <h2 className="text-sm md:text-base font-bold text-[#4A0E17]">{sec.title}</h2>
              <p className="text-xs md:text-sm text-[#4D2E32] leading-relaxed">{sec.body}</p>
            </div>
          ))}
        </div>

        <div className="pt-4 border-t border-[#EFE0CE] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <p className="text-xs text-[#6F4E52]">
            Questions about these terms? Reach our support team anytime.
          </p>
          <a
            href={buildWhatsAppLink(
              ADMIN_WHATSAPP_NUMBER,
              'Assalam-o-Alaikum Gothic Hub! I have a question regarding Terms & Conditions.'
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#1F7A4C] hover:bg-[#18633D] text-white text-xs font-bold transition-colors"
          >
            <MessageCircle className="w-4 h-4" />
            <span>Contact on WhatsApp</span>
          </a>
        </div>
      </section>
    </div>
  );
}
