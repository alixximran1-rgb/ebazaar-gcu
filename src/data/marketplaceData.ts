import type {
  CampusMeetupPoint,
  CategoryId,
  ChatThread,
  DeliveryZone,
  Listing,
  NotificationItem,
  OrderRecord,
  PendingAd,
} from '../types';

export interface CategoryMeta {
  id: CategoryId;
  label: string;
  shortLabel: string;
  iconName:
    | 'Smartphone'
    | 'Laptop'
    | 'Shirt'
    | 'Home'
    | 'Car'
    | 'Briefcase'
    | 'Dumbbell'
    | 'Armchair'
    | 'Coffee'
    | 'LayoutGrid';
}

export const CATEGORIES: CategoryMeta[] = [
  { id: 'mobiles', label: 'Mobiles & Tablets', shortLabel: 'Mobiles & Tablets', iconName: 'Smartphone' },
  { id: 'electronics', label: 'Electronics', shortLabel: 'Electronics', iconName: 'Laptop' },
  { id: 'fashion', label: 'Fashion & Clothing', shortLabel: 'Fashion & Clothing', iconName: 'Shirt' },
  { id: 'home', label: 'Home & Living', shortLabel: 'Home & Living', iconName: 'Home' },
  { id: 'vehicles', label: 'Vehicles', shortLabel: 'Vehicles', iconName: 'Car' },
  { id: 'jobs', label: 'Jobs & Services', shortLabel: 'Jobs & Services', iconName: 'Briefcase' },
  { id: 'sports', label: 'Sports & Hobbies', shortLabel: 'Sports & Hobbies', iconName: 'Dumbbell' },
  { id: 'furniture', label: 'Furniture', shortLabel: 'Furniture', iconName: 'Armchair' },
  { id: 'food', label: 'Food & More', shortLabel: 'Food & More', iconName: 'Coffee' },
  { id: 'more', label: 'More', shortLabel: 'More', iconName: 'LayoutGrid' },
];

export const PAKISTAN_CITIES = [
  'All Cities',
  'Lahore',
  'Karachi',
  'Islamabad',
  'Rawalpindi',
  'Faisalabad',
  'Multan',
  'Peshawar',
];

export const CAMPUS_MEETUP_POINTS: CampusMeetupPoint[] = [
  'Main Gate',
  'Clock Tower',
  'Bukhari Auditorium',
  'Library',
  'Hostel',
];

export const DELIVERY_ZONES: {
  id: DeliveryZone;
  label: string;
  description: string;
  feePkr: number;
}[] = [
  {
    id: 'gcu',
    label: 'GCU & Radius',
    description: 'Free campus meetup or nearby radius delivery',
    feePkr: 0,
  },
  {
    id: 'lahore',
    label: 'Lahore',
    description: 'Same/next-day Lahore courier delivery',
    feePkr: 100,
  },
  {
    id: 'pakistan',
    label: 'Rest of Pakistan',
    description: 'Tracked nationwide courier delivery',
    feePkr: 300,
  },
];

export const ADMIN_WHATSAPP_NUMBER = '923169599762';

export function formatPkr(amount: number): string {
  return `Rs. ${amount.toLocaleString('en-PK')}`;
}

export function buildWhatsAppLink(phoneRaw: string, message: string): string {
  const digits = phoneRaw.replace(/[^\d]/g, '');
  const normalized = digits.startsWith('0') ? `92${digits.slice(1)}` : digits || ADMIN_WHATSAPP_NUMBER;
  return `https://wa.me/${normalized}?text=${encodeURIComponent(message)}`;
}

export const INITIAL_LISTINGS: Listing[] = [
  {
    id: 'gh-101',
    title: 'AirPods Pro 2nd Gen (ANC)',
    pricePkr: 4500,
    costPricePkr: 3200,
    negotiable: false,
    category: 'mobiles',
    condition: 'Brand New',
    city: 'Lahore',
    neighborhood: 'GCU Campus',
    postedAt: '2 hours ago',
    description:
      'High-grade AirPods Pro 2nd Gen with Active Noise Cancellation, spatial audio, USB-C MagSafe case, and spare ear tips.',
    artworkKey: 'airpods',
    featured: true,
    status: 'active',
    specs: ['USB-C MagSafe Case', 'Active Noise Cancellation', 'Box Packed'],
    seller: {
      id: 'gothic-hub',
      name: 'Gothic Hub',
      city: 'Lahore',
      memberSince: '2026',
      verified: true,
      rating: 4.9,
      responseTime: 'Typically replies in 10 mins',
    },
  },
  {
    id: 'gh-102',
    title: "Classic Chronograph Men's Watch",
    pricePkr: 3800,
    costPricePkr: 2600,
    negotiable: false,
    category: 'fashion',
    condition: 'Brand New',
    city: 'Lahore',
    neighborhood: 'GCU Campus',
    postedAt: '3 hours ago',
    description:
      'Stainless steel strap chronograph wristwatch with water-resistant case and gift box. Ideal for daily campus wear.',
    artworkKey: 'watch',
    featured: true,
    status: 'active',
    specs: ['Stainless Steel', 'Water Resistant', 'Gift Box Included'],
    seller: {
      id: 'gothic-hub',
      name: 'Gothic Hub',
      city: 'Lahore',
      memberSince: '2026',
      verified: true,
      rating: 4.9,
      responseTime: 'Typically replies in 10 mins',
    },
  },
  {
    id: 'gh-103',
    title: 'Anker 20,000mAh Fast Power Bank',
    pricePkr: 6200,
    costPricePkr: 4800,
    negotiable: false,
    category: 'mobiles',
    condition: 'Brand New',
    city: 'Lahore',
    neighborhood: 'GCU Campus',
    postedAt: '4 hours ago',
    description:
      '20,000mAh PD 22.5W fast-charging power bank with dual USB-C & USB-A ports—keeps your phone and earbuds charged all day.',
    artworkKey: 'iphone',
    featured: true,
    status: 'active',
    specs: ['20,000mAh Capacity', '22.5W Fast Charge', 'Dual Output'],
    seller: {
      id: 'gothic-hub',
      name: 'Gothic Hub',
      city: 'Lahore',
      memberSince: '2026',
      verified: true,
      rating: 4.9,
      responseTime: 'Typically replies in 10 mins',
    },
  },
  {
    id: 'gh-104',
    title: 'RGB Mechanical Gaming Keyboard',
    pricePkr: 7500,
    costPricePkr: 5800,
    negotiable: false,
    category: 'electronics',
    condition: 'Brand New',
    city: 'Lahore',
    neighborhood: 'GCU Campus',
    postedAt: '5 hours ago',
    description:
      'Compact 65% mechanical keyboard with hot-swappable tactile switches, detachable USB-C cable, and customizable RGB backlight.',
    artworkKey: 'gaming',
    featured: true,
    status: 'active',
    specs: ['65% Compact', 'Hot-Swappable', 'RGB Backlit'],
    seller: {
      id: 'gothic-hub',
      name: 'Gothic Hub',
      city: 'Lahore',
      memberSince: '2026',
      verified: true,
      rating: 4.9,
      responseTime: 'Typically replies in 10 mins',
    },
  },
  {
    id: 'gh-105',
    title: 'MacBook & Laptop Sleeve (14"-16")',
    pricePkr: 2400,
    costPricePkr: 1600,
    negotiable: false,
    category: 'electronics',
    condition: 'Brand New',
    city: 'Lahore',
    neighborhood: 'GCU Campus',
    postedAt: '1 day ago',
    description:
      'Water-resistant padded laptop sleeve with soft fleece interior and front pocket for charger, mouse, and notebook.',
    artworkKey: 'macbook',
    featured: true,
    status: 'active',
    specs: ['Water-Resistant', 'Plush Fleece Lining', 'Fits 14-16 inch'],
    seller: {
      id: 'gothic-hub',
      name: 'Gothic Hub',
      city: 'Lahore',
      memberSince: '2026',
      verified: true,
      rating: 4.9,
      responseTime: 'Typically replies in 10 mins',
    },
  },
  {
    id: 'gh-106',
    title: 'Minimalist LED Study Desk Lamp',
    pricePkr: 2900,
    costPricePkr: 1950,
    negotiable: false,
    category: 'home',
    condition: 'Brand New',
    city: 'Lahore',
    neighborhood: 'GCU Campus',
    postedAt: '1 day ago',
    description:
      'Foldable rechargeable LED study lamp with 3 color temperatures, stepless dimming, and built-in pen holder.',
    artworkKey: 'espresso',
    featured: true,
    status: 'active',
    specs: ['3 Color Modes', 'USB Rechargeable', 'Eye-Care LED'],
    seller: {
      id: 'gothic-hub',
      name: 'Gothic Hub',
      city: 'Lahore',
      memberSince: '2026',
      verified: true,
      rating: 4.9,
      responseTime: 'Typically replies in 10 mins',
    },
  },
  {
    id: 'gh-107',
    title: 'Oversized Heritage Cotton Hoodie',
    pricePkr: 3200,
    costPricePkr: 2200,
    negotiable: false,
    category: 'fashion',
    condition: 'Brand New',
    city: 'Lahore',
    neighborhood: 'GCU Campus',
    postedAt: '2 days ago',
    description:
      'Heavyweight 380GSM fleece-lined winter hoodie in deep maroon & cream tones. Comfortable unisex campus fit.',
    artworkKey: 'sofa',
    featured: true,
    status: 'active',
    specs: ['380GSM Fleece', 'Unisex Fit', 'M / L / XL'],
    seller: {
      id: 'gothic-hub',
      name: 'Gothic Hub',
      city: 'Lahore',
      memberSince: '2026',
      verified: true,
      rating: 4.9,
      responseTime: 'Typically replies in 10 mins',
    },
  },
  {
    id: 'gh-108',
    title: 'Pro Studio Tripod & Ring Light',
    pricePkr: 4200,
    costPricePkr: 3000,
    negotiable: false,
    category: 'electronics',
    condition: 'Brand New',
    city: 'Lahore',
    neighborhood: 'GCU Campus',
    postedAt: '2 days ago',
    description:
      '10-inch dimmable LED ring light with 6ft extendable tripod and phone mount for presentations and content creation.',
    artworkKey: 'camera',
    featured: true,
    status: 'active',
    specs: ['6ft Tripod', '3 Light Modes', 'Phone Holder'],
    seller: {
      id: 'gothic-hub',
      name: 'Gothic Hub',
      city: 'Lahore',
      memberSince: '2026',
      verified: true,
      rating: 4.9,
      responseTime: 'Typically replies in 10 mins',
    },
  },
];

export const INITIAL_PENDING_ADS: PendingAd[] = [
  {
    id: 'pend-201',
    title: 'TI-84 Plus CE Graphing Calculator',
    pricePkr: 19500,
    category: 'electronics',
    condition: 'Like New',
    description:
      'Color screen Texas Instruments TI-84 Plus CE in crisp condition with original USB charging cable. Ideal for Calculus, Linear Algebra, and SAT/GRE prep.',
    artworkKey: 'macbook',
    sellerName: 'Ayesha Siddiqui',
    department: 'BS Mathematics · 6th Sem',
    whatsapp: '+92 332 4190832',
    submittedAt: '18 mins ago',
  },
];

export const INITIAL_ORDERS: OrderRecord[] = [
  {
    id: 'ord-9001',
    orderNumber: '#GH-48210',
    items: [
      {
        listingId: 'eb-101',
        title: 'AirPods Pro 2nd Gen',
        pricePkr: 45000,
        quantity: 1,
        artworkKey: 'airpods',
      },
    ],
    subtotalPkr: 45000,
    deliveryZone: 'gcu',
    deliveryFeePkr: 0,
    totalPkr: 45000,
    paymentMethod: 'COD',
    buyerName: 'Zainab Raza',
    departmentRollNo: 'BBA-23-114',
    whatsapp: '+92 304 8821904',
    meetupPoint: 'Clock Tower',
    note: 'Available between 1:30 PM and 3:00 PM after Microeconomics lecture.',
    createdAt: '25 mins ago',
    status: 'Pending Confirmation',
  },
];

export const INITIAL_CHATS: ChatThread[] = [
  {
    id: 'chat-1',
    listingId: 'eb-101',
    listingTitle: 'AirPods Pro 2nd Gen',
    listingPricePkr: 45000,
    listingArtworkKey: 'airpods',
    sellerName: 'Gothic Hub Support',
    sellerCity: 'Student-Run Store Support',
    sellerVerified: true,
    unreadCount: 1,
    messages: [
      {
        id: 'm1',
        sender: 'me',
        text: 'Assalam-o-Alaikum, are the AirPods Pro 2nd Gen in stock for GCU meetup?',
        timestamp: '10:14 AM',
      },
      {
        id: 'm2',
        sender: 'seller',
        text: 'Walaikum Assalam! Yes, in stock. Free delivery at GCU Clock Tower or Main Gate, or Rs. 100 across Lahore via COD / Bank Transfer.',
        timestamp: '10:18 AM',
      },
    ],
  },
  {
    id: 'chat-2',
    listingId: 'eb-102',
    listingTitle: "Fossil Men's Watch",
    listingPricePkr: 28000,
    listingArtworkKey: 'watch',
    sellerName: 'Gothic Hub Support',
    sellerCity: 'Pakistan-Wide Delivery',
    sellerVerified: true,
    unreadCount: 0,
    messages: [
      {
        id: 'm3',
        sender: 'me',
        text: 'Hi, how much is delivery for the Fossil watch outside Lahore?',
        timestamp: 'Yesterday',
      },
      {
        id: 'm4',
        sender: 'seller',
        text: 'Nationwide Pakistan delivery is Rs. 300 via Cash on Delivery or Bank Transfer (we share bank details on WhatsApp after order confirmation).',
        timestamp: 'Yesterday',
      },
    ],
  },
];

export const INITIAL_NOTIFICATIONS: NotificationItem[] = [
  {
    id: 'n1',
    title: 'Welcome to Gothic Hub',
    body: 'Free delivery inside GCU Lahore & radius, Rs. 100 in Lahore, and Rs. 300 nationwide.',
    time: 'Today',
    read: true,
    targetTab: 'about',
  },
  {
    id: 'n2',
    title: 'COD & Bank Transfer Available',
    body: 'Browse curated student tech & essentials with Cash on Delivery or Bank Transfer.',
    time: 'Today',
    read: true,
    targetTab: 'browse',
  },
];
