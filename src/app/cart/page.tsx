'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, ShoppingBag, Trash2, ArrowLeft } from 'lucide-react';
import { Navbar } from '@/components/navbar';
import { Footer } from '@/components/footer';
import { useCartStore } from '@/lib/cart-store';
import { useIsClient } from '@/lib/use-is-client';

export default function CartPage() {
  const isClient = useIsClient();
  const { items, removeItem, updateQuantity, updateCustomization, clearCart } =
    useCartStore();

  const visibleItems = isClient ? items : [];

  return (
    <div className="min-h-screen bg-[#101010] text-[#F8F5EF] flex flex-col w-full overflow-x-hidden">
      <Navbar />

      <main className="flex-1 max-w-5xl w-full mx-auto px-4 sm:px-6 lg:px-8 pt-28 pb-24">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <span className="text-xs font-semibold uppercase tracking-[0.25em] text-[#C5A46D]">
              Selected Designs
            </span>
            <h1 className="font-serif text-3xl sm:text-5xl font-bold text-[#F8F5EF] mt-2">
              Your Enquiry Cart
            </h1>
          </div>
          {visibleItems.length > 0 && (
            <button
              type="button"
              onClick={clearCart}
              className="self-start sm:self-auto text-xs text-stone-400 hover:text-rose-400 underline underline-offset-4"
            >
              Clear All Items
            </button>
          )}
        </div>

        {!isClient ? (
          <div className="py-16 px-6 text-center rounded-3xl bg-[#161412] border border-[#C5A46D]/20 text-xs text-[#A69A8B]">
            Loading your enquiry cart...
          </div>
        ) : visibleItems.length === 0 ? (
          <div className="py-16 px-6 text-center rounded-3xl bg-[#161412] border border-[#C5A46D]/20">
            <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-[#201c18] flex items-center justify-center text-[#C5A46D]">
              <ShoppingBag className="w-8 h-8 opacity-75" />
            </div>
            <h2 className="font-serif text-2xl font-bold text-[#F8F5EF] mb-2">
              No Jewellery Designs Selected Yet
            </h2>
            <p className="text-xs sm:text-sm text-[#A69A8B] max-w-md mx-auto mb-6">
              Browse our handcrafted jewellery collections and add designs you would like made using your gold.
            </p>
            <Link
              href="/collections"
              className="inline-flex items-center gap-2 px-7 py-3.5 min-h-[44px] rounded-full bg-[#C5A46D] hover:bg-[#d8b880] text-black font-bold text-xs uppercase tracking-wider transition-all"
            >
              <span>Explore Designs</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        ) : (
          <div className="space-y-6">
            <div className="space-y-4">
              {visibleItems.map((item) => (
                <div
                  key={item.design.id}
                  className="p-4 sm:p-5 rounded-2xl bg-[#161412] border border-[#C5A46D]/20 flex flex-col sm:flex-row gap-4 sm:items-center"
                >
                  <Link
                    href={`/collections/${item.design.id}`}
                    className="relative w-24 h-24 rounded-xl overflow-hidden bg-black shrink-0 border border-[#C5A46D]/20"
                  >
                    <Image
                      src={item.design.image}
                      alt={item.design.name}
                      fill
                      className="object-cover"
                      sizes="96px"
                    />
                  </Link>

                  <div className="flex-1 min-w-0 space-y-2">
                    <div className="flex items-start justify-between gap-2">
                      <div className="min-w-0">
                        <Link
                          href={`/collections/${item.design.id}`}
                          className="font-serif text-lg sm:text-xl font-bold text-[#F8F5EF] hover:text-[#C5A46D] transition-colors block truncate"
                        >
                          {item.design.name}
                        </Link>
                        <p className="text-xs font-mono text-[#C5A46D]">{item.design.refId}</p>
                      </div>

                      <button
                        type="button"
                        onClick={() => removeItem(item.design.id)}
                        className="p-2 min-w-[38px] min-h-[38px] text-stone-400 hover:text-rose-400 rounded-lg transition-colors"
                        aria-label={`Remove ${item.design.name}`}
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>

                    <div className="flex flex-col sm:flex-row gap-3 sm:items-center">
                      <div className="flex items-center gap-2">
                        <span className="text-xs text-[#A69A8B]">Quantity:</span>
                        <div className="flex items-center border border-white/15 rounded-lg overflow-hidden">
                          <button
                            type="button"
                            onClick={() => updateQuantity(item.design.id, item.quantity - 1)}
                            className="w-9 h-9 flex items-center justify-center hover:bg-white/5 hover:text-[#C5A46D]"
                            aria-label="Decrease quantity"
                          >
                            -
                          </button>
                          <span className="px-3 text-xs font-semibold">{item.quantity}</span>
                          <button
                            type="button"
                            onClick={() => updateQuantity(item.design.id, item.quantity + 1)}
                            className="w-9 h-9 flex items-center justify-center hover:bg-white/5 hover:text-[#C5A46D]"
                            aria-label="Increase quantity"
                          >
                            +
                          </button>
                        </div>
                      </div>

                      <input
                        type="text"
                        value={item.customization}
                        onChange={(e) => updateCustomization(item.design.id, e.target.value)}
                        placeholder="Add size or finish customization note..."
                        aria-label={`Customization for ${item.design.name}`}
                        className="flex-1 bg-[#101010] border border-white/10 focus:border-[#C5A46D] rounded-xl px-3.5 py-2 text-xs text-[#F8F5EF] focus:outline-none min-h-[38px]"
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Summary */}
            <div className="p-5 sm:p-6 rounded-2xl bg-[#181512] border border-[#C5A46D]/30 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div>
                <p className="font-serif text-lg font-bold text-[#F8F5EF]">
                  Total Selected Designs: {visibleItems.reduce((sum, i) => sum + i.quantity, 0)}
                </p>
                <p className="text-xs text-[#A69A8B] mt-0.5">
                  Making charges &amp; gold requirement confirmed after physical gold inspection.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-3 w-full sm:w-auto">
                <Link
                  href="/collections"
                  className="px-5 py-3 min-h-[44px] rounded-full border border-white/15 hover:border-[#C5A46D] text-xs uppercase tracking-wider font-semibold text-stone-200 inline-flex items-center justify-center gap-2"
                >
                  <ArrowLeft className="w-4 h-4" />
                  <span>Continue Browsing</span>
                </Link>
                <Link
                  href="/checkout"
                  className="px-7 py-3 min-h-[44px] rounded-full bg-[#25D366] hover:bg-[#20bd5a] text-white text-xs uppercase tracking-wider font-bold inline-flex items-center justify-center gap-2 shadow-lg"
                >
                  <span>Proceed to Payment via WhatsApp</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
}

