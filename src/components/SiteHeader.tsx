import { Search, ShoppingBag, X } from 'lucide-react';
import { useEffect, useRef } from 'react';
import { PRODUCTS, formatPrice } from '../data/catalog';
import { useStore } from '../context/StoreContext';
import type { PageRoute } from '../types';
import { ProductVisual } from './ProductVisual';
import { SparkleIcon } from './SparkleIcon';

const PRIMARY_NAV: Array<{ label: string; route: PageRoute }> = [
  { label: 'Home', route: 'home' },
  { label: 'Shop', route: 'shop' },
  { label: 'About', route: 'about' },
  { label: 'Contact', route: 'contact' },
];

export function SiteHeader() {
  const {
    page,
    cartCount,
    searchOpen,
    searchQuery,
    navigate,
    setSearchOpen,
    setSearchQuery,
  } = useStore();
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (searchOpen && inputRef.current) {
      inputRef.current.focus();
    }
  }, [searchOpen]);

  useEffect(() => {
    if (!searchOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSearchOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [searchOpen, setSearchOpen]);

  const matchingProducts = searchQuery.trim()
    ? PRODUCTS.filter((p) => {
        const q = searchQuery.trim().toLowerCase();
        return (
          p.name.toLowerCase().includes(q) ||
          p.subtitle.toLowerCase().includes(q) ||
          p.categoryLabel.toLowerCase().includes(q) ||
          p.metal.toLowerCase().includes(q)
        );
      })
    : PRODUCTS.slice(0, 4);

  const isInnerPage = page !== 'home';

  return (
    <>
      {isInnerPage && (
        <header className="sticky top-0 z-40 border-b border-white/10 bg-[#020610]/90 backdrop-blur-md">
          <div className="mx-auto flex h-20 max-w-[1440px] items-center justify-between gap-6 px-5 md:h-[88px] md:px-11">
            {/* Brand */}
            <button
              type="button"
              onClick={() => navigate('home')}
              className="inline-flex shrink-0 cursor-pointer items-center gap-2.5 whitespace-nowrap bg-transparent p-0 text-[22px] font-bold tracking-[-0.01em] text-white transition-opacity duration-300 hover:opacity-85 md:text-[28px]"
            >
              <SparkleIcon className="h-[0.82em] w-[0.82em]" />
              <span>Sapheira</span>
            </button>

            {/* Primary Links */}
            <nav
              aria-label="Primary"
              className="hidden items-center gap-9 md:flex lg:gap-12"
            >
              {PRIMARY_NAV.map((item) => {
                const active =
                  page === item.route ||
                  (item.route === 'shop' && page === 'product');
                return (
                  <button
                    key={item.route}
                    type="button"
                    onClick={() => navigate(item.route)}
                    className={`relative shrink-0 cursor-pointer whitespace-nowrap bg-transparent p-0 text-[18px] font-normal tracking-[0.02em] text-white transition-opacity duration-300 ${
                      active ? 'opacity-100' : 'opacity-72 hover:opacity-100'
                    }`}
                  >
                    {item.label}
                    {active && (
                      <span
                        aria-hidden="true"
                        className="absolute -bottom-2 left-0 right-0 h-px bg-[#b89b5e]"
                      />
                    )}
                  </button>
                );
              })}
            </nav>

            {/* Actions */}
            <div className="flex shrink-0 items-center gap-3">
              <button
                type="button"
                aria-label="Search collection"
                onClick={() => setSearchOpen(!searchOpen)}
                className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-white/80 bg-transparent text-white transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:scale-105 hover:bg-white hover:text-[#020610] active:scale-95"
              >
                <Search className="h-[17px] w-[17px]" strokeWidth={1.9} />
              </button>
              <button
                type="button"
                aria-label={`Open shopping bag, ${cartCount} items`}
                onClick={() => navigate('cart')}
                className="relative flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-white/80 bg-transparent text-white transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:scale-105 hover:bg-white hover:text-[#020610] active:scale-95"
              >
                <ShoppingBag className="h-[17px] w-[17px]" strokeWidth={1.9} />
                {cartCount > 0 && (
                  <span className="absolute -right-1 -top-1 flex h-[18px] min-w-[18px] items-center justify-center rounded-full bg-[#b89b5e] px-1 text-[10px] font-bold leading-none text-white tabular-nums">
                    {cartCount}
                  </span>
                )}
              </button>
            </div>
          </div>

          {/* Mobile secondary nav row */}
          <nav
            aria-label="Mobile navigation"
            className="flex items-center justify-center gap-6 border-t border-white/8 py-2.5 md:hidden"
          >
            {PRIMARY_NAV.map((item) => {
              const active =
                page === item.route ||
                (item.route === 'shop' && page === 'product');
              return (
                <button
                  key={item.route}
                  type="button"
                  onClick={() => navigate(item.route)}
                  className={`whitespace-nowrap bg-transparent p-0 text-[13px] tracking-[0.03em] text-white transition-opacity ${
                    active
                      ? 'font-semibold opacity-100 underline decoration-[#b89b5e] underline-offset-4'
                      : 'opacity-72'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>
        </header>
      )}

      {/* Shared Search Overlay (works on Home and every inner page) */}
      {searchOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Search Sapheira collection"
          className="fixed inset-0 z-50 flex flex-col bg-[#020610]/85 backdrop-blur-md transition-opacity duration-300"
          onClick={() => setSearchOpen(false)}
        >
          <div
            className="mx-auto mt-16 w-[calc(100%-32px)] max-w-[780px] rounded-[24px] border border-white/15 bg-[#00030e] p-6 shadow-2xl md:mt-24 md:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center gap-3 border-b border-white/15 pb-4">
              <Search className="h-5 w-5 shrink-0 text-white/60" strokeWidth={1.8} />
              <input
                ref={inputRef}
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') {
                    navigate('shop', { category: 'all', search: searchQuery });
                  }
                }}
                placeholder="Search sapphires, rings, pendants, platinum..."
                className="w-full bg-transparent text-[18px] text-white placeholder:text-white/40 focus:outline-none md:text-[20px]"
              />
              <button
                type="button"
                aria-label="Close search"
                onClick={() => setSearchOpen(false)}
                className="flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-full border border-white/25 text-white/80 transition-colors hover:bg-white hover:text-[#020610]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-6">
              <div className="mb-3 flex items-center justify-between text-[12px] tracking-[0.14em] text-white/55 uppercase">
                <span>
                  {searchQuery.trim() ? 'Matching Pieces' : 'Featured Pieces'}
                </span>
                <button
                  type="button"
                  onClick={() =>
                    navigate('shop', { category: 'all', search: searchQuery })
                  }
                  className="cursor-pointer bg-transparent p-0 text-[12px] tracking-[0.1em] text-[#b89b5e] uppercase underline-offset-4 hover:underline"
                >
                  View all in Shop
                </button>
              </div>

              {matchingProducts.length === 0 ? (
                <p className="py-8 text-center text-[15px] text-white/55">
                  No pieces found for &ldquo;{searchQuery}&rdquo;.
                </p>
              ) : (
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {matchingProducts.slice(0, 4).map((product) => (
                    <button
                      key={product.id}
                      type="button"
                      onClick={() =>
                        navigate('product', { productId: product.id })
                      }
                      className="flex cursor-pointer items-center gap-4 rounded-2xl border border-white/10 bg-[#020610] p-2.5 text-left transition-all duration-300 hover:border-white/30"
                    >
                      <div className="h-16 w-16 shrink-0 overflow-hidden rounded-xl border border-white/10">
                        <ProductVisual item={product} />
                      </div>
                      <div className="min-w-0 flex-1">
                        <div className="truncate text-[16px] font-bold text-white">
                          {product.name}
                        </div>
                        <div className="mt-0.5 text-[12px] text-white/55">
                          {product.shortMeta}
                        </div>
                        <div className="mt-1 text-[14px] text-[#b89b5e] tabular-nums">
                          {formatPrice(product.price)}
                        </div>
                      </div>
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
