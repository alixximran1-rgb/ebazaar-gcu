import { createClient, type Session } from '@supabase/supabase-js';
import type {
  CampusMeetupPoint,
  CartItem,
  CategoryId,
  ChatMessage,
  ChatThread,
  DeliveryZone,
  Listing,
  OrderRecord,
  PaymentMethod,
  PendingAd,
  ProductCondition,
  UserProfile,
} from '../types';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL as string | undefined;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY as string | undefined;

export const isSupabaseConfigured = Boolean(supabaseUrl && supabaseAnonKey);

export const supabase = isSupabaseConfigured
  ? createClient(supabaseUrl!, supabaseAnonKey!)
  : null;

interface DbListingRow {
  id: string;
  title: string;
  price_pkr: number;
  cost_price_pkr?: number | null;
  category: string;
  condition: string;
  description: string;
  image_url?: string | null;
  image_urls?: string[] | null;
  artwork_key: string;
  featured: boolean;
  status: 'active' | 'sold';
  specs?: string[] | null;
  created_at: string;
}

interface DbPendingAdRow {
  id: string;
  title: string;
  supplier_price_pkr: number;
  category: string;
  condition: string;
  description: string;
  image_url?: string | null;
  image_urls?: string[] | null;
  artwork_key: string;
  supplier_name: string;
  department?: string | null;
  whatsapp: string;
  created_at: string;
}

interface DbOrderRow {
  id: string;
  order_number: string;
  items: OrderRecord['items'];
  subtotal_pkr: number;
  delivery_zone: DeliveryZone;
  delivery_fee_pkr: number;
  total_pkr: number;
  payment_method: PaymentMethod;
  buyer_name: string;
  department_roll_no?: string | null;
  whatsapp: string;
  meetup_point?: CampusMeetupPoint | null;
  city?: string | null;
  delivery_address?: string | null;
  note?: string | null;
  status: OrderRecord['status'];
  created_at: string;
}

function formatRelativeTime(iso: string): string {
  const diffMs = Date.now() - new Date(iso).getTime();
  const mins = Math.max(0, Math.floor(diffMs / 60000));
  if (mins < 1) return 'Just now';
  if (mins < 60) return `${mins}m ago`;
  const hrs = Math.floor(mins / 60);
  if (hrs < 24) return `${hrs}h ago`;
  const days = Math.floor(hrs / 24);
  return `${days}d ago`;
}

function mapListing(row: DbListingRow): Listing {
  return {
    id: row.id,
    title: row.title,
    pricePkr: row.price_pkr,
    costPricePkr: row.cost_price_pkr ?? undefined,
    negotiable: false,
    category: row.category as CategoryId,
    condition: row.condition as ProductCondition,
    city: 'Lahore',
    neighborhood: 'GCU Campus',
    postedAt: formatRelativeTime(row.created_at),
    description: row.description,
    artworkKey: row.artwork_key || 'airpods',
    customImageUrl: row.image_url ?? row.image_urls?.[0] ?? undefined,
    imageUrls: row.image_urls && row.image_urls.length > 0 ? row.image_urls : row.image_url ? [row.image_url] : [],
    featured: row.featured,
    status: row.status,
    specs: row.specs ?? [],
    seller: {
      id: 'gothic-hub',
      name: 'Gothic Hub',
      city: 'Lahore',
      memberSince: '2026',
      verified: true,
      rating: 4.9,
      responseTime: 'Typically replies in 10 mins',
    },
  };
}

function mapPendingAd(row: DbPendingAdRow): PendingAd {
  return {
    id: row.id,
    title: row.title,
    pricePkr: row.supplier_price_pkr,
    costPricePkr: row.supplier_price_pkr,
    category: row.category as CategoryId,
    condition: row.condition as ProductCondition,
    description: row.description,
    artworkKey: row.artwork_key || 'airpods',
    customImageUrl: row.image_url ?? row.image_urls?.[0] ?? undefined,
    imageUrls: row.image_urls && row.image_urls.length > 0 ? row.image_urls : row.image_url ? [row.image_url] : [],
    sellerName: row.supplier_name,
    department: row.department ?? 'Supplier',
    whatsapp: row.whatsapp,
    submittedAt: formatRelativeTime(row.created_at),
  };
}

function mapOrder(row: DbOrderRow): OrderRecord {
  return {
    id: row.id,
    orderNumber: row.order_number,
    items: row.items,
    subtotalPkr: row.subtotal_pkr,
    deliveryZone: row.delivery_zone,
    deliveryFeePkr: row.delivery_fee_pkr,
    totalPkr: row.total_pkr,
    paymentMethod: row.payment_method,
    buyerName: row.buyer_name,
    departmentRollNo: row.department_roll_no ?? undefined,
    whatsapp: row.whatsapp,
    meetupPoint: row.meetup_point ?? undefined,
    city: row.city ?? undefined,
    deliveryAddress: row.delivery_address ?? undefined,
    note: row.note ?? undefined,
    status: row.status,
    createdAt: formatRelativeTime(row.created_at),
  };
}

export async function fetchPublicListings(): Promise<Listing[] | null> {
  if (!supabase) return null;
  const { data, error } = await supabase
    .from('listings')
    .select('id,title,price_pkr,category,condition,description,image_url,image_urls,artwork_key,featured,status,specs,created_at')
    .order('created_at', { ascending: false });
  if (error || !data) return null;
  return (data as DbListingRow[]).map(mapListing);
}

export async function insertOrderDb(order: OrderRecord): Promise<OrderRecord | null> {
  if (!supabase) return null;
  const { data: sessionData } = await supabase.auth.getSession();
  const userId = sessionData.session?.user?.id ?? null;
  const { data, error } = await supabase
    .from('orders')
    .insert({
      order_number: order.orderNumber,
      user_id: userId,
      items: order.items,
      subtotal_pkr: order.subtotalPkr,
      delivery_zone: order.deliveryZone,
      delivery_fee_pkr: order.deliveryFeePkr,
      total_pkr: order.totalPkr,
      payment_method: order.paymentMethod,
      buyer_name: order.buyerName,
      department_roll_no: order.departmentRollNo ?? null,
      whatsapp: order.whatsapp,
      meetup_point: order.meetupPoint ?? null,
      city: order.city ?? null,
      delivery_address: order.deliveryAddress ?? null,
      note: order.note ?? null,
      status: order.status,
    })
    .select('*')
    .single();
  if (error || !data) return null;
  return mapOrder(data as DbOrderRow);
}

export async function lookupOrderStatusDb(orderNumber: string): Promise<{
  orderNumber: string;
  status: OrderRecord['status'];
  deliveryZone: DeliveryZone;
  paymentMethod: PaymentMethod;
  totalPkr: number;
  createdAt: string;
} | null> {
  if (!supabase) return null;
  const { data, error } = await supabase.rpc('get_order_status', {
    p_order_number: orderNumber.trim(),
  });
  if (error || !data || !Array.isArray(data) || data.length === 0) return null;
  const row = data[0] as {
    order_number: string;
    status: OrderRecord['status'];
    delivery_zone: DeliveryZone;
    payment_method: PaymentMethod;
    total_pkr: number;
    created_at: string;
  };
  return {
    orderNumber: row.order_number,
    status: row.status,
    deliveryZone: row.delivery_zone,
    paymentMethod: row.payment_method,
    totalPkr: row.total_pkr,
    createdAt: formatRelativeTime(row.created_at),
  };
}

export async function insertPendingAdDb(ad: PendingAd): Promise<PendingAd | null> {
  if (!supabase) return null;
  const { data, error } = await supabase
    .from('pending_ads')
    .insert({
      title: ad.title,
      supplier_price_pkr: ad.pricePkr,
      category: ad.category,
      condition: ad.condition,
      description: ad.description,
      image_url: ad.customImageUrl ?? ad.imageUrls?.[0] ?? null,
      image_urls: ad.imageUrls ?? (ad.customImageUrl ? [ad.customImageUrl] : []),
      artwork_key: ad.artworkKey,
      supplier_name: ad.sellerName,
      department: ad.department,
      whatsapp: ad.whatsapp,
    })
    .select('*')
    .single();
  if (error || !data) return null;
  return mapPendingAd(data as DbPendingAdRow);
}

interface DbChatThreadRow {
  id: string;
  listing_id: string;
  listing_title: string;
  listing_price_pkr: number;
  listing_artwork_key: string;
  listing_image_url?: string | null;
  buyer_session_id: string;
  created_at: string;
}

interface DbChatMessageRow {
  id: string;
  thread_id: string;
  sender: 'me' | 'seller';
  text: string;
  created_at: string;
}

export function getBuyerSessionId(): string {
  const key = 'gothichub_buyer_session_id';
  try {
    const existing = localStorage.getItem(key);
    if (existing) return existing;
    const created = `buyer-${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;
    localStorage.setItem(key, created);
    return created;
  } catch {
    return `buyer-${Date.now()}`;
  }
}

function mapChatMessages(rows: DbChatMessageRow[]): ChatMessage[] {
  return rows.map((m) => ({
    id: m.id,
    sender: m.sender,
    text: m.text,
    timestamp: new Date(m.created_at).toLocaleTimeString([], {
      hour: '2-digit',
      minute: '2-digit',
    }),
  }));
}

export async function fetchBuyerChatsDb(): Promise<ChatThread[] | null> {
  if (!supabase) return null;
  const sessionId = getBuyerSessionId();
  const { data: threads, error } = await supabase
    .from('chat_threads')
    .select('*')
    .eq('buyer_session_id', sessionId)
    .order('created_at', { ascending: false });
  if (error || !threads) return null;
  if (threads.length === 0) return [];

  const threadIds = (threads as DbChatThreadRow[]).map((t) => t.id);
  const { data: msgs } = await supabase
    .from('chat_messages')
    .select('*')
    .in('thread_id', threadIds)
    .order('created_at', { ascending: true });

  const grouped = new Map<string, DbChatMessageRow[]>();
  ((msgs ?? []) as DbChatMessageRow[]).forEach((m) => {
    const list = grouped.get(m.thread_id) ?? [];
    list.push(m);
    grouped.set(m.thread_id, list);
  });

  return (threads as DbChatThreadRow[]).map((t) => ({
    id: t.id,
    listingId: t.listing_id,
    listingTitle: t.listing_title,
    listingPricePkr: t.listing_price_pkr,
    listingArtworkKey: t.listing_artwork_key,
    listingCustomImageUrl: t.listing_image_url ?? undefined,
    sellerName: 'Gothic Hub Support',
    sellerCity: 'Student-Run Store Support',
    sellerVerified: true,
    unreadCount: 0,
    messages: mapChatMessages(grouped.get(t.id) ?? []),
  }));
}

export async function createChatThreadDb(
  listing: Listing,
  initialText: string
): Promise<ChatThread | null> {
  if (!supabase) return null;
  const sessionId = getBuyerSessionId();
  const { data: thread, error } = await supabase
    .from('chat_threads')
    .insert({
      listing_id: listing.id,
      listing_title: listing.title,
      listing_price_pkr: listing.pricePkr,
      listing_artwork_key: listing.artworkKey,
      listing_image_url: listing.customImageUrl ?? null,
      buyer_session_id: sessionId,
    })
    .select('*')
    .single();
  if (error || !thread) return null;

  const t = thread as DbChatThreadRow;
  const { data: msg } = await supabase
    .from('chat_messages')
    .insert({
      thread_id: t.id,
      sender: 'seller',
      text: initialText,
    })
    .select('*')
    .single();

  return {
    id: t.id,
    listingId: t.listing_id,
    listingTitle: t.listing_title,
    listingPricePkr: t.listing_price_pkr,
    listingArtworkKey: t.listing_artwork_key,
    listingCustomImageUrl: t.listing_image_url ?? undefined,
    sellerName: 'Gothic Hub Support',
    sellerCity: 'Student-Run Store Support',
    sellerVerified: true,
    unreadCount: 0,
    messages: msg ? mapChatMessages([msg as DbChatMessageRow]) : [],
  };
}

export async function insertChatMessageDb(
  threadId: string,
  sender: 'me' | 'seller',
  text: string
): Promise<boolean> {
  if (!supabase) return false;
  const { error } = await supabase.from('chat_messages').insert({
    thread_id: threadId,
    sender,
    text,
  });
  return !error;
}

export async function uploadProductImage(file: File): Promise<string | null> {
  if (!supabase) return null;
  const ext = file.name.split('.').pop() || 'jpg';
  const filePath = `uploads/${Date.now()}-${Math.random().toString(36).slice(2, 8)}.${ext}`;
  const { error } = await supabase.storage
    .from('product-images')
    .upload(filePath, file, { upsert: false });
  if (error) return null;
  const { data } = supabase.storage.from('product-images').getPublicUrl(filePath);
  return data.publicUrl;
}

export async function getAdminSession(): Promise<Session | null> {
  if (!supabase) return null;
  const { data } = await supabase.auth.getSession();
  const session = data.session;
  if (!session || session.user.app_metadata?.role !== 'admin') return null;
  return session;
}

export async function signInAdmin(email: string, password: string): Promise<{ error: string | null }> {
  if (!supabase) return { error: 'Supabase not configured' };
  const { data, error } = await supabase.auth.signInWithPassword({ email, password });
  if (error) return { error: error.message };
  if (data.user?.app_metadata?.role !== 'admin') {
    await supabase.auth.signOut();
    return { error: 'This account does not have Admin access.' };
  }
  return { error: null };
}

export async function getUserSession(): Promise<Session | null> {
  if (!supabase) return null;
  const { data } = await supabase.auth.getSession();
  return data.session;
}

export async function signUpUser(
  email: string,
  password: string,
  fullName: string,
  department: string,
  whatsapp: string
): Promise<{ user: UserProfile | null; error: string | null; needsEmailConfirm?: boolean }> {
  if (!supabase) return { user: null, error: 'Supabase not configured' };
  const { data, error } = await supabase.auth.signUp({
    email,
    password,
    options: { data: { full_name: fullName, department, whatsapp } },
  });
  if (error) return { user: null, error: error.message };
  if (!data.user) return { user: null, error: 'Could not create account.' };
  if (!data.session) {
    return { user: null, error: null, needsEmailConfirm: true };
  }
  const profile: UserProfile = {
    userId: data.user.id,
    email: data.user.email ?? email,
    fullName,
    department,
    whatsapp,
    savedIds: [],
    cartItems: [],
  };
  await upsertUserProfileDb(profile);
  return { user: profile, error: null };
}

export async function signInUser(
  email: string,
  password: string
): Promise<{ user: UserProfile | null; error: string | null }> {
  if (!supabase) return { user: null, error: 'Supabase not configured' };
  const { data, error } = await supabase.auth.signInWithPassword({ email, password });
  if (error || !data.user) return { user: null, error: error?.message ?? 'Sign in failed' };
  const profile = await fetchUserProfileDb(data.user.id, data.user.email ?? email);
  return { user: profile, error: null };
}

export async function signOutUser(): Promise<void> {
  if (!supabase) return;
  await supabase.auth.signOut();
}

export async function fetchUserProfileDb(userId: string, email: string): Promise<UserProfile> {
  if (!supabase) {
    return { userId, email, fullName: email.split('@')[0], savedIds: [], cartItems: [] };
  }
  const { data } = await supabase
    .from('user_profiles')
    .select('*')
    .eq('user_id', userId)
    .maybeSingle();
  if (!data) {
    return {
      userId,
      email,
      fullName: email.split('@')[0],
      savedIds: [],
      cartItems: [],
    };
  }
  const row = data as {
    full_name: string;
    department?: string | null;
    whatsapp?: string | null;
    saved_ids?: string[] | null;
    cart_items?: CartItem[] | null;
  };
  return {
    userId,
    email,
    fullName: row.full_name,
    department: row.department ?? undefined,
    whatsapp: row.whatsapp ?? undefined,
    savedIds: row.saved_ids ?? [],
    cartItems: row.cart_items ?? [],
  };
}

export async function upsertUserProfileDb(profile: UserProfile): Promise<boolean> {
  if (!supabase) return false;
  const { error } = await supabase.from('user_profiles').upsert(
    {
      user_id: profile.userId,
      full_name: profile.fullName,
      department: profile.department ?? null,
      whatsapp: profile.whatsapp ?? null,
      saved_ids: profile.savedIds,
      cart_items: profile.cartItems,
      updated_at: new Date().toISOString(),
    },
    { onConflict: 'user_id' }
  );
  return !error;
}

export async function fetchUserOrdersDb(userId: string): Promise<OrderRecord[] | null> {
  if (!supabase) return null;
  const { data, error } = await supabase
    .from('orders')
    .select('*')
    .eq('user_id', userId)
    .order('created_at', { ascending: false });
  if (error || !data) return null;
  return (data as DbOrderRow[]).map(mapOrder);
}

export async function signOutAdmin(): Promise<void> {
  if (!supabase) return;
  await supabase.auth.signOut();
}

export async function fetchAdminData(): Promise<{
  listings: Listing[];
  pendingAds: PendingAd[];
  orders: OrderRecord[];
  chats: ChatThread[];
} | null> {
  if (!supabase) return null;
  const [listingsRes, pendingRes, ordersRes, threadsRes, msgsRes] = await Promise.all([
    supabase.from('listings').select('*').order('created_at', { ascending: false }),
    supabase.from('pending_ads').select('*').order('created_at', { ascending: false }),
    supabase.from('orders').select('*').order('created_at', { ascending: false }),
    supabase.from('chat_threads').select('*').order('created_at', { ascending: false }),
    supabase.from('chat_messages').select('*').order('created_at', { ascending: true }),
  ]);
  if (listingsRes.error || pendingRes.error || ordersRes.error) return null;

  const groupedMsgs = new Map<string, DbChatMessageRow[]>();
  ((msgsRes.data ?? []) as DbChatMessageRow[]).forEach((m) => {
    const list = groupedMsgs.get(m.thread_id) ?? [];
    list.push(m);
    groupedMsgs.set(m.thread_id, list);
  });

  const adminChats: ChatThread[] = ((threadsRes.data ?? []) as DbChatThreadRow[]).map((t) => ({
    id: t.id,
    listingId: t.listing_id,
    listingTitle: t.listing_title,
    listingPricePkr: t.listing_price_pkr,
    listingArtworkKey: t.listing_artwork_key,
    listingCustomImageUrl: t.listing_image_url ?? undefined,
    sellerName: t.buyer_session_id,
    sellerCity: formatRelativeTime(t.created_at),
    sellerVerified: true,
    unreadCount: 0,
    messages: mapChatMessages(groupedMsgs.get(t.id) ?? []),
  }));

  return {
    listings: ((listingsRes.data ?? []) as DbListingRow[]).map(mapListing),
    pendingAds: ((pendingRes.data ?? []) as DbPendingAdRow[]).map(mapPendingAd),
    orders: ((ordersRes.data ?? []) as DbOrderRow[]).map(mapOrder),
    chats: adminChats,
  };
}

export async function createListingDb(listing: Omit<Listing, 'id' | 'postedAt' | 'seller' | 'city' | 'neighborhood' | 'negotiable'>): Promise<Listing | null> {
  if (!supabase) return null;
  const { data, error } = await supabase
    .from('listings')
    .insert({
      title: listing.title,
      price_pkr: listing.pricePkr,
      cost_price_pkr: listing.costPricePkr ?? null,
      category: listing.category,
      condition: listing.condition,
      description: listing.description,
      image_url: listing.customImageUrl ?? listing.imageUrls?.[0] ?? null,
      image_urls: listing.imageUrls ?? (listing.customImageUrl ? [listing.customImageUrl] : []),
      artwork_key: listing.artworkKey,
      featured: listing.featured,
      status: listing.status,
      specs: listing.specs ?? [],
    })
    .select('*')
    .single();
  if (error || !data) return null;
  return mapListing(data as DbListingRow);
}

export async function updateListingDb(
  id: string,
  updates: Partial<{
    title: string;
    pricePkr: number;
    costPricePkr: number | null;
    featured: boolean;
    status: 'active' | 'sold';
  }>
): Promise<boolean> {
  if (!supabase) return false;
  const payload: Record<string, unknown> = {};
  if (updates.title !== undefined) payload.title = updates.title;
  if (updates.pricePkr !== undefined) payload.price_pkr = updates.pricePkr;
  if (updates.costPricePkr !== undefined) payload.cost_price_pkr = updates.costPricePkr;
  if (updates.featured !== undefined) payload.featured = updates.featured;
  if (updates.status !== undefined) payload.status = updates.status;
  const { error } = await supabase.from('listings').update(payload).eq('id', id);
  return !error;
}

export async function deleteListingDb(id: string): Promise<boolean> {
  if (!supabase) return false;
  const { error } = await supabase.from('listings').delete().eq('id', id);
  return !error;
}

export async function deletePendingAdDb(id: string): Promise<boolean> {
  if (!supabase) return false;
  const { error } = await supabase.from('pending_ads').delete().eq('id', id);
  return !error;
}

export async function updateOrderStatusDb(
  id: string,
  status: OrderRecord['status']
): Promise<boolean> {
  if (!supabase) return false;
  const { error } = await supabase.from('orders').update({ status }).eq('id', id);
  return !error;
}
