import React from 'react';
import { CheckCircle2, Headphones, ShieldCheck, X } from 'lucide-react';

interface TrustModalProps {
  open: boolean;
  onClose: () => void;
}

export function TrustModal({ open, onClose }: TrustModalProps) {
  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-end md:items-center justify-center p-0 md:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="trust-modal-title"
    >
      <div className="fixed inset-0 bg-black/55 backdrop-blur-xs" onClick={onClose} />

      <div className="relative z-10 w-full md:max-w-lg rounded-t-3xl md:rounded-3xl bg-[#FAF3EB] border border-[#E5D3BE] shadow-2xl p-6">
        <div className="flex items-center justify-between pb-3.5 border-b border-[#E5D3BE]">
          <h2 id="trust-modal-title" className="font-display text-xl font-bold text-[#4A0E17]">
            Gothic Hub Buyer Protection &amp; Delivery
          </h2>
          <button
            type="button"
            aria-label="Close protection guide"
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-[#EFE0CE] text-[#4A0E17] flex items-center justify-center cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="mt-4 space-y-4">
          <div className="p-4 rounded-2xl bg-[#4A0E17] text-[#FAF3EB] flex items-start gap-3">
            <ShieldCheck className="w-6 h-6 text-[#D4A359] shrink-0 mt-0.5" />
            <div>
              <h3 className="text-sm font-bold">Secure COD &amp; Bank Transfer</h3>
              <p className="text-xs text-[#E6D4C0] mt-1 leading-relaxed">
                Every item is curated and quality-checked by Gothic Hub. Pay via Cash on Delivery
                (COD) or Bank Transfer (details shared via WhatsApp after order confirmation).
              </p>
            </div>
          </div>

          <div className="p-4 rounded-2xl bg-[#EFE0CE] border border-[#DEC9B0] flex items-start gap-3">
            <Headphones className="w-6 h-6 text-[#4A0E17] shrink-0 mt-0.5" />
            <div>
              <h3 className="text-sm font-bold text-[#2D090E]">GCU &amp; Pakistan-Wide Support</h3>
              <p className="text-xs text-[#6F4E52] mt-1 leading-relaxed">
                Free delivery in GCU Lahore &amp; radius, Rs. 100 across Lahore, and Rs. 300
                nationwide across Pakistan with dedicated support.
              </p>
            </div>
          </div>

          <ul className="space-y-2 text-xs text-[#2D090E] pt-1">
            {[
              'Free delivery & campus meetup inside GCU Lahore and its radius.',
              'Transparent flat delivery: Rs. 100 in Lahore, Rs. 300 rest of Pakistan.',
              'Direct Gothic Hub Support for order tracking and product inquiries.',
            ].map((tip) => (
              <li key={tip} className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#4A0E17] shrink-0 mt-0.5" />
                <span>{tip}</span>
              </li>
            ))}
          </ul>

          <button
            type="button"
            onClick={onClose}
            className="w-full h-11 rounded-xl bg-[#D4A359] hover:bg-[#C49144] text-[#2D090E] font-bold text-sm transition-colors cursor-pointer"
          >
            Got It
          </button>
        </div>
      </div>
    </div>
  );
}
