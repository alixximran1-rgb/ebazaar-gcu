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

export const ADMIN_WHATSAPP_NUMBER = '923004128950';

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
    id: 'eb-101',
    title: 'AirPods Pro 2nd Gen',
    pricePkr: 45000,
    negotiable: true,
    category: 'mobiles',
    condition: 'Like New',
    city: 'Lahore',
    neighborhood: 'Gulberg III',
    postedAt: '2 hours ago',
    description:
      'Original Apple AirPods Pro 2nd Generation with USB-C MagSafe charging case. Barely used for three weeks, complete box, spare ear tips, and serial verifiable on Apple Coverage.',
    artworkKey: 'airpods',
    featured: true,
    status: 'active',
    specs: ['USB-C MagSafe Case', 'Active Noise Cancellation', 'Original Box Included'],
    seller: {
      id: 'sel-hamza',
      name: 'Hamza Tariq',
      city: 'Lahore',
      department: 'BS Computer Science',
      whatsapp: '+92 301 4458921',
      memberSince: '2022',
      verified: true,
      rating: 4.9,
      responseTime: 'Typically replies in 10 mins',
    },
  },
  {
    id: 'eb-102',
    title: "Fossil Men's Watch",
    pricePkr: 28000,
    negotiable: true,
    category: 'fashion',
    condition: 'Brand New',
    city: 'Karachi',
    neighborhood: 'Clifton Block 5',
    postedAt: '4 hours ago',
    description:
      'Authentic Fossil Neutra Chronograph stainless steel watch with black dial and original presentation box. Purchased from Dubai Duty Free, never worn outside.',
    artworkKey: 'watch',
    featured: true,
    status: 'active',
    specs: ['44mm Stainless Steel', 'Chronograph Quartz', '5 ATM Water Resistant'],
    seller: {
      id: 'sel-zara',
      name: 'Zara Ahmed',
      city: 'Karachi',
      department: 'BBA (Hons)',
      whatsapp: '+92 321 8894120',
      memberSince: '2021',
      verified: true,
      rating: 4.8,
      responseTime: 'Typically replies in 15 mins',
    },
  },
  {
    id: 'eb-103',
    title: 'MacBook Air M2 256GB',
    pricePkr: 245000,
    negotiable: false,
    category: 'electronics',
    condition: 'Like New',
    city: 'Islamabad',
    neighborhood: 'Sector F-7/2',
    postedAt: '5 hours ago',
    description:
      'Apple MacBook Air 13.6-inch Midnight with M2 chip, 8GB unified memory, and 256GB SSD. Battery health at 98% with only 34 charge cycles. Original 30W charger included.',
    artworkKey: 'macbook',
    featured: true,
    status: 'active',
    specs: ['Apple M2 Chip', '98% Battery Health', '34 Charge Cycles'],
    seller: {
      id: 'sel-bilal',
      name: 'Bilal Qureshi',
      city: 'Islamabad',
      department: 'MS Data Science',
      whatsapp: '+92 333 5120944',
      memberSince: '2020',
      verified: true,
      rating: 5.0,
      responseTime: 'Typically replies in 5 mins',
    },
  },
  {
    id: 'eb-105',
    title: 'Honda Civic RS Turbo 2023',
    pricePkr: 8450000,
    negotiable: true,
    category: 'vehicles',
    condition: 'Gently Used',
    city: 'Islamabad',
    neighborhood: 'Sector E-11',
    postedAt: '1 day ago',
    description:
      'Bumper-to-bumper genuine Honda Civic RS 1.5L Turbo in Morning Mist Blue. Islamabad registered, 18,500 km driven with complete Honda dealership maintenance history.',
    artworkKey: 'civic',
    featured: true,
    status: 'active',
    specs: ['18,500 km Driven', 'Islamabad Registered', '100% Genuine Paint'],
    seller: {
      id: 'sel-usman',
      name: 'Usman Malik',
      city: 'Islamabad',
      department: 'Alumni Network',
      whatsapp: '+92 300 9114502',
      memberSince: '2019',
      verified: true,
      rating: 4.9,
      responseTime: 'Typically replies in 30 mins',
    },
  },
  {
    id: 'eb-113',
    title: 'Custom RTX 4070 Gaming Setup',
    pricePkr: 365000,
    negotiable: true,
    category: 'electronics',
    condition: 'Like New',
    city: 'Lahore',
    neighborhood: 'Johar Town',
    postedAt: '1 day ago',
    description:
      'Complete custom desktop rig with Ryzen 7 7800X3D, RTX 4070 12GB, 32GB DDR5 RAM, dual 27-inch LG UltraGear 165Hz monitors, and custom mechanical keyboard.',
    artworkKey: 'gaming',
    featured: true,
    status: 'active',
    specs: ['RTX 4070 12GB', 'Dual 165Hz Monitors', '32GB DDR5 RAM'],
    seller: {
      id: 'sel-danish',
      name: 'Danish Siddiqui',
      city: 'Lahore',
      department: 'BS Software Engineering',
      whatsapp: '+92 345 4018290',
      memberSince: '2021',
      verified: true,
      rating: 4.9,
      responseTime: 'Typically replies in 12 mins',
    },
  },
  {
    id: 'eb-104',
    title: 'iPhone 15 Pro PTA Approved',
    pricePkr: 335000,
    negotiable: true,
    category: 'mobiles',
    condition: 'Like New',
    city: 'Lahore',
    neighborhood: 'DHA Phase 5',
    postedAt: '1 day ago',
    description:
      'Natural Titanium iPhone 15 Pro 256GB, officially PTA approved with FBR receipt. Physical SIM + eSIM working seamlessly. Zero scratches, 96% battery health.',
    artworkKey: 'iphone',
    featured: true,
    status: 'active',
    specs: ['256GB Natural Titanium', 'Official PTA Approved', '96% Battery Health'],
    seller: {
      id: 'sel-saad',
      name: 'Saad Mahmood',
      city: 'Lahore',
      department: 'BS Economics',
      whatsapp: '+92 312 7781234',
      memberSince: '2023',
      verified: true,
      rating: 4.9,
      responseTime: 'Typically replies in 20 mins',
    },
  },
  {
    id: 'eb-106',
    title: 'Chiniot Carved Sheesham Sofa',
    pricePkr: 95000,
    negotiable: true,
    category: 'furniture',
    condition: 'Brand New',
    city: 'Faisalabad',
    neighborhood: 'Peoples Colony',
    postedAt: '2 days ago',
    description:
      'Hand-crafted solid Sheesham wood 5-seater drawing room sofa upholstered in warm ivory cotton-linen fabric. Direct workshop pricing with nationwide cargo option.',
    artworkKey: 'sofa',
    featured: true,
    status: 'active',
    specs: ['Solid Sheesham Frame', '5-Seater Set', 'Matte Walnut Finish'],
    seller: {
      id: 'sel-farooq',
      name: 'Farooq Timber Guild',
      city: 'Faisalabad',
      memberSince: '2021',
      verified: true,
      rating: 4.7,
      responseTime: 'Typically replies in 1 hour',
    },
  },
  {
    id: 'eb-107',
    title: 'Canon EOS R6 Body + 50mm',
    pricePkr: 380000,
    negotiable: true,
    category: 'electronics',
    condition: 'Gently Used',
    city: 'Karachi',
    neighborhood: 'PECHS Block 6',
    postedAt: '2 days ago',
    description:
      'Full-frame mirrorless Canon EOS R6 with RF 50mm f/1.8 STM lens. Shutter count under 12,000. Ideal for wedding, portrait, and commercial photography.',
    artworkKey: 'camera',
    featured: true,
    status: 'active',
    specs: ['Shutter Count < 12k', 'RF 50mm f/1.8 Included', '2 Original Batteries'],
    seller: {
      id: 'sel-aliyan',
      name: 'Aliyan Studio',
      city: 'Karachi',
      memberSince: '2020',
      verified: true,
      rating: 4.8,
      responseTime: 'Typically replies in 15 mins',
    },
  },
  {
    id: 'eb-110',
    title: 'CA English Willow Cricket Bat',
    pricePkr: 24500,
    negotiable: true,
    category: 'sports',
    condition: 'Brand New',
    city: 'Rawalpindi',
    neighborhood: 'Bahria Town Phase 7',
    postedAt: '4 days ago',
    description:
      'Grade-1 Sialkot-crafted CA Plus 15000 English willow bat, pre-knocked and fitted with factory toe guard. Balanced pickup at 2 lbs 9 oz.',
    artworkKey: 'cricket',
    featured: false,
    status: 'active',
    specs: ['Grade-1 English Willow', 'Pre-Knocked', 'Padded Cover Included'],
    seller: {
      id: 'sel-ali',
      name: 'Ali Imran',
      city: 'Lahore',
      department: 'BS Computer Science',
      whatsapp: '+92 300 4128950',
      memberSince: '2024',
      verified: true,
      rating: 4.9,
      responseTime: 'Typically replies in 10 mins',
    },
    isUserOwned: true,
  },
  {
    id: 'eb-112',
    title: 'UI/UX & Brand Design Audit',
    pricePkr: 35000,
    negotiable: true,
    category: 'jobs',
    condition: 'Brand New',
    city: 'Karachi',
    neighborhood: 'Shahrah-e-Faisal',
    postedAt: '6 days ago',
    description:
      'Complete Figma storefront design system, mobile app wireframes, and interactive prototype for Pakistani D2C brands and startups. 5-day turnaround.',
    artworkKey: 'service',
    featured: false,
    status: 'active',
    specs: ['5-Day Delivery', 'Figma Design System', '2 Revision Rounds'],
    seller: {
      id: 'sel-ali',
      name: 'Ali Imran',
      city: 'Lahore',
      department: 'BS Computer Science',
      whatsapp: '+92 300 4128950',
      memberSince: '2024',
      verified: true,
      rating: 4.9,
      responseTime: 'Typically replies in 10 mins',
    },
    isUserOwned: true,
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
    title: 'Reply from Gothic Hub Support',
    body: 'AirPods Pro 2nd Gen is in stock with Free GCU campus delivery.',
    time: '5m ago',
    read: false,
    targetTab: 'chat',
  },
  {
    id: 'n2',
    title: 'Trending in Electronics',
    body: 'MacBook Air M2 256GB is available with COD & Bank Transfer.',
    time: '1h ago',
    read: false,
    targetTab: 'browse',
    listingId: 'eb-103',
  },
];
