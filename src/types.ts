export type TabId = 'home' | 'browse' | 'sell' | 'chat' | 'profile' | 'about' | 'terms' | 'admin';

export type CategoryId =
  | 'mobiles'
  | 'electronics'
  | 'fashion'
  | 'home'
  | 'vehicles'
  | 'jobs'
  | 'sports'
  | 'furniture'
  | 'food'
  | 'more';

export type ProductCondition = 'Brand New' | 'Like New' | 'Gently Used' | 'Used';

export type DeliveryZone = 'gcu' | 'lahore' | 'pakistan';

export type PaymentMethod = 'COD' | 'Bank Transfer';

export interface SellerInfo {
  id: string;
  name: string;
  city: string;
  department?: string;
  whatsapp?: string;
  memberSince: string;
  verified: boolean;
  rating: number;
  responseTime: string;
}

export type CampusMeetupPoint =
  | 'Main Gate'
  | 'Clock Tower'
  | 'Bukhari Auditorium'
  | 'Library'
  | 'Hostel';

export interface Listing {
  id: string;
  title: string;
  pricePkr: number;
  costPricePkr?: number;
  negotiable: boolean;
  category: CategoryId;
  condition: ProductCondition;
  city: string;
  neighborhood: string;
  postedAt: string;
  description: string;
  artworkKey: string;
  customImageUrl?: string;
  imageUrls?: string[];
  featured: boolean;
  status: 'active' | 'sold';
  isUserOwned?: boolean;
  specs?: string[];
  seller: SellerInfo;
}

export interface PendingAd {
  id: string;
  title: string;
  pricePkr: number;
  costPricePkr?: number;
  category: CategoryId;
  condition: ProductCondition;
  description: string;
  artworkKey: string;
  customImageUrl?: string;
  imageUrls?: string[];
  sellerName: string;
  department: string;
  whatsapp: string;
  submittedAt: string;
}

export interface CartItem {
  listing: Listing;
  quantity: number;
}

export interface OrderItemSummary {
  listingId: string;
  title: string;
  pricePkr: number;
  quantity: number;
  artworkKey: string;
  customImageUrl?: string;
}

export interface OrderRecord {
  id: string;
  orderNumber: string;
  items: OrderItemSummary[];
  subtotalPkr: number;
  deliveryZone: DeliveryZone;
  deliveryFeePkr: number;
  totalPkr: number;
  paymentMethod: PaymentMethod;
  buyerName: string;
  departmentRollNo?: string;
  whatsapp: string;
  meetupPoint?: CampusMeetupPoint;
  city?: string;
  deliveryAddress?: string;
  note?: string;
  createdAt: string;
  status: 'Pending Confirmation' | 'Confirmed' | 'Completed';
}

export interface ChatMessage {
  id: string;
  sender: 'me' | 'seller';
  text: string;
  timestamp: string;
}

export interface ChatThread {
  id: string;
  listingId: string;
  listingTitle: string;
  listingPricePkr: number;
  listingArtworkKey: string;
  listingCustomImageUrl?: string;
  sellerName: string;
  sellerCity: string;
  sellerVerified: boolean;
  unreadCount: number;
  messages: ChatMessage[];
}

export interface UserProfile {
  userId: string;
  email: string;
  fullName: string;
  department?: string;
  whatsapp?: string;
  savedIds: string[];
  cartItems: CartItem[];
}

export interface NotificationItem {
  id: string;
  title: string;
  body: string;
  time: string;
  read: boolean;
  targetTab?: TabId;
  listingId?: string;
}
