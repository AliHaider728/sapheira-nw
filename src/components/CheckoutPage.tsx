import { ArrowLeft, CheckCircle2, Lock } from 'lucide-react';
import { useState } from 'react';
import { useStore } from '../context/StoreContext';
import { formatPrice, getProductById } from '../data/catalog';
import { ProductVisual } from './ProductVisual';
import { SiteFooter } from './SiteFooter';

const DELIVERY_OPTIONS = [
  {
    id: 'express',
    label: 'Insured Express Courier',
    detail: '2–4 business days · Signature required',
    cost: 0,
  },
  {
    id: 'armored',
    label: 'White-Glove Private Courier',
    detail: 'Scheduled hand delivery',
    cost: 120,
  },
  {
    id: 'boutique',
    label: 'Salon Collection',
    detail: 'Paris, Geneva, or New York',
    cost: 0,
  },
];

const PAYMENT_OPTIONS = [
  { id: 'card', label: 'Credit / Debit Card' },
  { id: 'wire', label: 'Private Bank Wire' },
  { id: 'salon', label: 'Reserve & Pay in Salon' },
];

export function CheckoutPage() {
  const {
    cart,
    subtotal,
    promoCode,
    discountAmount,
    total,
    lastOrder,
    setLastOrder,
    clearCart,
    navigate,
  } = useStore();

  const [customerName, setCustomerName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [city, setCity] = useState('');
  const [postalCode, setPostalCode] = useState('');
  const [country, setCountry] = useState('United States');
  const [deliveryId, setDeliveryId] = useState('express');
  const [paymentId, setPaymentId] = useState('card');
  const [cardLast4Input, setCardLast4Input] = useState('');
  const [formError, setFormError] = useState<string | null>(null);
  const [orderSubmitted, setOrderSubmitted] = useState(false);

  const selectedDelivery =
    DELIVERY_OPTIONS.find((d) => d.id === deliveryId) || DELIVERY_OPTIONS[0];
  const grandTotal = total + selectedDelivery.cost;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (
      !customerName.trim() ||
      !email.trim() ||
      !email.includes('@') ||
      !address.trim() ||
      !city.trim() ||
      !postalCode.trim()
    ) {
      setFormError(
        'Please complete your full name, valid email address, and shipping destination.'
      );
      return;
    }

    setFormError(null);
    const items = cart.map((item) => ({
      product: getProductById(item.productId),
      size: item.size,
      quantity: item.quantity,
    }));

    const orderNumber = `SAP-${Math.floor(100000 + Math.random() * 900000)}`;
    const selectedPayment =
      PAYMENT_OPTIONS.find((p) => p.id === paymentId) || PAYMENT_OPTIONS[0];

    setLastOrder({
      orderNumber,
      placedAt: new Date().toLocaleDateString('en-US', {
        month: 'long',
        day: 'numeric',
        year: 'numeric',
      }),
      customerName: customerName.trim(),
      email: email.trim(),
      shippingAddress: address.trim(),
      city: city.trim(),
      postalCode: postalCode.trim(),
      country: country.trim(),
      deliveryMethod: selectedDelivery.label,
      paymentMethod:
        paymentId === 'card' && cardLast4Input.trim().length >= 4
          ? `Card ending in ${cardLast4Input.replace(/\D/g, '').slice(-4)}`
          : selectedPayment.label,
      items,
      subtotal,
      discount: discountAmount,
      shipping: selectedDelivery.cost,
      total: grandTotal,
    });

    clearCart();
    setOrderSubmitted(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (orderSubmitted && lastOrder) {
    return (
      <div className="page-enter flex min-h-screen flex-col bg-[#e9edf5] text-[#070d1c]">
        <section className="border-b border-white/10 bg-[#020610] text-white">
          <div className="mx-auto max-w-[1440px] px-5 py-12 md:px-11 md:py-16">
            <p className="text-[12px] tracking-[0.34em] text-[#b89b5e] uppercase">
              Reservation Confirmed
            </p>
            <h1 className="mt-3 text-[38px] font-black leading-[1.05] tracking-[-0.02em] text-white md:text-[54px]">
              Thank You, {lastOrder.customerName.split(' ')[0]}
            </h1>
          </div>
        </section>

        <main className="mx-auto w-full max-w-[920px] flex-1 px-5 py-14 md:px-8 md:py-20">
          <div className="rounded-[24px] border border-[#070d1c]/12 bg-white/80 p-7 md:p-11">
            <div className="flex flex-col items-start gap-4 border-b border-[#070d1c]/12 pb-7 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-center gap-3.5">
                <CheckCircle2
                  className="h-9 w-9 shrink-0 text-[#1e3a8a]"
                  strokeWidth={1.6}
                />
                <div>
                  <div className="text-[13px] tracking-[0.14em] text-[#4d5568] uppercase">
                    Order Reference
                  </div>
                  <div className="text-[24px] font-bold text-[#070d1c] tabular-nums">
                    {lastOrder.orderNumber}
                  </div>
                </div>
              </div>
              <div className="text-[14px] text-[#4d5568]">
                {lastOrder.placedAt}
              </div>
            </div>

            <div className="mt-7 grid grid-cols-1 gap-6 border-b border-[#070d1c]/12 pb-7 text-[14.5px] sm:grid-cols-2">
              <div>
                <div className="text-[12px] tracking-[0.2em] text-[#4d5568] uppercase">
                  Shipping Destination
                </div>
                <p className="mt-2 leading-[1.6] text-[#070d1c]">
                  {lastOrder.customerName}
                  <br />
                  {lastOrder.shippingAddress}
                  <br />
                  {lastOrder.city}, {lastOrder.postalCode}
                  <br />
                  {lastOrder.country}
                </p>
              </div>
              <div>
                <div className="text-[12px] tracking-[0.2em] text-[#4d5568] uppercase">
                  Delivery &amp; Payment
                </div>
                <p className="mt-2 leading-[1.6] text-[#070d1c]">
                  {lastOrder.deliveryMethod}
                  <br />
                  {lastOrder.paymentMethod}
                  <br />
                  <span className="text-[#4d5568]">{lastOrder.email}</span>
                </p>
              </div>
            </div>

            <div className="mt-7 divide-y divide-[#070d1c]/10">
              {lastOrder.items.map((item) => (
                <div
                  key={`${item.product.id}-${item.size}`}
                  className="flex items-center gap-4 py-4"
                >
                  <div className="h-16 w-16 shrink-0 overflow-hidden rounded-xl border border-[#070d1c]/10 bg-[#00030e]">
                    <ProductVisual item={item.product} />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="text-[17px] font-bold text-[#070d1c]">
                      {item.product.name}
                    </div>
                    <div className="text-[13px] text-[#4d5568]">
                      {item.product.sizeLabel}: {item.size} · Qty {item.quantity}
                    </div>
                  </div>
                  <div className="text-[16px] font-semibold text-[#070d1c] tabular-nums">
                    {formatPrice(item.product.price * item.quantity)}
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-6 space-y-2 border-t border-[#070d1c]/12 pt-5 text-[15px]">
              <div className="flex justify-between text-[#4d5568]">
                <span>Subtotal</span>
                <span className="tabular-nums">
                  {formatPrice(lastOrder.subtotal)}
                </span>
              </div>
              {lastOrder.discount > 0 && (
                <div className="flex justify-between text-[#1e3a8a]">
                  <span>Privilege Discount</span>
                  <span className="tabular-nums">
                    −{formatPrice(lastOrder.discount)}
                  </span>
                </div>
              )}
              <div className="flex justify-between text-[#4d5568]">
                <span>Shipping</span>
                <span className="tabular-nums">
                  {lastOrder.shipping === 0
                    ? 'Complimentary'
                    : formatPrice(lastOrder.shipping)}
                </span>
              </div>
              <div className="flex justify-between pt-2 text-[22px] font-bold text-[#070d1c]">
                <span>Total</span>
                <span className="tabular-nums">
                  {formatPrice(lastOrder.total)}
                </span>
              </div>
            </div>

            <div className="mt-9 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => navigate('shop')}
                className="cursor-pointer rounded-full border-none bg-[#b89b5e] px-7 py-3 text-[15px] font-medium text-white transition-all duration-300 hover:brightness-110"
              >
                Continue Exploring
              </button>
              <button
                type="button"
                onClick={() => navigate('home')}
                className="cursor-pointer rounded-full border border-[#070d1c]/75 bg-transparent px-7 py-3 text-[15px] text-[#070d1c] transition-colors hover:bg-[#070d1c] hover:text-white"
              >
                Return Home
              </button>
            </div>
          </div>
        </main>

        <SiteFooter tone="light" />
      </div>
    );
  }

  return (
    <div className="page-enter flex min-h-screen flex-col bg-[#e9edf5] text-[#070d1c]">
      <section className="border-b border-white/10 bg-[#020610] text-white">
        <div className="mx-auto max-w-[1440px] px-5 py-12 md:px-11 md:py-16">
          <button
            type="button"
            onClick={() => navigate('cart')}
            className="mb-5 inline-flex cursor-pointer items-center gap-2 bg-transparent p-0 text-[13.5px] text-white/65 transition-colors hover:text-white"
          >
            <ArrowLeft className="h-4 w-4" strokeWidth={1.7} />
            <span>Back to Bag</span>
          </button>
          <p className="text-[12px] tracking-[0.34em] text-[#b89b5e] uppercase">
            Private Order
          </p>
          <h1 className="mt-2.5 text-[40px] font-black leading-[1.04] tracking-[-0.02em] text-white md:text-[56px]">
            Checkout
          </h1>
        </div>
      </section>

      <main className="mx-auto w-full max-w-[1440px] flex-1 px-5 py-12 md:px-11 md:py-16">
        {cart.length === 0 ? (
          <div className="mx-auto max-w-[520px] py-16 text-center">
            <h2 className="text-[30px] font-bold text-[#070d1c]">
              No pieces ready for checkout
            </h2>
            <p className="mt-3 text-[15.5px] text-[#4d5568]">
              Select a sapphire creation from the collection to begin your
              order.
            </p>
            <button
              type="button"
              onClick={() => navigate('shop')}
              className="mt-7 cursor-pointer rounded-full border-none bg-[#b89b5e] px-8 py-3 text-[15.5px] font-medium text-white transition-all hover:brightness-110"
            >
              Browse Shop
            </button>
          </div>
        ) : (
          <form
            onSubmit={handleSubmit}
            className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-14"
          >
            {/* Left form column */}
            <div className="space-y-10 lg:col-span-7">
              {formError && (
                <div
                  role="alert"
                  className="rounded-2xl border border-[#7f1d1d]/30 bg-red-50 px-5 py-3.5 text-[14px] text-[#7f1d1d]"
                >
                  {formError}
                </div>
              )}

              {/* Contact */}
              <div>
                <h2 className="text-[24px] font-bold text-[#070d1c]">
                  01. Contact Details
                </h2>
                <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div className="sm:col-span-2">
                    <label className="text-[12.5px] tracking-[0.1em] text-[#4d5568] uppercase">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                      placeholder="Clara Beaumont"
                      className="mt-1.5 h-12 w-full rounded-xl border border-[#070d1c]/20 bg-white px-4 text-[15px] text-[#070d1c] placeholder:text-[#4d5568]/45 focus:border-[#1e3a8a] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="text-[12.5px] tracking-[0.1em] text-[#4d5568] uppercase">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="clara@example.com"
                      className="mt-1.5 h-12 w-full rounded-xl border border-[#070d1c]/20 bg-white px-4 text-[15px] text-[#070d1c] placeholder:text-[#4d5568]/45 focus:border-[#1e3a8a] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="text-[12.5px] tracking-[0.1em] text-[#4d5568] uppercase">
                      Telephone
                    </label>
                    <input
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+1 (555) 204-8890"
                      className="mt-1.5 h-12 w-full rounded-xl border border-[#070d1c]/20 bg-white px-4 text-[15px] text-[#070d1c] placeholder:text-[#4d5568]/45 focus:border-[#1e3a8a] focus:outline-none"
                    />
                  </div>
                </div>
              </div>

              {/* Shipping */}
              <div className="border-t border-[#070d1c]/12 pt-9">
                <h2 className="text-[24px] font-bold text-[#070d1c]">
                  02. Delivery Address
                </h2>
                <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div className="sm:col-span-2">
                    <label className="text-[12.5px] tracking-[0.1em] text-[#4d5568] uppercase">
                      Street Address *
                    </label>
                    <input
                      type="text"
                      required
                      value={address}
                      onChange={(e) => setAddress(e.target.value)}
                      placeholder="14 Place Vendôme, Suite 4"
                      className="mt-1.5 h-12 w-full rounded-xl border border-[#070d1c]/20 bg-white px-4 text-[15px] text-[#070d1c] placeholder:text-[#4d5568]/45 focus:border-[#1e3a8a] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="text-[12.5px] tracking-[0.1em] text-[#4d5568] uppercase">
                      City *
                    </label>
                    <input
                      type="text"
                      required
                      value={city}
                      onChange={(e) => setCity(e.target.value)}
                      placeholder="New York"
                      className="mt-1.5 h-12 w-full rounded-xl border border-[#070d1c]/20 bg-white px-4 text-[15px] text-[#070d1c] placeholder:text-[#4d5568]/45 focus:border-[#1e3a8a] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="text-[12.5px] tracking-[0.1em] text-[#4d5568] uppercase">
                      Postal Code *
                    </label>
                    <input
                      type="text"
                      required
                      value={postalCode}
                      onChange={(e) => setPostalCode(e.target.value)}
                      placeholder="10021"
                      className="mt-1.5 h-12 w-full rounded-xl border border-[#070d1c]/20 bg-white px-4 text-[15px] text-[#070d1c] placeholder:text-[#4d5568]/45 focus:border-[#1e3a8a] focus:outline-none"
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <label className="text-[12.5px] tracking-[0.1em] text-[#4d5568] uppercase">
                      Country
                    </label>
                    <input
                      type="text"
                      value={country}
                      onChange={(e) => setCountry(e.target.value)}
                      className="mt-1.5 h-12 w-full rounded-xl border border-[#070d1c]/20 bg-white px-4 text-[15px] text-[#070d1c] focus:border-[#1e3a8a] focus:outline-none"
                    />
                  </div>
                </div>
              </div>

              {/* Delivery method */}
              <div className="border-t border-[#070d1c]/12 pt-9">
                <h2 className="text-[24px] font-bold text-[#070d1c]">
                  03. Delivery Method
                </h2>
                <div className="mt-5 space-y-3">
                  {DELIVERY_OPTIONS.map((opt) => {
                    const active = opt.id === deliveryId;
                    return (
                      <label
                        key={opt.id}
                        className={`flex cursor-pointer items-center justify-between gap-4 rounded-2xl border px-5 py-4 transition-all ${
                          active
                            ? 'border-[#1e3a8a] bg-white'
                            : 'border-[#070d1c]/16 bg-white/50 hover:border-[#070d1c]/35'
                        }`}
                      >
                        <div className="flex items-center gap-3.5">
                          <input
                            type="radio"
                            name="delivery"
                            checked={active}
                            onChange={() => setDeliveryId(opt.id)}
                            className="h-4 w-4 accent-[#1e3a8a]"
                          />
                          <div>
                            <div className="text-[15.5px] font-semibold text-[#070d1c]">
                              {opt.label}
                            </div>
                            <div className="text-[13px] text-[#4d5568]">
                              {opt.detail}
                            </div>
                          </div>
                        </div>
                        <span className="text-[14.5px] font-medium text-[#070d1c] tabular-nums">
                          {opt.cost === 0
                            ? 'Complimentary'
                            : formatPrice(opt.cost)}
                        </span>
                      </label>
                    );
                  })}
                </div>
              </div>

              {/* Payment method */}
              <div className="border-t border-[#070d1c]/12 pt-9">
                <h2 className="text-[24px] font-bold text-[#070d1c]">
                  04. Payment Preference
                </h2>
                <div className="mt-5 flex flex-wrap gap-2.5">
                  {PAYMENT_OPTIONS.map((opt) => {
                    const active = opt.id === paymentId;
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => setPaymentId(opt.id)}
                        className={`cursor-pointer rounded-full border px-5 py-2.5 text-[14px] transition-all ${
                          active
                            ? 'border-[#070d1c] bg-[#070d1c] text-white'
                            : 'border-[#070d1c]/22 bg-white/60 text-[#070d1c] hover:border-[#070d1c]/60'
                        }`}
                      >
                        {opt.label}
                      </button>
                    );
                  })}
                </div>

                {paymentId === 'card' && (
                  <div className="mt-5 grid grid-cols-1 gap-4 rounded-2xl border border-[#070d1c]/12 bg-white/75 p-5 sm:grid-cols-2">
                    <div className="sm:col-span-2">
                      <label className="text-[12px] tracking-[0.12em] text-[#4d5568] uppercase">
                        Card Number (Demo Reservation)
                      </label>
                      <input
                        type="text"
                        inputMode="numeric"
                        maxLength={19}
                        value={cardLast4Input}
                        onChange={(e) => setCardLast4Input(e.target.value)}
                        placeholder="4242 •••• •••• 4242"
                        className="mt-1.5 h-11 w-full rounded-xl border border-[#070d1c]/20 bg-white px-4 text-[14.5px] text-[#070d1c] placeholder:text-[#4d5568]/45 focus:border-[#1e3a8a] focus:outline-none tabular-nums"
                      />
                    </div>
                    <p className="text-[12.5px] text-[#4d5568] sm:col-span-2">
                      No real payment is charged in this storefront preview.
                    </p>
                  </div>
                )}
              </div>
            </div>

            {/* Right summary column */}
            <aside className="rounded-[24px] border border-[#070d1c]/12 bg-white/80 p-7 backdrop-blur-sm lg:sticky lg:top-28 lg:col-span-5 md:p-8">
              <h2 className="text-[24px] font-bold text-[#070d1c]">
                Order Summary
              </h2>

              <div className="mt-6 divide-y divide-[#070d1c]/10 border-y border-[#070d1c]/10">
                {cart.map((item) => {
                  const product = getProductById(item.productId);
                  return (
                    <div
                      key={`${item.productId}-${item.size}`}
                      className="flex items-center gap-4 py-4"
                    >
                      <div className="h-16 w-16 shrink-0 overflow-hidden rounded-xl border border-[#070d1c]/10 bg-[#00030e]">
                        <ProductVisual item={product} />
                      </div>
                      <div className="min-w-0 flex-1">
                        <div className="truncate text-[16px] font-bold text-[#070d1c]">
                          {product.name}
                        </div>
                        <div className="text-[12.5px] text-[#4d5568]">
                          {item.size} · Qty {item.quantity}
                        </div>
                      </div>
                      <div className="shrink-0 text-[15px] font-semibold text-[#070d1c] tabular-nums">
                        {formatPrice(product.price * item.quantity)}
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="mt-5 space-y-3 border-b border-[#070d1c]/12 pb-5 text-[15px]">
                <div className="flex justify-between text-[#4d5568]">
                  <span>Subtotal</span>
                  <span className="font-medium text-[#070d1c] tabular-nums">
                    {formatPrice(subtotal)}
                  </span>
                </div>
                {promoCode && discountAmount > 0 && (
                  <div className="flex justify-between text-[#1e3a8a]">
                    <span>Privilege ({promoCode})</span>
                    <span className="tabular-nums">
                      −{formatPrice(discountAmount)}
                    </span>
                  </div>
                )}
                <div className="flex justify-between text-[#4d5568]">
                  <span>Delivery</span>
                  <span className="font-medium text-[#070d1c] tabular-nums">
                    {selectedDelivery.cost === 0
                      ? 'Complimentary'
                      : formatPrice(selectedDelivery.cost)}
                  </span>
                </div>
              </div>

              <div className="mt-5 flex items-baseline justify-between">
                <span className="text-[16px] font-semibold text-[#070d1c]">
                  Total
                </span>
                <span className="text-[28px] font-bold text-[#070d1c] tabular-nums">
                  {formatPrice(grandTotal)}
                </span>
              </div>

              <button
                type="submit"
                className="mt-7 flex h-12 w-full cursor-pointer items-center justify-center gap-2 rounded-full border-none bg-[#b89b5e] text-[16px] font-medium text-white transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:brightness-110 active:scale-[0.98]"
              >
                <Lock className="h-4 w-4" strokeWidth={1.8} />
                <span>Place Order · {formatPrice(grandTotal)}</span>
              </button>
            </aside>
          </form>
        )}
      </main>

      <SiteFooter tone="light" />
    </div>
  );
}
