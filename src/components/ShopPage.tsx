import { Search, SlidersHorizontal, X } from 'lucide-react';
import { useMemo, useState } from 'react';
import { useStore } from '../context/StoreContext';
import { CATEGORY_TABS, PRODUCTS, formatPrice } from '../data/catalog';
import { ProductVisual } from './ProductVisual';
import { SiteFooter } from './SiteFooter';

type SortOption = 'featured' | 'price-asc' | 'price-desc';

export function ShopPage() {
  const {
    selectedCategory,
    setSelectedCategory,
    searchQuery,
    setSearchQuery,
    navigate,
    addToCart,
  } = useStore();
  const [sortBy, setSortBy] = useState<SortOption>('featured');

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const list = PRODUCTS.filter((p) => {
      const catMatch =
        selectedCategory === 'all' || p.category === selectedCategory;
      if (!catMatch) return false;
      if (!q) return true;
      return (
        p.name.toLowerCase().includes(q) ||
        p.subtitle.toLowerCase().includes(q) ||
        p.categoryLabel.toLowerCase().includes(q) ||
        p.metal.toLowerCase().includes(q) ||
        p.origin.toLowerCase().includes(q)
      );
    });

    const sorted = [...list];
    if (sortBy === 'price-asc') {
      sorted.sort((a, b) => a.price - b.price);
    } else if (sortBy === 'price-desc') {
      sorted.sort((a, b) => b.price - a.price);
    } else {
      sorted.sort((a, b) => Number(Boolean(b.featured)) - Number(Boolean(a.featured)));
    }
    return sorted;
  }, [selectedCategory, searchQuery, sortBy]);

  return (
    <div className="page-enter min-h-screen bg-[#020610] text-white">
      {/* Dark Collection Header */}
      <section className="relative overflow-hidden border-b border-white/10 bg-[#020610]">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-0 h-[420px] w-[760px] -translate-x-1/2 rounded-full opacity-35 blur-3xl"
          style={{
            background:
              'radial-gradient(ellipse at center, rgba(46,104,255,0.55) 0%, rgba(30,64,175,0.18) 55%, transparent 100%)',
          }}
        />
        <div className="relative mx-auto max-w-[1440px] px-5 pb-14 pt-12 md:px-11 md:pb-20 md:pt-16">
          <div className="max-w-[700px]">
            <p className="text-[12px] tracking-[0.34em] text-[#b89b5e] uppercase">
              The Sapheira Collection
            </p>
            <h1 className="mt-4 text-[42px] font-black leading-[1.02] tracking-[-0.02em] text-white md:text-[68px]">
              Rare Blue, Hand-Set
            </h1>
            <p className="mt-5 max-w-[540px] text-[16px] leading-[1.68] text-white/70 md:text-[17px]">
              Explore unheated Ceylon and Madagascar sapphires set in solid 950
              platinum and 18k white gold. Every piece ships insured in our
              signature navy velvet box.
            </p>
          </div>

          {/* Filter & Search Toolbar */}
          <div className="mt-10 flex flex-col gap-5 border-t border-white/12 pt-7 lg:flex-row lg:items-center lg:justify-between">
            <div
              role="tablist"
              aria-label="Filter collection by category"
              className="flex flex-wrap items-center gap-2"
            >
              {CATEGORY_TABS.map((tab) => {
                const active = selectedCategory === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setSelectedCategory(tab.id)}
                    className={`cursor-pointer whitespace-nowrap rounded-full border px-4 py-2 text-[13.5px] tracking-[0.02em] transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                      active
                        ? 'border-white bg-white font-semibold text-[#020610]'
                        : 'border-white/20 bg-transparent text-white/75 hover:border-white/55 hover:text-white'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>

            <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
              <div className="relative flex items-center">
                <Search
                  className="pointer-events-none absolute left-3.5 h-4 w-4 text-white/45"
                  strokeWidth={1.8}
                />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Filter pieces..."
                  aria-label="Filter pieces"
                  className="h-10 w-full rounded-full border border-white/20 bg-[#00030e] pl-10 pr-9 text-[14px] text-white placeholder:text-white/40 transition-colors focus:border-white/60 focus:outline-none sm:w-[210px]"
                />
                {searchQuery && (
                  <button
                    type="button"
                    aria-label="Clear search"
                    onClick={() => setSearchQuery('')}
                    className="absolute right-3 cursor-pointer bg-transparent p-0 text-white/45 hover:text-white"
                  >
                    <X className="h-3.5 w-3.5" />
                  </button>
                )}
              </div>

              <label className="relative inline-flex items-center">
                <SlidersHorizontal
                  className="pointer-events-none absolute left-3.5 h-3.5 w-3.5 text-white/50"
                  strokeWidth={1.8}
                />
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as SortOption)}
                  aria-label="Sort products"
                  className="h-10 cursor-pointer appearance-none rounded-full border border-white/20 bg-[#00030e] pl-9 pr-8 text-[14px] text-white transition-colors focus:border-white/60 focus:outline-none"
                >
                  <option value="featured">Featured</option>
                  <option value="price-asc">Price: Low to High</option>
                  <option value="price-desc">Price: High to Low</option>
                </select>
              </label>
            </div>
          </div>
        </div>
      </section>

      {/* Product Grid */}
      <section className="mx-auto max-w-[1440px] px-5 py-14 md:px-11 md:py-20">
        <div className="mb-8 flex items-center justify-between text-[13px] tracking-[0.06em] text-white/55">
          <span className="tabular-nums">
            {filteredProducts.length}{' '}
            {filteredProducts.length === 1 ? 'creation' : 'creations'}
          </span>
          {(selectedCategory !== 'all' || searchQuery.trim()) && (
            <button
              type="button"
              onClick={() => {
                setSelectedCategory('all');
                setSearchQuery('');
              }}
              className="cursor-pointer bg-transparent p-0 text-[#b89b5e] underline-offset-4 hover:underline"
            >
              Reset filters
            </button>
          )}
        </div>

        {filteredProducts.length === 0 ? (
          <div className="rounded-[24px] border border-white/15 bg-[#00030e] px-6 py-20 text-center">
            <h2 className="text-[28px] font-bold text-white">
              No pieces matched your selection
            </h2>
            <p className="mt-3 text-[15px] text-white/60">
              Try clearing your filter or explore our complete collection of
              sapphire creations.
            </p>
            <button
              type="button"
              onClick={() => {
                setSelectedCategory('all');
                setSearchQuery('');
              }}
              className="mt-7 cursor-pointer rounded-full border border-white/80 bg-transparent px-7 py-2.5 text-[15px] text-white transition-all duration-300 hover:bg-white hover:text-[#020610]"
            >
              View All Pieces
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {filteredProducts.map((product) => (
              <article
                key={product.id}
                className="group flex flex-col overflow-hidden rounded-[24px] border border-white/16 bg-[#00030e] transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:border-white/38 hover:shadow-[0_24px_60px_rgba(30,64,175,0.14)]"
              >
                <button
                  type="button"
                  onClick={() => navigate('product', { productId: product.id })}
                  className="relative aspect-square w-full cursor-pointer overflow-hidden bg-[#00030e] p-0 text-left"
                >
                  <ProductVisual
                    item={product}
                    className="transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.045]"
                  />
                </button>

                <div className="flex flex-1 flex-col border-t border-white/10 p-6">
                  <div className="text-[11px] tracking-[0.26em] text-white/50 uppercase">
                    {product.subtitle}
                  </div>

                  <button
                    type="button"
                    onClick={() => navigate('product', { productId: product.id })}
                    className="mt-2 cursor-pointer bg-transparent p-0 text-left text-[24px] font-bold leading-snug tracking-[-0.01em] text-white transition-colors duration-300 hover:text-[#b89b5e]"
                  >
                    {product.name}
                  </button>

                  <div className="mt-1.5 text-[13.5px] text-white/60">
                    {product.shortMeta}
                  </div>

                  <div className="mt-auto pt-6">
                    <div className="flex items-baseline justify-between gap-3">
                      <span className="text-[20px] font-semibold text-white tabular-nums">
                        {formatPrice(product.price)}
                      </span>
                      <button
                        type="button"
                        onClick={() =>
                          navigate('product', { productId: product.id })
                        }
                        className="cursor-pointer bg-transparent p-0 text-[13px] text-white/65 underline underline-offset-4 transition-colors hover:text-white"
                      >
                        Details
                      </button>
                    </div>

                    <button
                      type="button"
                      onClick={() =>
                        addToCart(product.id, product.sizes[0], 1)
                      }
                      className="mt-4 w-full cursor-pointer rounded-full border border-white/75 bg-transparent py-2.5 text-[14.5px] text-white transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:border-white hover:bg-white hover:text-[#020610] active:scale-[0.98]"
                    >
                      Add to Cart
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>

      <SiteFooter tone="dark" />
    </div>
  );
}
