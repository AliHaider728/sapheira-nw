import { ArrowRight, Minus, Plus, ShoppingBag, Trash2 } from 'lucide-react';
import { useState } from 'react';
import { useStore } from '../context/StoreContext';
import { formatPrice, getProductById } from '../data/catalog';
import { ProductVisual } from './ProductVisual';
import { SiteFooter } from './SiteFooter';

export function CartPage() {
  const {
    cart,
    subtotal,
    promoCode,
    discountRate,
    discountAmount,
    total,
    navigate,
    updateQuantity,
    removeFromCart,
    applyPromoCode,
    removePromoCode,
  } = useStore();

  const [codeInput, setCodeInput] = useState('');
  const [promoFeedback, setPromoFeedback] = useState<{
    ok: boolean;
    message: string;
  } | null>(null);

  const handlePromoSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const result = applyPromoCode(codeInput);
    setPromoFeedback(result);
    if (result.ok) setCodeInput('');
  };

  return (
    <div className="page-enter flex min-h-screen flex-col bg-[#e9edf5] text-[#070d1c]">
      {/* Dark intro band */}
      <section className="border-b border-white/10 bg-[#020610] text-white">
        <div className="mx-auto max-w-[1440px] px-5 py-12 md:px-11 md:py-16">
          <p className="text-[12px] tracking-[0.34em] text-[#b89b5e] uppercase">
            Your Selection
          </p>
          <h1 className="mt-3 text-[40px] font-black leading-[1.04] tracking-[-0.02em] text-white md:text-[58px]">
            Shopping Bag
          </h1>
        </div>
      </section>

      <main className="mx-auto w-full max-w-[1440px] flex-1 px-5 py-12 md:px-11 md:py-20">
        {cart.length === 0 ? (
          <div className="mx-auto max-w-[540px] py-16 text-center">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full border border-[#070d1c]/20 text-[#1e3a8a]">
              <ShoppingBag className="h-7 w-7" strokeWidth={1.5} />
            </div>
            <h2 className="mt-6 text-[32px] font-bold text-[#070d1c]">
              Your bag is empty
            </h2>
            <p className="mt-3 text-[16px] leading-[1.65] text-[#4d5568]">
              Discover unheated Ceylon and Madagascar sapphires hand-set in
              solid platinum and 18k white gold.
            </p>
            <button
              type="button"
              onClick={() => navigate('shop')}
              className="mt-8 inline-flex cursor-pointer items-center gap-2 rounded-full border-none bg-[#b89b5e] px-8 py-3 text-[16px] font-medium text-white transition-all duration-300 hover:brightness-110"
            >
              <span>Explore Collection</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-14">
            {/* Cart items */}
            <div className="lg:col-span-8">
              <div className="divide-y divide-[#070d1c]/14 border-y border-[#070d1c]/14">
                {cart.map((item) => {
                  const product = getProductById(item.productId);
                  return (
                    <div
                      key={`${item.productId}-${item.size}`}
                      className="flex flex-col gap-5 py-7 sm:flex-row sm:items-center"
                    >
                      <button
                        type="button"
                        onClick={() =>
                          navigate('product', { productId: product.id })
                        }
                        className="h-28 w-28 shrink-0 cursor-pointer overflow-hidden rounded-2xl border border-[#070d1c]/12 bg-[#00030e] p-0"
                      >
                        <ProductVisual item={product} />
                      </button>

                      <div className="min-w-0 flex-1">
                        <div className="text-[11px] tracking-[0.26em] text-[#1e3a8a] uppercase">
                          {product.subtitle}
                        </div>
                        <button
                          type="button"
                          onClick={() =>
                            navigate('product', { productId: product.id })
                          }
                          className="mt-1 cursor-pointer bg-transparent p-0 text-left text-[24px] font-bold text-[#070d1c] transition-colors hover:text-[#1e3a8a]"
                        >
                          {product.name}
                        </button>
                        <div className="mt-1 text-[14px] text-[#4d5568]">
                          {product.sizeLabel}: <strong className="font-medium text-[#070d1c]">{item.size}</strong>
                          <span aria-hidden="true"> · </span>
                          {product.metal}
                        </div>

                        <div className="mt-4 flex flex-wrap items-center gap-5">
                          <div className="inline-flex h-10 items-center rounded-full border border-[#070d1c]/22 bg-white/60">
                            <button
                              type="button"
                              aria-label={`Decrease quantity of ${product.name}`}
                              onClick={() =>
                                updateQuantity(
                                  item.productId,
                                  item.size,
                                  item.quantity - 1
                                )
                              }
                              className="flex h-full w-9 cursor-pointer items-center justify-center bg-transparent text-[#070d1c] hover:text-[#1e3a8a]"
                            >
                              <Minus className="h-3.5 w-3.5" />
                            </button>
                            <span className="w-7 text-center text-[14px] font-semibold tabular-nums">
                              {item.quantity}
                            </span>
                            <button
                              type="button"
                              aria-label={`Increase quantity of ${product.name}`}
                              onClick={() =>
                                updateQuantity(
                                  item.productId,
                                  item.size,
                                  item.quantity + 1
                                )
                              }
                              className="flex h-full w-9 cursor-pointer items-center justify-center bg-transparent text-[#070d1c] hover:text-[#1e3a8a]"
                            >
                              <Plus className="h-3.5 w-3.5" />
                            </button>
                          </div>

                          <button
                            type="button"
                            onClick={() =>
                              removeFromCart(item.productId, item.size)
                            }
                            className="inline-flex cursor-pointer items-center gap-1.5 bg-transparent p-0 text-[13.5px] text-[#4d5568] transition-colors hover:text-[#070d1c]"
                          >
                            <Trash2 className="h-3.5 w-3.5" strokeWidth={1.7} />
                            <span>Remove</span>
                          </button>
                        </div>
                      </div>

                      <div className="shrink-0 text-left sm:text-right">
                        <div className="text-[20px] font-semibold text-[#070d1c] tabular-nums">
                          {formatPrice(product.price * item.quantity)}
                        </div>
                        {item.quantity > 1 && (
                          <div className="mt-0.5 text-[12.5px] text-[#4d5568] tabular-nums">
                            {formatPrice(product.price)} each
                          </div>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>

              <button
                type="button"
                onClick={() => navigate('shop')}
                className="mt-7 cursor-pointer bg-transparent p-0 text-[14.5px] font-medium text-[#1e3a8a] underline underline-offset-4 hover:opacity-75"
              >
                Continue Shopping
              </button>
            </div>

            {/* Order Summary Card */}
            <aside className="rounded-[24px] border border-[#070d1c]/12 bg-white/75 p-7 backdrop-blur-sm lg:sticky lg:top-28 lg:col-span-4 md:p-8">
              <h2 className="text-[24px] font-bold text-[#070d1c]">
                Order Summary
              </h2>

              <div className="mt-6 space-y-3.5 border-b border-[#070d1c]/12 pb-6 text-[15px]">
                <div className="flex justify-between text-[#4d5568]">
                  <span>Subtotal</span>
                  <span className="font-medium text-[#070d1c] tabular-nums">
                    {formatPrice(subtotal)}
                  </span>
                </div>
                {promoCode && discountAmount > 0 && (
                  <div className="flex items-center justify-between text-[#1e3a8a]">
                    <span>
                      Privilege ({promoCode} · {Math.round(discountRate * 100)}%)
                    </span>
                    <span className="tabular-nums">
                      −{formatPrice(discountAmount)}
                    </span>
                  </div>
                )}
                <div className="flex justify-between text-[#4d5568]">
                  <span>Insured Express Shipping</span>
                  <span className="font-medium text-[#070d1c]">
                    Complimentary
                  </span>
                </div>
                <div className="flex justify-between text-[#4d5568]">
                  <span>Velvet Presentation Box</span>
                  <span className="font-medium text-[#070d1c]">Included</span>
                </div>
              </div>

              <div className="mt-5 flex items-baseline justify-between">
                <span className="text-[16px] font-semibold text-[#070d1c]">
                  Estimated Total
                </span>
                <span className="text-[26px] font-bold text-[#070d1c] tabular-nums">
                  {formatPrice(total)}
                </span>
              </div>

              {/* Privilege code */}
              <form onSubmit={handlePromoSubmit} className="mt-6">
                <label className="text-[12px] tracking-[0.16em] text-[#4d5568] uppercase">
                  Privilege Code
                </label>
                <div className="mt-2 flex gap-2">
                  <input
                    type="text"
                    value={codeInput}
                    onChange={(e) => setCodeInput(e.target.value)}
                    placeholder="SAPHEIRA10"
                    className="h-10 min-w-0 flex-1 rounded-full border border-[#070d1c]/22 bg-white px-4 text-[14px] text-[#070d1c] placeholder:text-[#4d5568]/50 focus:border-[#1e3a8a] focus:outline-none"
                  />
                  <button
                    type="submit"
                    className="h-10 shrink-0 cursor-pointer rounded-full border border-[#070d1c]/80 bg-transparent px-4 text-[13.5px] font-medium text-[#070d1c] transition-colors hover:bg-[#070d1c] hover:text-white"
                  >
                    Apply
                  </button>
                </div>
                {promoFeedback && (
                  <p
                    className={`mt-2 text-[12.5px] ${
                      promoFeedback.ok ? 'text-[#1e3a8a]' : 'text-[#7f1d1d]'
                    }`}
                  >
                    {promoFeedback.message}
                  </p>
                )}
                {promoCode && (
                  <button
                    type="button"
                    onClick={() => {
                      removePromoCode();
                      setPromoFeedback(null);
                    }}
                    className="mt-1.5 cursor-pointer bg-transparent p-0 text-[12px] text-[#4d5568] underline underline-offset-2 hover:text-[#070d1c]"
                  >
                    Remove {promoCode}
                  </button>
                )}
              </form>

              <button
                type="button"
                onClick={() => navigate('checkout')}
                className="mt-7 flex h-12 w-full cursor-pointer items-center justify-center gap-2 rounded-full border-none bg-[#b89b5e] text-[16px] font-medium text-white transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:brightness-110 active:scale-[0.98]"
              >
                <span>Proceed to Checkout</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </aside>
          </div>
        )}
      </main>

      <SiteFooter tone="light" />
    </div>
  );
}
