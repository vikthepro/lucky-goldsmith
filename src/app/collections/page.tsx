'use client';

import React, { Suspense, useMemo, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { Search, ArrowRight, SlidersHorizontal } from 'lucide-react';
import { Navbar } from '@/components/navbar';
import { Footer } from '@/components/footer';
import { DesignCard } from '@/components/design-card';
import { QuickViewModal } from '@/components/quick-view-modal';
import { CATEGORIES } from '@/lib/config';
import { DEMO_DESIGNS, type JewelleryDesign } from '@/lib/demo-data';
import { useCartStore } from '@/lib/cart-store';
import { useWishlistStore } from '@/lib/wishlist-store';
import { useIsClient } from '@/lib/use-is-client';

const STYLES = ['All', 'Traditional', 'Modern', 'Antique', 'Temple', 'Bridal'] as const;

function CollectionsBrowser() {
  const isClient = useIsClient();
  const searchParams = useSearchParams();
  const initialCategory = searchParams.get('category') || 'all';

  const [selectedCategory, setSelectedCategory] = useState(initialCategory);
  const [selectedStyle, setSelectedStyle] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortOrder, setSortOrder] = useState<'default' | 'az' | 'za'>('default');
  const [quickViewItem, setQuickViewItem] = useState<JewelleryDesign | null>(null);
  const [addedItemIds, setAddedItemIds] = useState<Record<string, boolean>>({});

  const addItemToCart = useCartStore((s) => s.addItem);
  const { ids: wishlistIds, toggle: toggleWishlist } = useWishlistStore();

  const filteredDesigns = useMemo(() => {
    let list = [...DEMO_DESIGNS];
    if (selectedCategory !== 'all') {
      list = list.filter((d) => d.category === selectedCategory);
    }
    if (selectedStyle !== 'All') {
      list = list.filter((d) => d.style.toLowerCase() === selectedStyle.toLowerCase());
    }
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      list = list.filter(
        (d) =>
          d.name.toLowerCase().includes(q) ||
          d.refId.toLowerCase().includes(q) ||
          d.description.toLowerCase().includes(q)
      );
    }
    if (sortOrder === 'az') list.sort((a, b) => a.name.localeCompare(b.name));
    if (sortOrder === 'za') list.sort((a, b) => b.name.localeCompare(a.name));
    return list;
  }, [selectedCategory, selectedStyle, searchQuery, sortOrder]);

  const handleAddToCart = (design: JewelleryDesign) => {
    addItemToCart(design);
    setAddedItemIds((prev) => ({ ...prev, [design.id]: true }));
    setTimeout(() => {
      setAddedItemIds((prev) => ({ ...prev, [design.id]: false }));
    }, 1800);
  };

  return (
    <>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-28 pb-20">
        <div className="mb-10">
          <span className="text-xs font-semibold uppercase tracking-[0.25em] text-[#C5A46D]">
            Crafted With Your Gold
          </span>
          <h1 className="font-serif text-3xl sm:text-5xl font-bold text-[#F8F5EF] mt-2">
            Our Jewellery Collections
          </h1>
          <p className="text-xs sm:text-sm text-[#A69A8B] max-w-2xl mt-3 leading-relaxed">
            Explore heirloom necklaces, temple harams, heritage kadas, and bespoke daily-wear pieces. Every design can be crafted custom to your gold weight and purity.
          </p>
        </div>

        {/* Search & Sort Controls */}
        <div className="flex flex-col sm:flex-row gap-3 mb-6">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-[#A69A8B] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by design name or reference ID (e.g. LK-NKL001)..."
              aria-label="Search jewellery designs"
              className="w-full bg-[#161412] border border-white/10 focus:border-[#C5A46D] rounded-xl pl-10 pr-4 py-3 text-xs sm:text-sm text-[#F8F5EF] focus:outline-none min-h-[44px]"
            />
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <SlidersHorizontal className="w-4 h-4 text-[#C5A46D] hidden sm:block" />
            <select
              value={sortOrder}
              onChange={(e) => setSortOrder(e.target.value as 'default' | 'az' | 'za')}
              aria-label="Sort designs"
              className="w-full sm:w-auto bg-[#161412] border border-white/10 focus:border-[#C5A46D] rounded-xl px-4 py-3 text-xs sm:text-sm text-[#F8F5EF] focus:outline-none min-h-[44px]"
            >
              <option value="default">Sort: Featured</option>
              <option value="az">Name: A to Z</option>
              <option value="za">Name: Z to A</option>
            </select>
          </div>
        </div>

        {/* Category Pills */}
        <div className="flex items-center gap-2 overflow-x-auto sm:flex-wrap sm:overflow-visible pb-3 mb-4 no-scrollbar">
          <button
            type="button"
            onClick={() => setSelectedCategory('all')}
            className={`px-4 py-2 min-h-[38px] rounded-full text-xs font-medium tracking-wider whitespace-nowrap shrink-0 transition-all ${
              selectedCategory === 'all'
                ? 'bg-[#C5A46D] text-black font-bold'
                : 'bg-[#181614] text-stone-300 hover:text-white border border-white/10'
            }`}
          >
            All Categories
          </button>
          {CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => setSelectedCategory(cat.id)}
              className={`px-4 py-2 min-h-[38px] rounded-full text-xs font-medium tracking-wider whitespace-nowrap shrink-0 transition-all flex items-center gap-1.5 ${
                selectedCategory === cat.id
                  ? 'bg-[#C5A46D] text-black font-bold'
                  : 'bg-[#181614] text-stone-300 hover:text-white border border-white/10'
              }`}
            >
              <span>{cat.icon}</span>
              <span>{cat.name}</span>
            </button>
          ))}
        </div>

        {/* Style Pills */}
        <div className="flex items-center gap-2 overflow-x-auto sm:flex-wrap sm:overflow-visible pb-4 mb-8 no-scrollbar">
          {STYLES.map((style) => (
            <button
              key={style}
              type="button"
              onClick={() => setSelectedStyle(style)}
              className={`px-3.5 py-1.5 min-h-[34px] rounded-lg text-[11px] font-medium tracking-wider whitespace-nowrap shrink-0 transition-all ${
                selectedStyle === style
                  ? 'bg-[#E9D7B0]/15 text-[#E9D7B0] border border-[#C5A46D]'
                  : 'bg-[#141210] text-stone-400 hover:text-white border border-white/5'
              }`}
            >
              Style: {style}
            </button>
          ))}
        </div>

        {/* Grid */}
        {filteredDesigns.length === 0 ? (
          <div className="py-16 px-6 text-center rounded-2xl bg-[#161412] border border-white/10">
            <h2 className="font-serif text-xl font-bold text-[#F8F5EF] mb-2">
              No matching catalogue designs
            </h2>
            <p className="text-xs sm:text-sm text-[#A69A8B] max-w-md mx-auto mb-6">
              Try clearing your filters or send us your own custom design reference using our Custom Order Wizard.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-3">
              <button
                type="button"
                onClick={() => {
                  setSelectedCategory('all');
                  setSelectedStyle('All');
                  setSearchQuery('');
                }}
                className="px-6 py-3 rounded-full border border-white/15 text-xs uppercase tracking-wider text-stone-200 hover:border-[#C5A46D]"
              >
                Reset Filters
              </button>
              <Link
                href="/custom-order"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-[#C5A46D] text-black font-bold text-xs uppercase tracking-wider"
              >
                <span>Create Custom Design</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5 sm:gap-6">
            {filteredDesigns.map((design) => (
              <DesignCard
                key={design.id}
                design={design}
                isWishlisted={isClient && wishlistIds.includes(design.id)}
                isJustAdded={!!addedItemIds[design.id]}
                onToggleWishlist={toggleWishlist}
                onAddToCart={handleAddToCart}
                onQuickView={setQuickViewItem}
              />
            ))}
          </div>
        )}
      </div>

      <QuickViewModal
        design={quickViewItem}
        onClose={() => setQuickViewItem(null)}
        onAddToCart={handleAddToCart}
      />
    </>
  );
}

export default function CollectionsPage() {
  return (
    <div className="min-h-screen bg-[#101010] text-[#F8F5EF] flex flex-col w-full overflow-x-hidden">
      <Navbar />
      <main className="flex-1">
        <Suspense
          fallback={
            <div className="max-w-7xl mx-auto px-4 pt-32 pb-20 text-sm text-[#A69A8B]">
              Loading collections...
            </div>
          }
        >
          <CollectionsBrowser />
        </Suspense>
      </main>
      <Footer />
    </div>
  );
}

