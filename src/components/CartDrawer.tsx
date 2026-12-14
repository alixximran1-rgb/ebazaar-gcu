import React, { useState } from 'react';
import {
  ArrowLeft,
  Banknote,
  CheckCircle2,
  CreditCard,
  MapPin,
  MessageCircle,
  Minus,
  Plus,
  ShoppingCart,
  Trash2,
  Truck,
  X,
} from 'lucide-react';
import type {
  CampusMeetupPoint,
  CartItem,
  DeliveryZone,
  OrderRecord,
  PaymentMethod,
} from '../types';
import {
  ADMIN_WHATSAPP_NUMBER,
  buildWhatsAppLink,
  CAMPUS_MEETUP_POINTS,
  DELIVERY_ZONES,
  formatPkr,
} from '../data/marketplaceData';
import { ProductArtwork } from './Artwork';

interface CartDrawerProps {
  open: boolean;
  cartItems: CartItem[];
  onClose: () => void;
  onUpdateQty: (listingId: string, delta: number) => void;
  onRemoveItem: (listingId: string) => void;
  onPlaceOrder: (order: OrderRecord) => void;
  onViewOrders: () => void;
}

export function CartDrawer({
  open,
  cartItems,
  onClose,
  onUpdateQty,
  onRemoveItem,
  onPlaceOrder,
  onViewOrders,
}: CartDrawerProps) {
  const [step, setStep] = useState<'cart' | 'checkout' | 'confirmed'>('cart');
  const [deliveryZone, setDeliveryZone] = useState<DeliveryZone>('gcu');
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('COD');
  const [buyerName, setBuyerName] = useState('');
  const [departmentRollNo, setDepartmentRollNo] = useState('');
  const [whatsapp, setWhatsapp] = useState('');
  const [meetupPoint, setMeetupPoint] = useState<CampusMeetupPoint>('Clock Tower');
  const [city, setCity] = useState('');
  const [deliveryAddress, setDeliveryAddress] = useState('');
  const [note, setNote] = useState('');
  const [confirmedOrder, setConfirmedOrder] = useState<OrderRecord | null>(null);

  if (!open) return null;

  const totalItems = cartItems.reduce((sum, item) => sum + item.quantity, 0);
  const subtotalPkr = cartItems.reduce(
    (sum, item) => sum + item.listing.pricePkr * item.quantity,
    0
  );
  const selectedZoneMeta =
    DELIVERY_ZONES.find((z) => z.id === deliveryZone) ?? DELIVERY_ZONES[0];
  const deliveryFeePkr = selectedZoneMeta.feePkr;
  const totalPkr = subtotalPkr + deliveryFeePkr;

  const handleClose = () => {
    setStep('cart');
    setConfirmedOrder(null);
    onClose();
  };

  const handleSubmitOrder = (e: React.FormEvent) => {
    e.preventDefault();
    if (!buyerName.trim() || !whatsapp.trim() || cartItems.length === 0) {
      return;
    }
    if (deliveryZone === 'gcu' && !departmentRollNo.trim()) return;
    if (deliveryZone === 'lahore' && !deliveryAddress.trim()) return;
    if (deliveryZone === 'pakistan' && (!city.trim() || !deliveryAddress.trim())) return;

    const order: OrderRecord = {
      id: `ord-${Date.now()}`,
      orderNumber: `#GH-${Math.floor(10000 + Math.random() * 89999)}`,
      items: cartItems.map((item) => ({
        listingId: item.listing.id,
        title: item.listing.title,
        pricePkr: item.listing.pricePkr,
        quantity: item.quantity,
        artworkKey: item.listing.artworkKey,
        customImageUrl: item.listing.customImageUrl,
      })),
      subtotalPkr,
      deliveryZone,
      deliveryFeePkr,
      totalPkr,
      paymentMethod,
      buyerName: buyerName.trim(),
      departmentRollNo: deliveryZone === 'gcu' ? departmentRollNo.trim() : undefined,
      whatsapp: whatsapp.trim(),
      meetupPoint: deliveryZone === 'gcu' ? meetupPoint : undefined,
      city:
        deliveryZone === 'lahore'
          ? 'Lahore'
          : deliveryZone === 'pakistan'
          ? city.trim()
          : 'GCU Lahore',
      deliveryAddress: deliveryZone !== 'gcu' ? deliveryAddress.trim() : undefined,
      note: note.trim() || undefined,
      createdAt: 'Just now',
      status: 'Pending Confirmation',
    };

    onPlaceOrder(order);
    setConfirmedOrder(order);
    setStep('confirmed');
  };

  const whatsappSummaryText = confirmedOrder
    ? [
        `Assalam-o-Alaikum Gothic Hub Team!`,
        `Order: ${confirmedOrder.orderNumber}`,
        `Name: ${confirmedOrder.buyerName}`,
        confirmedOrder.departmentRollNo
          ? `Dept / Roll No: ${confirmedOrder.departmentRollNo}`
          : '',
        `WhatsApp: ${confirmedOrder.whatsapp}`,
        `Delivery: ${
          confirmedOrder.deliveryZone === 'gcu'
            ? `GCU Campus Meetup (${confirmedOrder.meetupPoint}) — Free`
            : `${confirmedOrder.city} (${confirmedOrder.deliveryAddress}) — ${formatPkr(
                confirmedOrder.deliveryFeePkr
              )}`
        }`,
        `Payment: ${confirmedOrder.paymentMethod}`,
        ``,
        `Items:`,
        ...confirmedOrder.items.map(
          (i) => `- ${i.title} (x${i.quantity}) — ${formatPkr(i.pricePkr * i.quantity)}`
        ),
        ``,
        `Total: ${formatPkr(confirmedOrder.totalPkr)}`,
        confirmedOrder.note ? `Note: ${confirmedOrder.note}` : '',
      ]
        .filter(Boolean)
        .join('\n')
    : '';

  const whatsappHref = buildWhatsAppLink(ADMIN_WHATSAPP_NUMBER, whatsappSummaryText);

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-labelledby="cart-drawer-title"
    >
      <div className="fixed inset-0 bg-black/55 backdrop-blur-xs" onClick={handleClose} />

      <aside className="relative z-10 w-full max-w-md bg-[#FAF3EB] border-l border-[#4A0E17]/15 shadow-2xl flex flex-col h-full">
        {/* Header */}
        <div className="px-5 py-4 border-b border-[#4A0E17]/12 flex items-center justify-between bg-[#FAF3EB]">
          <div className="flex items-center gap-2.5">
            {step === 'checkout' && (
              <button
                type="button"
                aria-label="Back to cart"
                onClick={() => setStep('cart')}
                className="w-8 h-8 rounded-full bg-[#EFE0CE] text-[#4A0E17] flex items-center justify-center cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4" />
              </button>
            )}
            <h2 id="cart-drawer-title" className="font-display text-xl font-bold text-[#4A0E17]">
              {step === 'cart'
                ? `Your Cart (${totalItems})`
                : step === 'checkout'
                ? 'Checkout & Delivery'
                : 'Order Confirmed'}
            </h2>
          </div>

          <button
            type="button"
            aria-label="Close cart drawer"
            onClick={handleClose}
            className="w-8 h-8 rounded-full bg-[#EFE0CE] text-[#4A0E17] flex items-center justify-center cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto p-5">
          {step === 'confirmed' && confirmedOrder ? (
            <div className="py-6 text-center space-y-5">
              <div className="w-14 h-14 rounded-full bg-[#4A0E17] text-[#D4A359] flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-8 h-8" />
              </div>

              <div>
                <p className="text-xs font-bold text-[#4A0E17] tabular-nums">
                  Order {confirmedOrder.orderNumber}
                </p>
                <h3 className="font-display text-2xl font-bold text-[#2D090E] mt-1">
                  Order Received
                </h3>
                <p className="text-xs text-[#6F4E52] mt-1.5 leading-relaxed max-w-xs mx-auto">
                  Your order for {confirmedOrder.items.length}{' '}
                  {confirmedOrder.items.length === 1 ? 'item' : 'items'} (
                  <strong className="text-[#4A0E17]">{formatPkr(confirmedOrder.totalPkr)}</strong>)
                  via <strong>{confirmedOrder.paymentMethod}</strong> has been logged.
                  {confirmedOrder.paymentMethod === 'Bank Transfer' &&
                    ' Our team will share bank details on WhatsApp shortly.'}
                </p>
              </div>

              {/* Order Summary Box */}
              <div className="text-left rounded-2xl bg-[#EFE0CE]/70 border border-[#4A0E17]/12 p-4 space-y-2 text-xs">
                <div className="flex justify-between">
                  <span className="text-[#6F4E52]">Buyer</span>
                  <span className="font-semibold text-[#2D090E]">
                    {confirmedOrder.buyerName}
                    {confirmedOrder.departmentRollNo ? ` (${confirmedOrder.departmentRollNo})` : ''}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#6F4E52]">Delivery</span>
                  <span className="font-semibold text-[#4A0E17] text-right">
                    {confirmedOrder.deliveryZone === 'gcu'
                      ? `GCU · ${confirmedOrder.meetupPoint} (Free)`
                      : `${confirmedOrder.city} (${formatPkr(confirmedOrder.deliveryFeePkr)})`}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#6F4E52]">Payment</span>
                  <span className="font-semibold text-[#2D090E]">
                    {confirmedOrder.paymentMethod}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#6F4E52]">WhatsApp</span>
                  <span className="font-semibold text-[#2D090E] tabular-nums">
                    {confirmedOrder.whatsapp}
                  </span>
                </div>
              </div>

              <div className="space-y-2.5 pt-1">
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full h-12 rounded-xl bg-[#1F7A4C] hover:bg-[#18633D] text-white text-sm font-bold inline-flex items-center justify-center gap-2 transition-colors shadow-sm"
                >
                  <MessageCircle className="w-4.5 h-4.5" />
                  <span>Confirm on WhatsApp</span>
                </a>

                <button
                  type="button"
                  onClick={() => {
                    handleClose();
                    onViewOrders();
                  }}
                  className="w-full h-11 rounded-xl bg-[#EFE0CE] hover:bg-[#E4CEB5] text-[#4A0E17] text-xs font-bold transition-colors cursor-pointer"
                >
                  View in My Orders
                </button>
              </div>
            </div>
          ) : step === 'checkout' ? (
            <form id="campus-order-form" onSubmit={handleSubmitOrder} className="space-y-4">
              {/* Mini Summary */}
              <div className="p-3.5 rounded-2xl bg-[#EFE0CE]/70 border border-[#4A0E17]/12 flex items-center justify-between">
                <div>
                  <p className="text-xs font-semibold text-[#4A0E17]">
                    {totalItems} {totalItems === 1 ? 'Item' : 'Items'} Selected
                  </p>
                  <p className="text-[11px] text-[#6F4E52] truncate max-w-[200px]">
                    {cartItems.map((i) => i.listing.title).join(', ')}
                  </p>
                </div>
                <span className="text-base font-bold text-[#4A0E17] tabular-nums">
                  {formatPkr(totalPkr)}
                </span>
              </div>

              {/* Delivery Zone Selector */}
              <div>
                <span className="block text-xs font-semibold text-[#4A0E17] mb-1.5">
                  Delivery Zone
                </span>
                <div className="space-y-2">
                  {DELIVERY_ZONES.map((zone) => {
                    const active = deliveryZone === zone.id;
                    return (
                      <button
                        key={zone.id}
                        type="button"
                        onClick={() => setDeliveryZone(zone.id)}
                        className={`w-full text-left px-3.5 py-2.5 rounded-xl border transition-colors cursor-pointer flex items-center justify-between gap-2 ${
                          active
                            ? 'bg-[#4A0E17] text-[#FAF3EB] border-[#4A0E17]'
                            : 'bg-white text-[#2D090E] border-[#4A0E17]/15 hover:bg-[#EFE0CE]/60'
                        }`}
                      >
                        <div className="flex items-center gap-2 min-w-0">
                          <Truck
                            className={`w-4 h-4 shrink-0 ${
                              active ? 'text-[#D4A359]' : 'text-[#4A0E17]'
                            }`}
                          />
                          <div className="min-w-0">
                            <p className="text-xs font-bold">{zone.label}</p>
                            <p
                              className={`text-[10px] truncate ${
                                active ? 'text-[#E6D4C0]' : 'text-[#6F4E52]'
                              }`}
                            >
                              {zone.description}
                            </p>
                          </div>
                        </div>
                        <span
                          className={`text-xs font-bold tabular-nums shrink-0 ${
                            active ? 'text-[#D4A359]' : 'text-[#4A0E17]'
                          }`}
                        >
                          {zone.feePkr === 0 ? 'Free' : formatPkr(zone.feePkr)}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <label
                  htmlFor="order-fullname"
                  className="block text-xs font-semibold text-[#4A0E17] mb-1"
                >
                  Full Name
                </label>
                <input
                  id="order-fullname"
                  type="text"
                  required
                  value={buyerName}
                  onChange={(e) => setBuyerName(e.target.value)}
                  placeholder="e.g. Ali Imran"
                  className="w-full h-10 px-3.5 rounded-xl bg-white border border-[#4A0E17]/15 text-sm text-[#2D090E] focus:outline-none focus:ring-2 focus:ring-[#4A0E17]/25"
                />
              </div>

              {deliveryZone === 'gcu' ? (
                <>
                  <div>
                    <label
                      htmlFor="order-dept-roll"
                      className="block text-xs font-semibold text-[#4A0E17] mb-1"
                    >
                      Department / Roll No.
                    </label>
                    <input
                      id="order-dept-roll"
                      type="text"
                      required
                      value={departmentRollNo}
                      onChange={(e) => setDepartmentRollNo(e.target.value)}
                      placeholder="e.g. BSCS-22-048"
                      className="w-full h-10 px-3.5 rounded-xl bg-white border border-[#4A0E17]/15 text-sm text-[#2D090E] focus:outline-none focus:ring-2 focus:ring-[#4A0E17]/25"
                    />
                  </div>

                  <div>
                    <span className="block text-xs font-semibold text-[#4A0E17] mb-1.5">
                      GCU Campus Meetup Point
                    </span>
                    <div className="grid grid-cols-2 gap-2">
                      {CAMPUS_MEETUP_POINTS.map((point) => (
                        <button
                          key={point}
                          type="button"
                          onClick={() => setMeetupPoint(point)}
                          className={`px-3 py-2 rounded-xl text-xs font-semibold border inline-flex items-center gap-1.5 transition-colors cursor-pointer ${
                            meetupPoint === point
                              ? 'bg-[#4A0E17] text-[#FAF3EB] border-[#4A0E17]'
                              : 'bg-[#EFE0CE]/70 text-[#2D090E] border-[#4A0E17]/12 hover:bg-[#EFE0CE]'
                          }`}
                        >
                          <MapPin className="w-3.5 h-3.5 shrink-0" />
                          <span className="truncate">{point}</span>
                        </button>
                      ))}
                    </div>
                  </div>
                </>
              ) : (
                <>
                  {deliveryZone === 'pakistan' && (
                    <div>
                      <label
                        htmlFor="order-city"
                        className="block text-xs font-semibold text-[#4A0E17] mb-1"
                      >
                        City
                      </label>
                      <input
                        id="order-city"
                        type="text"
                        required
                        value={city}
                        onChange={(e) => setCity(e.target.value)}
                        placeholder="e.g. Islamabad, Karachi, Multan"
                        className="w-full h-10 px-3.5 rounded-xl bg-white border border-[#4A0E17]/15 text-sm text-[#2D090E] focus:outline-none focus:ring-2 focus:ring-[#4A0E17]/25"
                      />
                    </div>
                  )}

                  <div>
                    <label
                      htmlFor="order-address"
                      className="block text-xs font-semibold text-[#4A0E17] mb-1"
                    >
                      {deliveryZone === 'lahore' ? 'Lahore Delivery Address' : 'Full Delivery Address'}
                    </label>
                    <input
                      id="order-address"
                      type="text"
                      required
                      value={deliveryAddress}
                      onChange={(e) => setDeliveryAddress(e.target.value)}
                      placeholder="House, street, sector / block..."
                      className="w-full h-10 px-3.5 rounded-xl bg-white border border-[#4A0E17]/15 text-sm text-[#2D090E] focus:outline-none focus:ring-2 focus:ring-[#4A0E17]/25"
                    />
                  </div>
                </>
              )}

              <div>
                <label
                  htmlFor="order-whatsapp"
                  className="block text-xs font-semibold text-[#4A0E17] mb-1"
                >
                  WhatsApp Number
                </label>
                <input
                  id="order-whatsapp"
                  type="tel"
                  required
                  value={whatsapp}
                  onChange={(e) => setWhatsapp(e.target.value)}
                  placeholder="e.g. +92 300 4128950"
                  className="w-full h-10 px-3.5 rounded-xl bg-white border border-[#4A0E17]/15 text-sm text-[#2D090E] tabular-nums focus:outline-none focus:ring-2 focus:ring-[#4A0E17]/25"
                />
              </div>

              {/* Payment Method */}
              <div>
                <span className="block text-xs font-semibold text-[#4A0E17] mb-1.5">
                  Payment Method
                </span>
                <div className="grid grid-cols-2 gap-2">
                  {(
                    [
                      { id: 'COD' as PaymentMethod, label: 'Cash on Delivery', Icon: Banknote },
                      {
                        id: 'Bank Transfer' as PaymentMethod,
                        label: 'Bank Transfer',
                        Icon: CreditCard,
                      },
                    ] as const
                  ).map(({ id, label, Icon }) => {
                    const active = paymentMethod === id;
                    return (
                      <button
                        key={id}
                        type="button"
                        onClick={() => setPaymentMethod(id)}
                        className={`px-3 py-2.5 rounded-xl text-xs font-semibold border inline-flex items-center justify-center gap-1.5 transition-colors cursor-pointer ${
                          active
                            ? 'bg-[#4A0E17] text-[#FAF3EB] border-[#4A0E17]'
                            : 'bg-[#EFE0CE]/70 text-[#2D090E] border-[#4A0E17]/12 hover:bg-[#EFE0CE]'
                        }`}
                      >
                        <Icon className="w-3.5 h-3.5 shrink-0" />
                        <span>{label}</span>
                      </button>
                    );
                  })}
                </div>
                {paymentMethod === 'Bank Transfer' && (
                  <p className="mt-1.5 text-[11px] text-[#6F4E52]">
                    Our team will share official bank/IBAN details on WhatsApp after confirmation.
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="order-note"
                  className="block text-xs font-semibold text-[#4A0E17] mb-1"
                >
                  Optional Note
                </label>
                <textarea
                  id="order-note"
                  rows={2}
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                  placeholder="Preferred delivery/meetup time, size/color notes, etc."
                  className="w-full p-3 rounded-xl bg-white border border-[#4A0E17]/15 text-xs md:text-sm text-[#2D090E] focus:outline-none focus:ring-2 focus:ring-[#4A0E17]/25"
                />
              </div>
            </form>
          ) : cartItems.length === 0 ? (
            <div className="py-16 text-center space-y-3">
              <div className="w-14 h-14 rounded-full bg-[#EFE0CE] text-[#4A0E17] flex items-center justify-center mx-auto">
                <ShoppingCart className="w-6 h-6" />
              </div>
              <h3 className="font-display text-lg font-bold text-[#2D090E]">Your cart is empty</h3>
              <p className="text-xs text-[#6F4E52] max-w-xs mx-auto">
                Add items from Featured Listings or Browse to request a campus meetup order.
              </p>
            </div>
          ) : (
            <div className="space-y-3">
              {cartItems.map(({ listing, quantity }) => (
                <div
                  key={listing.id}
                  className="p-3 rounded-2xl bg-white/90 border border-[#4A0E17]/12 flex items-center gap-3 shadow-xs"
                >
                  <div className="w-16 h-14 rounded-xl overflow-hidden bg-[#EFE0CE] shrink-0">
                    <ProductArtwork
                      artworkKey={listing.artworkKey}
                      title={listing.title}
                      customImageUrl={listing.customImageUrl}
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h4 className="text-xs font-bold text-[#2D090E] truncate">{listing.title}</h4>
                    <p className="text-xs font-bold text-[#4A0E17] tabular-nums mt-0.5">
                      {formatPkr(listing.pricePkr * quantity)}
                    </p>
                    <div className="mt-2 flex items-center gap-2">
                      <button
                        type="button"
                        aria-label={`Decrease quantity of ${listing.title}`}
                        onClick={() => onUpdateQty(listing.id, -1)}
                        className="w-6 h-6 rounded-md bg-[#EFE0CE] text-[#4A0E17] flex items-center justify-center cursor-pointer"
                      >
                        <Minus className="w-3 h-3" />
                      </button>
                      <span className="text-xs font-bold tabular-nums w-4 text-center">
                        {quantity}
                      </span>
                      <button
                        type="button"
                        aria-label={`Increase quantity of ${listing.title}`}
                        onClick={() => onUpdateQty(listing.id, 1)}
                        className="w-6 h-6 rounded-md bg-[#EFE0CE] text-[#4A0E17] flex items-center justify-center cursor-pointer"
                      >
                        <Plus className="w-3 h-3" />
                      </button>
                    </div>
                  </div>
                  <button
                    type="button"
                    aria-label={`Remove ${listing.title} from cart`}
                    onClick={() => onRemoveItem(listing.id)}
                    className="p-1.5 text-[#7D5C60] hover:text-[#4A0E17] cursor-pointer"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Sticky Footer CTA */}
        {step !== 'confirmed' && cartItems.length > 0 && (
          <div className="p-5 border-t border-[#4A0E17]/12 bg-[#FAF3EB] space-y-2.5">
            {step === 'checkout' && (
              <div className="flex items-center justify-between text-xs text-[#6F4E52]">
                <span>
                  Delivery ({selectedZoneMeta.label})
                </span>
                <span className="font-semibold text-[#4A0E17] tabular-nums">
                  {deliveryFeePkr === 0 ? 'Free' : formatPkr(deliveryFeePkr)}
                </span>
              </div>
            )}

            <div className="flex items-center justify-between text-sm font-bold text-[#4A0E17]">
              <span>Order Total</span>
              <span className="text-base tabular-nums">
                {formatPkr(step === 'checkout' ? totalPkr : subtotalPkr)}
              </span>
            </div>

            {step === 'cart' ? (
              <button
                type="button"
                onClick={() => setStep('checkout')}
                className="w-full h-12 rounded-xl bg-[#D4A359] hover:bg-[#C49144] text-[#2D090E] text-sm font-bold transition-colors shadow-sm cursor-pointer"
              >
                Proceed to Checkout
              </button>
            ) : (
              <button
                type="submit"
                form="campus-order-form"
                className="w-full h-12 rounded-xl bg-[#D4A359] hover:bg-[#C49144] text-[#2D090E] text-sm font-bold transition-colors shadow-sm cursor-pointer"
              >
                Confirm Order ({formatPkr(totalPkr)})
              </button>
            )}
          </div>
        )}
      </aside>
    </div>
  );
}
