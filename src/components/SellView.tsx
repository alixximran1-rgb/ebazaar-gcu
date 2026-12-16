import React, { useState } from 'react';
import {
  CheckCircle2,
  Clock,
  ImagePlus,
  MessageCircle,
  Tag,
  Upload,
  X,
} from 'lucide-react';
import type { CategoryId, PendingAd, ProductCondition } from '../types';
import {
  ADMIN_WHATSAPP_NUMBER,
  buildWhatsAppLink,
  CATEGORIES,
  formatPkr,
} from '../data/marketplaceData';
import { ProductArtwork } from './Artwork';
import { isSupabaseConfigured, uploadProductImage } from '../lib/supabase';

interface SellViewProps {
  onSubmitPendingAd: (ad: PendingAd) => void;
  onBrowseMarketplace: () => void;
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

const CONDITIONS: ProductCondition[] = ['Brand New', 'Like New', 'Gently Used', 'Used'];

export function SellView({ onSubmitPendingAd, onBrowseMarketplace }: SellViewProps) {
  const [title, setTitle] = useState('');
  const [price, setPrice] = useState('');
  const [category, setCategory] = useState<CategoryId>('mobiles');
  const [condition, setCondition] = useState<ProductCondition>('Like New');
  const [description, setDescription] = useState('');
  const [sellerName, setSellerName] = useState('');
  const [department, setDepartment] = useState('');
  const [whatsapp, setWhatsapp] = useState('');
  const [imageUrls, setImageUrls] = useState<string[]>([]);
  const [uploadingPhoto, setUploadingPhoto] = useState(false);
  const [hasClothingSizes, setHasClothingSizes] = useState(false);
  const [selectedSize, setSelectedSize] = useState<'Small' | 'Medium' | 'Large' | 'Extra Large'>('Medium');
  const [submittedAd, setSubmittedAd] = useState<PendingAd | null>(null);

  const handlePhotoUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files ?? []).slice(0, 5 - imageUrls.length);
    if (files.length === 0) return;

    const nextUrls: string[] = [];
    if (isSupabaseConfigured) {
      setUploadingPhoto(true);
      for (const file of files) {
        const publicUrl = await uploadProductImage(file);
        if (publicUrl) nextUrls.push(publicUrl);
      }
      setUploadingPhoto(false);
    } else {
      for (const file of files) {
        const dataUrl = await new Promise<string | null>((resolve) => {
          const reader = new FileReader();
          reader.onload = () =>
            resolve(typeof reader.result === 'string' ? reader.result : null);
          reader.onerror = () => resolve(null);
          reader.readAsDataURL(file);
        });
        if (dataUrl) nextUrls.push(dataUrl);
      }
    }

    if (nextUrls.length > 0) {
      setImageUrls((prev) => [...prev, ...nextUrls].slice(0, 5));
    }
    e.target.value = '';
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const numericPrice = Number(price);
    if (
      !title.trim() ||
      !numericPrice ||
      numericPrice <= 0 ||
      !sellerName.trim() ||
      !department.trim() ||
      !whatsapp.trim()
    ) {
      return;
    }

    const baseDescription =
      description.trim() ||
      `${title.trim()} in ${condition.toLowerCase()} condition. Available for campus inspection.`;
    const finalDescription = hasClothingSizes
      ? `${baseDescription}\nSize: ${selectedSize}`
      : baseDescription;

    const pendingAd: PendingAd = {
      id: `pend-${Date.now()}`,
      title: title.trim(),
      pricePkr: Math.round(numericPrice),
      category,
      condition,
      description: finalDescription,
      artworkKey: CATEGORY_ARTWORK_FALLBACK[category],
      customImageUrl: imageUrls[0],
      imageUrls,
      sellerName: sellerName.trim(),
      department: department.trim(),
      whatsapp: whatsapp.trim(),
      submittedAt: 'Just now',
    };

    onSubmitPendingAd(pendingAd);
    setSubmittedAd(pendingAd);
    setTitle('');
    setPrice('');
    setDescription('');
    setImageUrls([]);
    setHasClothingSizes(false);
    setSelectedSize('Medium');
  };

  const previewPrice = Number(price) > 0 ? Number(price) : 25000;
  const categoryLabel =
    CATEGORIES.find((c) => c.id === (submittedAd?.category ?? category))?.label ??
    'Marketplace';

  const whatsappAdText = submittedAd
    ? [
        `Assalam-o-Alaikum Gothic Hub Admin Team!`,
        `I just submitted an ad for approval:`,
        `Item: ${submittedAd.title}`,
        `Price: ${formatPkr(submittedAd.pricePkr)}`,
        `Category: ${categoryLabel}`,
        `Condition: ${submittedAd.condition}`,
        `Seller: ${submittedAd.sellerName} (${submittedAd.department})`,
        `WhatsApp: ${submittedAd.whatsapp}`,
        `Details: ${submittedAd.description}`,
      ].join('\n')
    : '';

  const whatsappHref = buildWhatsAppLink(ADMIN_WHATSAPP_NUMBER, whatsappAdText);

  return (
    <div className="max-w-6xl mx-auto px-4 md:px-8 py-6 md:py-10">
      <div className="mb-6">
        <h1 className="font-display text-2xl md:text-3xl font-bold text-[#2D090E]">
          Submit a Product to Gothic Hub
        </h1>
        <p className="text-xs md:text-sm text-[#6F4E52] mt-1">
          All product submissions are reviewed by the Gothic Hub team before going live.
        </p>
      </div>

      {submittedAd && (
        <div className="mb-6 p-4 md:p-5 rounded-2xl bg-[#4A0E17] text-[#FAF3EB] flex flex-col md:flex-row md:items-center justify-between gap-4 shadow-md border border-[#D4A359]/30">
          <div className="flex items-start gap-3">
            <CheckCircle2 className="w-5 h-5 text-[#D4A359] shrink-0 mt-0.5" />
            <div>
              <p className="text-sm font-bold">
                Submitted to Pending Ads Queue: &ldquo;{submittedAd.title}&rdquo;
              </p>
              <p className="text-xs text-[#E6D4C0] mt-0.5">
                Listed at {formatPkr(submittedAd.pricePkr)} by {submittedAd.sellerName} (
                {submittedAd.department}). Our admin team will approve it shortly.
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#1F7A4C] hover:bg-[#18633D] text-white text-xs font-bold transition-colors"
            >
              <MessageCircle className="w-4 h-4" />
              <span>Send Details via WhatsApp</span>
            </a>

            <button
              type="button"
              onClick={onBrowseMarketplace}
              className="px-4 py-2 rounded-xl bg-[#D4A359] hover:bg-[#C49144] text-[#2D090E] text-xs font-bold transition-colors cursor-pointer"
            >
              Browse Marketplace
            </button>
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Ad Submission Form */}
        <form
          onSubmit={handleSubmit}
          className="lg:col-span-7 rounded-2xl bg-white/90 border border-[#4A0E17]/12 p-5 md:p-7 space-y-5 shadow-[0_4px_14px_rgba(74,14,23,0.06)]"
        >
          <div>
            <label htmlFor="ad-title" className="block text-xs font-semibold text-[#4A0E17] mb-1.5">
              Item Title
            </label>
            <input
              id="ad-title"
              type="text"
              required
              maxLength={70}
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g. Logitech MX Master 3S Wireless Mouse"
              className="w-full h-11 px-4 rounded-xl bg-[#EFE0CE]/70 border border-[#4A0E17]/12 text-sm text-[#2D090E] placeholder:text-[#8A696D] focus:outline-none focus:ring-2 focus:ring-[#4A0E17]/30 focus:bg-white"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label
                htmlFor="ad-price"
                className="block text-xs font-semibold text-[#4A0E17] mb-1.5"
              >
                Price in PKR
              </label>
              <div className="relative">
                <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-xs font-bold text-[#4A0E17]">
                  Rs.
                </span>
                <input
                  id="ad-price"
                  type="number"
                  required
                  min={100}
                  value={price}
                  onChange={(e) => setPrice(e.target.value)}
                  placeholder="25000"
                  className="w-full h-11 pl-11 pr-4 rounded-xl bg-[#EFE0CE]/70 border border-[#4A0E17]/12 text-sm text-[#2D090E] tabular-nums focus:outline-none focus:ring-2 focus:ring-[#4A0E17]/30 focus:bg-white"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="ad-category"
                className="block text-xs font-semibold text-[#4A0E17] mb-1.5"
              >
                Category
              </label>
              <select
                id="ad-category"
                value={category}
                onChange={(e) => setCategory(e.target.value as CategoryId)}
                className="w-full h-11 px-3.5 rounded-xl bg-[#EFE0CE]/70 border border-[#4A0E17]/12 text-sm text-[#2D090E] focus:outline-none focus:ring-2 focus:ring-[#4A0E17]/30"
              >
                {CATEGORIES.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.label}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Condition selector */}
          <div>
            <span className="block text-xs font-semibold text-[#4A0E17] mb-1.5">Condition</span>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              {CONDITIONS.map((cond) => (
                <button
                  key={cond}
                  type="button"
                  onClick={() => setCondition(cond)}
                  className={`py-2 px-3 rounded-xl text-xs font-semibold border transition-colors cursor-pointer ${
                    condition === cond
                      ? 'bg-[#4A0E17] text-[#FAF3EB] border-[#4A0E17]'
                      : 'bg-[#EFE0CE]/60 text-[#2D090E] border-[#4A0E17]/12 hover:bg-[#EFE0CE]'
                  }`}
                >
                  {cond}
                </button>
              ))}
            </div>
          </div>

          {/* Clothing / Size Toggle */}
          <div className="p-3.5 rounded-2xl bg-[#EFE0CE]/45 border border-[#4A0E17]/12 space-y-3">
            <div className="flex items-center justify-between gap-3">
              <div>
                <span className="block text-xs font-semibold text-[#4A0E17]">
                  Clothing / Size
                </span>
                <span className="block text-[11px] text-[#6F4E52]">
                  Enable if this item comes in clothing sizes
                </span>
              </div>
              <button
                type="button"
                role="switch"
                aria-checked={hasClothingSizes}
                onClick={() => setHasClothingSizes((prev) => !prev)}
                className={`relative inline-flex h-6 w-11 shrink-0 items-center rounded-full transition-colors cursor-pointer ${
                  hasClothingSizes ? 'bg-[#4A0E17]' : 'bg-[#4A0E17]/25'
                }`}
              >
                <span
                  className={`inline-block h-4 w-4 transform rounded-full bg-[#FAF3EB] transition-transform ${
                    hasClothingSizes ? 'translate-x-6' : 'translate-x-1'
                  }`}
                />
              </button>
            </div>

            {hasClothingSizes && (
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 pt-1">
                {(['Small', 'Medium', 'Large', 'Extra Large'] as const).map((size) => (
                  <button
                    key={size}
                    type="button"
                    onClick={() => setSelectedSize(size)}
                    className={`py-2 px-3 rounded-xl text-xs font-semibold border transition-colors cursor-pointer ${
                      selectedSize === size
                        ? 'bg-[#4A0E17] text-[#FAF3EB] border-[#4A0E17]'
                        : 'bg-white/80 text-[#2D090E] border-[#4A0E17]/12 hover:bg-[#EFE0CE]'
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Seller Student Details */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5 pt-1">
            <div>
              <label
                htmlFor="ad-seller-name"
                className="block text-xs font-semibold text-[#4A0E17] mb-1.5"
              >
                Seller Name
              </label>
              <input
                id="ad-seller-name"
                type="text"
                required
                value={sellerName}
                onChange={(e) => setSellerName(e.target.value)}
                placeholder="e.g. Ali Imran"
                className="w-full h-11 px-3.5 rounded-xl bg-[#EFE0CE]/70 border border-[#4A0E17]/12 text-sm text-[#2D090E] focus:outline-none focus:ring-2 focus:ring-[#4A0E17]/30 focus:bg-white"
              />
            </div>

            <div>
              <label
                htmlFor="ad-department"
                className="block text-xs font-semibold text-[#4A0E17] mb-1.5"
              >
                Department
              </label>
              <input
                id="ad-department"
                type="text"
                required
                value={department}
                onChange={(e) => setDepartment(e.target.value)}
                placeholder="e.g. BSCS"
                className="w-full h-11 px-3.5 rounded-xl bg-[#EFE0CE]/70 border border-[#4A0E17]/12 text-sm text-[#2D090E] focus:outline-none focus:ring-2 focus:ring-[#4A0E17]/30 focus:bg-white"
              />
            </div>

            <div>
              <label
                htmlFor="ad-whatsapp"
                className="block text-xs font-semibold text-[#4A0E17] mb-1.5"
              >
                WhatsApp Number
              </label>
              <input
                id="ad-whatsapp"
                type="tel"
                required
                value={whatsapp}
                onChange={(e) => setWhatsapp(e.target.value)}
                placeholder="+92 300 4128950"
                className="w-full h-11 px-3.5 rounded-xl bg-[#EFE0CE]/70 border border-[#4A0E17]/12 text-sm text-[#2D090E] tabular-nums focus:outline-none focus:ring-2 focus:ring-[#4A0E17]/30 focus:bg-white"
              />
            </div>
          </div>

          <div>
            <label
              htmlFor="ad-description"
              className="block text-xs font-semibold text-[#4A0E17] mb-1.5"
            >
              Description
            </label>
            <textarea
              id="ad-description"
              rows={3}
              required
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Describe condition, box/accessories included, and preferred campus meetup time..."
              className="w-full p-3.5 rounded-xl bg-[#EFE0CE]/70 border border-[#4A0E17]/12 text-sm text-[#2D090E] placeholder:text-[#8A696D] focus:outline-none focus:ring-2 focus:ring-[#4A0E17]/30 focus:bg-white"
            />
          </div>

          {/* Multi-photo upload */}
          <div className="space-y-2.5 pt-1">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <label className="inline-flex items-center gap-2.5 px-4 py-2.5 rounded-xl bg-[#EFE0CE] hover:bg-[#E5D0B9] border border-[#4A0E17]/12 text-[#4A0E17] text-xs font-semibold cursor-pointer transition-colors">
                <Upload className="w-4 h-4" />
                <span>
                  {uploadingPhoto
                    ? 'Uploading...'
                    : imageUrls.length > 0
                    ? `Add More Photos (${imageUrls.length}/5)`
                    : 'Upload Photos (Up to 5)'}
                </span>
                <input
                  type="file"
                  accept="image/*"
                  multiple
                  disabled={imageUrls.length >= 5 || uploadingPhoto}
                  onChange={handlePhotoUpload}
                  className="sr-only"
                />
              </label>

              <span className="inline-flex items-center gap-1.5 text-[11px] text-[#6F4E52]">
                <ImagePlus className="w-3.5 h-3.5" />
                <span>Select multiple images</span>
              </span>
            </div>

            {imageUrls.length > 0 && (
              <div className="flex flex-wrap gap-2.5">
                {imageUrls.map((url, idx) => (
                  <div
                    key={`${url}-${idx}`}
                    className="relative w-16 h-16 rounded-xl overflow-hidden border border-[#4A0E17]/15 bg-[#EFE0CE]"
                  >
                    <img
                      src={url}
                      alt={`Upload ${idx + 1}`}
                      className="w-full h-full object-cover"
                    />
                    <button
                      type="button"
                      aria-label={`Remove photo ${idx + 1}`}
                      onClick={() =>
                        setImageUrls((prev) => prev.filter((_, i) => i !== idx))
                      }
                      className="absolute top-0.5 right-0.5 w-5 h-5 rounded-full bg-[#2D090E]/80 text-white flex items-center justify-center cursor-pointer"
                    >
                      <X className="w-3 h-3" />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>

          <button
            type="submit"
            className="w-full h-12 rounded-xl bg-[#D4A359] hover:bg-[#C49144] text-[#2D090E] font-bold text-sm transition-colors shadow-sm cursor-pointer"
          >
            Submit Ad for Review
          </button>
        </form>

        {/* Live Preview Column */}
        <aside className="lg:col-span-5 space-y-4">
          <div className="rounded-2xl bg-[#EFE0CE]/60 border border-[#4A0E17]/12 p-5">
            <div className="flex items-center justify-between mb-3">
              <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#4A0E17]">
                <Tag className="w-3.5 h-3.5" />
                <span>Live Card Preview</span>
              </span>
              <span className="text-[11px] text-[#6F4E52]">{condition}</span>
            </div>

            <div className="rounded-2xl overflow-hidden bg-white border border-[#4A0E17]/12 shadow-sm max-w-xs mx-auto">
              <div className="aspect-[4/3] w-full bg-[#EFE0CE] relative">
                <ProductArtwork
                  artworkKey={CATEGORY_ARTWORK_FALLBACK[category]}
                  title={title || 'Item Preview'}
                  customImageUrl={imageUrls[0]}
                />
                {imageUrls.length === 0 && (
                  <span className="absolute bottom-2 left-2 inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-black/45 text-white text-[10px]">
                    <ImagePlus className="w-3 h-3" />
                    <span>Photo Preview</span>
                  </span>
                )}
              </div>
              <div className="p-3.5">
                <h3 className="text-sm font-semibold text-[#2D090E] line-clamp-1">
                  {title.trim() || 'Your Item Title'}
                </h3>
                <p className="text-[11px] text-[#7D5C60] mt-0.5 truncate">
                  {sellerName.trim() || 'Student Seller'} · {department.trim() || 'Campus'}
                </p>
                <div className="mt-3 flex items-center justify-between gap-2">
                  <span className="text-[15px] font-bold text-[#4A0E17] tabular-nums">
                    {formatPkr(previewPrice)}
                  </span>
                  <span className="px-3 py-1.5 rounded-lg bg-[#D4A359] text-[#2D090E] text-xs font-semibold">
                    Add to Cart
                  </span>
                </div>
              </div>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
