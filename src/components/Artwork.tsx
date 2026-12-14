import React from 'react';
import {
  Armchair,
  Briefcase,
  Camera,
  Coffee,
  Dumbbell,
  Palette,
  ShoppingBag,
  Smartphone,
} from 'lucide-react';

import gcuCampusHero from '../assets/images/gcu_campus_hero.jpg';
import gcuHallHero from '../assets/images/gcu_hall_hero.jpg';
import gcuAmphitheaterHero from '../assets/images/gcu_amphitheater_hero.jpg';
import productGamingSetup from '../assets/images/product_gaming_setup_1796969110282.jpg';
import productLuxuryWatch from '../assets/images/product_luxury_watch_1796969109772.jpg';
import productAirpodsPro from '../assets/images/product_airpods_pro_1796969109493.jpg';
import productMacbookAir from '../assets/images/product_macbook_air_1796969109721.jpg';
import productHondaCivic from '../assets/images/product_honda_civic_1796969111714.jpg';
import gothicHubLogo from '../assets/images/gothic_hub_logo.jpg';
import gothicHubEmblem from '../assets/images/gothic_hub_emblem.png';

export const HERO_ARCHES_IMAGE = gcuCampusHero;
export const HERO_SLIDE_2_IMAGE = gcuHallHero;
export const HERO_SLIDE_3_IMAGE = gcuAmphitheaterHero;
export const GOTHIC_HUB_LOGO = gothicHubLogo;
export const GOTHIC_HUB_EMBLEM = gothicHubEmblem;

export const PRODUCT_PHOTO_MAP: Record<string, string> = {
  airpods: productAirpodsPro,
  watch: productLuxuryWatch,
  macbook: productMacbookAir,
  civic: productHondaCivic,
  gaming: productGamingSetup,
};

export function BrandBagLogo({
  className = 'w-10 h-10',
  invert = false,
}: {
  className?: string;
  invert?: boolean;
}) {
  const bagFill = invert ? '#5C141E' : '#4A0E17';
  const accentGold = '#D4A359';
  const handleStroke = invert ? '#D4A359' : '#4A0E17';

  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Refined structured handle */}
      <path
        d="M23 20V15.5C23 10.5294 27.0294 6.5 32 6.5C36.9706 6.5 41 10.5294 41 15.5V20"
        stroke={handleStroke}
        strokeWidth="3.6"
        strokeLinecap="round"
      />
      {/* Tailored trapezoidal tote silhouette */}
      <path
        d="M14 21.5C14 19.567 15.567 18 17.5 18H46.5C48.433 18 50 19.567 50 21.5L53 51.5C53.24 53.9 51.35 56 48.94 56H15.06C12.65 56 10.76 53.9 11 51.5L14 21.5Z"
        fill={bagFill}
        stroke={invert ? '#D4A359' : '#360910'}
        strokeWidth="1.6"
      />
      {/* Subtle inner fold rim */}
      <path
        d="M18 23.5H46"
        stroke={accentGold}
        strokeOpacity="0.35"
        strokeWidth="1.2"
        strokeLinecap="round"
      />
      {/* Monogram Seal & Serif 'E' */}
      <circle
        cx="32"
        cy="38.5"
        r="11.5"
        fill={accentGold}
        fillOpacity="0.14"
        stroke={accentGold}
        strokeWidth="1.6"
      />
      <path
        d="M27.5 33.5H36.5M27.5 38.5H34.5M27.5 43.5H36.5M28.2 33.5V43.5"
        stroke={accentGold}
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function EditorialFallbackVisual({
  artworkKey,
  title,
}: {
  artworkKey: string;
  title: string;
}) {
  const Icon =
    artworkKey === 'iphone'
      ? Smartphone
      : artworkKey === 'sofa'
      ? Armchair
      : artworkKey === 'camera'
      ? Camera
      : artworkKey === 'espresso' || artworkKey === 'foodbox'
      ? Coffee
      : artworkKey === 'cricket'
      ? Dumbbell
      : artworkKey === 'service'
      ? Palette
      : artworkKey === 'jobs'
      ? Briefcase
      : ShoppingBag;

  return (
    <div className="w-full h-full bg-gradient-to-br from-[#F3E6D8] via-[#EBD7C2] to-[#DEC2A4] flex flex-col items-center justify-center p-4 text-center relative overflow-hidden">
      <div className="absolute inset-3 rounded-lg border border-[#4A0E17]/10 pointer-events-none" />
      <div className="w-12 h-12 rounded-2xl bg-[#4A0E17]/10 border border-[#4A0E17]/15 flex items-center justify-center text-[#4A0E17] mb-2">
        <Icon className="w-6 h-6" strokeWidth={1.75} />
      </div>
      <span className="font-display text-xs font-semibold text-[#4A0E17] line-clamp-1 max-w-[180px]">
        {title}
      </span>
      <span className="text-[10px] text-[#6F4E52] mt-0.5">Gothic Hub Verified</span>
    </div>
  );
}

export function ProductArtwork({
  artworkKey,
  title,
  customImageUrl,
}: {
  artworkKey: string;
  title: string;
  customImageUrl?: string;
}) {
  const src = customImageUrl || PRODUCT_PHOTO_MAP[artworkKey];

  if (src) {
    return (
      <img
        src={src}
        alt={title}
        referrerPolicy="no-referrer"
        className="w-full h-full object-cover object-center transition-transform duration-300 group-hover:scale-[1.03]"
      />
    );
  }

  return <EditorialFallbackVisual artworkKey={artworkKey} title={title} />;
}
