import { ArrowLeft, Check, Minus, Plus, ShieldCheck, Truck } from 'lucide-react';
import { useEffect, useState } from 'react';
import { useStore } from '../context/StoreContext';
import { PRODUCTS, formatPrice, getProductById } from '../data/catalog';
import { ProductVisual } from './ProductVisual';
import { SiteFooter } from './SiteFooter';

export function ProductDetailPage() {
  const { selectedProductId, navigate, addToCart } = useStore();
  const product = getProductById(selectedProductId);

  const [activeImageIdx, setActiveImageIdx] = useState(0);
  const [selectedSize, setSelectedSize] = useState(product.sizes[0]);
  const [quantity, setQuantity] = useState(1);
  const [addedFlash, setAddedFlash] = useState(false);

  useEffect(() => {
    setActiveImageIdx(0);
    setSelectedSize(product.sizes[0]);
    setQuantity(1);
    setAddedFlash(false);
  }, [product.id]);

  const related = PRODUCTS.filter((p) => p.id !== product.id).slice(0, 3);
  const currentGalleryItem = product.gallery[activeImageIdx] || product.gallery[0];

  const handleAdd = () => {
    addToCart(product.id, selectedSize, quantity);
    setAddedFlash(true);
    window.setTimeout(() => setAddedFlash(false), 1800);
  };

  const handleBuyNow = () => {
    addToCart(product.id, selectedSize, quantity);
    navigate('checkout');
  };

  return (
    <div className="page-enter min-h-screen bg-[#020610] text-white">
      {/* Dark Gallery + Purchase Module */}
      <section className="mx-auto max-w-[1440px] px-5 pb-16 pt-8 md:px-11 md:pb-24 md:pt-12">
        <button
          type="button"
          onClick={() => navigate('shop')}
          className="mb-8 inline-flex cursor-pointer items-center gap-2 bg-transparent p-0 text-[14px] text-white/65 transition-colors hover:text-white"
        >
          <ArrowLeft className="h-4 w-4" strokeWidth={1.7} />
          <span>Back to Collection</span>
        </button>

        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-14">
          {/* Gallery */}
          <div className="lg:col-span-7">
            <div className="relative aspect-square w-full overflow-hidden rounded-[24px] border border-white/16 bg-[#00030e]">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute left-1/2 top-1/2 h-[65%] w-[65%] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-35 blur-3xl"
                style={{
                  background:
                    'radial-gradient(ellipse at center, rgba(46,104,255,0.6) 0%, rgba(30,64,175,0.16) 65%, transparent 100%)',
                }}
              />
              <div className="relative h-full w-full">
                <ProductVisual item={{ ...currentGalleryItem, name: product.name }} />
              </div>
            </div>

            {product.gallery.length > 1 && (
              <div className="mt-4 grid grid-cols-4 gap-3 md:gap-4">
                {product.gallery.map((item, idx) => {
                  const active = idx === activeImageIdx;
                  return (
                    <button
                      key={`${item.src}-${idx}`}
                      type="button"
                      aria-label={`View angle ${idx + 1} of ${product.name}`}
                      onClick={() => setActiveImageIdx(idx)}
                      className={`aspect-square cursor-pointer overflow-hidden rounded-2xl border bg-[#00030e] p-0 transition-all duration-300 ${
                        active
                          ? 'border-[#b89b5e] ring-1 ring-[#b89b5e]/50'
                          : 'border-white/15 opacity-65 hover:border-white/40 hover:opacity-100'
                      }`}
                    >
                      <ProductVisual item={{ ...item, name: product.name }} />
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          {/* Contiguous Purchase Module */}
          <div className="lg:sticky lg:top-28 lg:col-span-5">
            <div className="text-[11px] tracking-[0.34em] text-[#b89b5e] uppercase">
              {product.categoryLabel}
            </div>

            <h1 className="mt-3 text-[40px] font-bold leading-[1.06] tracking-[-0.015em] text-white md:text-[54px]">
              {product.name}
            </h1>

            <div className="mt-2.5 text-[14px] text-white/60">
              {product.carat} · {product.origin} · {product.metal}
            </div>

            <div className="mt-6 text-[32px] font-semibold text-white tabular-nums">
              {formatPrice(product.price)}
            </div>

            <p className="mt-6 text-[16px] leading-[1.7] text-white/75">
              {product.description}
            </p>

            {/* Size / Length Selector */}
            <div className="mt-8 border-t border-white/12 pt-7">
              <div className="flex items-center justify-between text-[13px] tracking-[0.06em] text-white/75">
                <span>{product.sizeLabel}</span>
                <span className="text-white/50">{selectedSize}</span>
              </div>
              <div className="mt-3 flex flex-wrap gap-2.5">
                {product.sizes.map((size) => {
                  const active = size === selectedSize;
                  return (
                    <button
                      key={size}
                      type="button"
                      onClick={() => setSelectedSize(size)}
                      className={`min-w-[52px] cursor-pointer rounded-full border px-4 py-2 text-[14px] transition-all duration-300 ${
                        active
                          ? 'border-white bg-white font-semibold text-[#020610]'
                          : 'border-white/25 bg-transparent text-white/80 hover:border-white/65'
                      }`}
                    >
                      {size}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Quantity & Actions */}
            <div className="mt-7 flex flex-col gap-4">
              <div className="flex items-center gap-4">
                <div className="inline-flex h-12 items-center rounded-full border border-white/25 bg-[#00030e]">
                  <button
                    type="button"
                    aria-label="Decrease quantity"
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                    className="flex h-full w-11 cursor-pointer items-center justify-center bg-transparent text-white/80 transition-colors hover:text-white"
                  >
                    <Minus className="h-4 w-4" />
                  </button>
                  <span className="w-8 text-center text-[15px] font-medium text-white tabular-nums">
                    {quantity}
                  </span>
                  <button
                    type="button"
                    aria-label="Increase quantity"
                    onClick={() => setQuantity((q) => Math.min(10, q + 1))}
                    className="flex h-full w-11 cursor-pointer items-center justify-center bg-transparent text-white/80 transition-colors hover:text-white"
                  >
                    <Plus className="h-4 w-4" />
                  </button>
                </div>

                <button
                  type="button"
                  onClick={handleAdd}
                  className="flex h-12 flex-1 cursor-pointer items-center justify-center gap-2 rounded-full border-none bg-[#b89b5e] px-6 text-[16px] font-medium text-white transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:brightness-110 active:scale-[0.98]"
                >
                  {addedFlash ? (
                    <>
                      <Check className="h-4 w-4" strokeWidth={2.2} />
                      <span>Added to Bag</span>
                    </>
                  ) : (
                    <span>Add to Cart</span>
                  )}
                </button>
              </div>

              <button
                type="button"
                onClick={handleBuyNow}
                className="h-12 w-full cursor-pointer rounded-full border border-white/75 bg-transparent text-[15.5px] text-white transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:bg-white hover:text-[#020610] active:scale-[0.98]"
              >
                Buy Now — Express Checkout
              </button>
            </div>

            {/* Assurance notes */}
            <div className="mt-8 space-y-3 border-t border-white/12 pt-6 text-[13.5px] text-white/65">
              <div className="flex items-center gap-3">
                <Truck className="h-4 w-4 shrink-0 text-[#b89b5e]" strokeWidth={1.7} />
                <span>Complimentary fully insured express delivery worldwide</span>
              </div>
              <div className="flex items-center gap-3">
                <ShieldCheck className="h-4 w-4 shrink-0 text-[#b89b5e]" strokeWidth={1.7} />
                <span>Independent laboratory certificate &amp; lifetime care</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Pale Light Section: Gemological Specifications & Story */}
      <section className="bg-[#e9edf5] text-[#070d1c]">
        <div className="mx-auto grid max-w-[1440px] grid-cols-1 gap-12 px-5 py-16 md:px-11 md:py-24 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <div className="text-[11px] tracking-[0.34em] text-[#1e3a8a] uppercase">
              Craftsmanship
            </div>
            <h2 className="mt-3 text-[36px] font-bold leading-[1.08] tracking-[-0.015em] text-[#070d1c] md:text-[46px]">
              Made to Last Forever
            </h2>
            <p className="mt-5 text-[16px] leading-[1.7] text-[#4d5568]">
              {product.story}
            </p>
            <div className="mt-8 h-px w-48 bg-[#070d1c]" aria-hidden="true" />
            <button
              type="button"
              onClick={() => navigate('contact')}
              className="mt-7 cursor-pointer bg-transparent p-0 text-[15px] font-semibold text-[#1e3a8a] underline underline-offset-4 transition-opacity hover:opacity-75"
            >
              Arrange a Private Viewing
            </button>
          </div>

          <div className="lg:col-span-7">
            <h3 className="text-[13px] font-semibold tracking-[0.22em] text-[#070d1c] uppercase">
              Specifications
            </h3>
            <dl className="mt-4 divide-y divide-[#070d1c]/14 border-y border-[#070d1c]/14">
              {product.specs.map((spec) => (
                <div
                  key={spec.label}
                  className="grid grid-cols-1 gap-1 py-4 sm:grid-cols-12 sm:gap-4"
                >
                  <dt className="text-[14px] text-[#4d5568] sm:col-span-4">
                    {spec.label}
                  </dt>
                  <dd className="text-[15px] font-medium text-[#070d1c] sm:col-span-8">
                    {spec.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      {/* Related Creations */}
      <section className="mx-auto max-w-[1440px] px-5 py-16 md:px-11 md:py-24">
        <div className="mb-10 flex items-end justify-between gap-4">
          <div>
            <p className="text-[11px] tracking-[0.34em] text-[#b89b5e] uppercase">
              You May Also Admire
            </p>
            <h2 className="mt-2 text-[32px] font-bold tracking-[-0.015em] text-white md:text-[42px]">
              Companion Pieces
            </h2>
          </div>
          <button
            type="button"
            onClick={() => navigate('shop')}
            className="hidden cursor-pointer bg-transparent p-0 text-[14px] text-white/70 underline underline-offset-4 transition-colors hover:text-white sm:inline-block"
          >
            View All
          </button>
        </div>

        <div className="grid grid-cols-1 gap-7 md:grid-cols-3">
          {related.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => navigate('product', { productId: item.id })}
              className="group flex cursor-pointer flex-col overflow-hidden rounded-[24px] border border-white/16 bg-[#00030e] p-0 text-left transition-all duration-500 hover:border-white/38"
            >
              <div className="aspect-square w-full overflow-hidden">
                <ProductVisual
                  item={item}
                  className="transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.045]"
                />
              </div>
              <div className="border-t border-white/10 p-6">
                <div className="text-[11px] tracking-[0.26em] text-white/50 uppercase">
                  {item.subtitle}
                </div>
                <div className="mt-1.5 flex items-baseline justify-between gap-3">
                  <span className="text-[22px] font-bold text-white">
                    {item.name}
                  </span>
                  <span className="text-[17px] text-[#b89b5e] tabular-nums">
                    {formatPrice(item.price)}
                  </span>
                </div>
              </div>
            </button>
          ))}
        </div>
      </section>

      <SiteFooter tone="dark" />
    </div>
  );
}
