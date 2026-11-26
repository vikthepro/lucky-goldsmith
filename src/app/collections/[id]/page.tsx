'use client';

import React, { use, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import {
  ArrowLeft,
  CheckCircle2,
  Heart,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
} from 'lucide-react';
import { Navbar } from '@/components/navbar';
import { Footer } from '@/components/footer';
import { WhatsAppIcon } from '@/components/whatsapp-button';
import { DesignCard } from '@/components/design-card';
import { DEMO_DESIGNS, type JewelleryDesign } from '@/lib/demo-data';
import { useCartStore } from '@/lib/cart-store';
import { useWishlistStore } from '@/lib/wishlist-store';
import { useIsClient } from '@/lib/use-is-client';
import { buildSingleDesignMessage, launchWhatsAppEnquiry } from '@/lib/whatsapp';

export default function DesignDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const isClient = useIsClient();
  const { id } = use(params);
  const design = DEMO_DESIGNS.find((d) => d.id === id);

  const [activeImageIdx, setActiveImageIdx] = useState(0);
  const [customization, setCustomization] = useState('');
  const [added, setAdded] = useState(false);
  const [relatedAddedIds, setRelatedAddedIds] = useState<Record<string, boolean>>({});

  const addItem = useCartStore((s) => s.addItem);
  const { ids: wishlistIds, toggle: toggleWishlist } = useWishlistStore();

  const handleAddRelated = (item: JewelleryDesign) => {
    addItem(item);
    setRelatedAddedIds((prev) => ({ ...prev, [item.id]: true }));
    setTimeout(() => {
      setRelatedAddedIds((prev) => ({ ...prev, [item.id]: false }));
    }, 1800);
  };

  if (!design) {
    return (
      <div className="min-h-screen bg-[#101010] text-[#F8F5EF] flex flex-col">
        <Navbar />
        <main className="flex-1 flex items-center justify-center px-4 pt-28 pb-20">
          <div className="text-center max-w-md p-8 rounded-3xl bg-[#161412] border border-[#C5A46D]/25">
            <h1 className="font-serif text-3xl font-bold text-[#F8F5EF] mb-2">
              Design Not Found
            </h1>
            <p className="text-xs sm:text-sm text-[#A69A8B] mb-6">
              The requested jewellery design could not be located in our catalogue.
            </p>
            <Link
              href="/collections"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#C5A46D] text-black font-bold text-xs uppercase tracking-wider"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back to Collections</span>
            </Link>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  const gallery = design.images?.length ? design.images : [design.image];
  const activeImage = gallery[activeImageIdx] || design.image;
  const isWishlisted = isClient && wishlistIds.includes(design.id);
  const relatedDesigns = DEMO_DESIGNS.filter((d) => d.id !== design.id).slice(0, 4);

  const handleAddMain = () => {
    addItem(design, customization.trim());
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  return (
    <div className="min-h-screen bg-[#101010] text-[#F8F5EF] flex flex-col w-full overflow-x-hidden">
      <Navbar />

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 pt-24 sm:pt-28 pb-24">
        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 text-xs text-[#A69A8B] mb-6 sm:mb-8">
          <Link href="/" className="hover:text-[#C5A46D]">
            Home
          </Link>
          <span>/</span>
          <Link href="/collections" className="hover:text-[#C5A46D]">
            Collections
          </Link>
          <span>/</span>
          <span className="text-[#E9D7B0] truncate max-w-[200px] sm:max-w-none">{design.name}</span>
        </nav>

        {/* Product Detail Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Gallery */}
          <div className="lg:col-span-6 space-y-3">
            <div className="relative aspect-square w-full rounded-2xl sm:rounded-3xl overflow-hidden bg-black border border-[#C5A46D]/25 group">
              <Image
                src={activeImage}
                alt={design.name}
                fill
                priority
                className="object-cover group-hover:scale-105 transition-transform duration-500"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
              <span className="absolute top-4 left-4 bg-black/75 backdrop-blur-md border border-[#C5A46D]/40 text-[#E9D7B0] text-xs font-mono px-3 py-1 rounded-md">
                {design.refId}
              </span>
            </div>

            {gallery.length > 1 && (
              <div className="flex items-center gap-3 overflow-x-auto pb-1">
                {gallery.map((imgUrl, idx) => (
                  <button
                    key={`${design.id}-gallery-${idx}`}
                    type="button"
                    onClick={() => setActiveImageIdx(idx)}
                    className={`relative w-16 h-16 sm:w-20 sm:h-20 rounded-xl overflow-hidden border transition-all shrink-0 ${
                      idx === activeImageIdx
                        ? 'border-[#C5A46D] ring-2 ring-[#C5A46D]/40'
                        : 'border-white/10 opacity-65 hover:opacity-100'
                    }`}
                    aria-label={`Select angle ${idx + 1}`}
                  >
                    <Image src={imgUrl} alt="" fill className="object-cover" sizes="80px" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Info & Order Actions */}
          <div className="lg:col-span-6 space-y-6">
            <div>
              <div className="flex items-center justify-between gap-3">
                <span className="text-xs uppercase tracking-[0.2em] text-[#C5A46D] font-semibold">
                  {design.category} • {design.style}
                </span>
                <button
                  type="button"
                  onClick={() => toggleWishlist(design.id)}
                  className={`p-2.5 min-w-[42px] min-h-[42px] rounded-full border transition-colors ${
                    isWishlisted
                      ? 'bg-rose-500/20 border-rose-500/40 text-rose-400'
                      : 'bg-[#161412] border-white/10 text-stone-300 hover:text-rose-400'
                  }`}
                  aria-label="Save to wishlist"
                >
                  <Heart className={`w-4 h-4 ${isWishlisted ? 'fill-rose-400' : ''}`} />
                </button>
              </div>
              <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-[#F8F5EF] mt-2">
                {design.name}
              </h1>
              <p className="text-xs sm:text-sm text-[#A69A8B] mt-4 leading-relaxed">
                {design.description}
              </p>
            </div>

            {/* Specs */}
            <div className="grid grid-cols-2 gap-3 p-4 rounded-2xl bg-[#161412] border border-white/10 text-xs">
              <div>
                <span className="text-stone-400 block">Estimated Gold Weight</span>
                <strong className="text-[#E9D7B0] mt-0.5 block">
                  {design.estimatedWeightRange || 'Customizable to your gold'}
                </strong>
              </div>
              <div>
                <span className="text-stone-400 block">Recommended Occasion</span>
                <strong className="text-[#F8F5EF] mt-0.5 block">{design.occasion}</strong>
              </div>
              <div>
                <span className="text-stone-400 block">Material</span>
                <strong className="text-[#F8F5EF] mt-0.5 block">
                  {design.material || '22K / 18K Gold'}
                </strong>
              </div>
              <div>
                <span className="text-stone-400 block">Making Charges</span>
                <strong className="text-[#C5A46D] mt-0.5 block">Quoted on Assessment</strong>
              </div>
            </div>

            {/* Customization Notes */}
            <div>
              <label
                htmlFor="detail-custom-note"
                className="block text-xs uppercase tracking-wider text-stone-300 font-semibold mb-2"
              >
                Customization Note (Optional)
              </label>
              <textarea
                id="detail-custom-note"
                rows={2}
                value={customization}
                onChange={(e) => setCustomization(e.target.value)}
                placeholder="Preferred weight, ring/bangle size, or antique finish..."
                className="w-full bg-[#161412] border border-white/10 focus:border-[#C5A46D] rounded-xl p-3 text-xs sm:text-sm text-[#F8F5EF] focus:outline-none resize-none"
              />
            </div>

            {/* Primary Action Buttons */}
            <div className="space-y-3">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={handleAddMain}
                  className={`py-3.5 px-5 min-h-[48px] rounded-xl font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 transition-all ${
                    added
                      ? 'bg-emerald-600 text-white'
                      : 'bg-[#C5A46D] hover:bg-[#d8b880] text-black'
                  }`}
                >
                  {added ? (
                    <>
                      <CheckCircle2 className="w-4 h-4" />
                      <span>Added to Enquiry ✓</span>
                    </>
                  ) : (
                    <>
                      <ShoppingBag className="w-4 h-4" />
                      <span>Add to Enquiry Cart</span>
                    </>
                  )}
                </button>

                <Link
                  href={`/custom-order?design=${encodeURIComponent(design.name)}&category=${encodeURIComponent(design.category)}`}
                  className="py-3.5 px-5 min-h-[48px] rounded-xl border border-[#C5A46D]/50 hover:border-[#C5A46D] bg-[#161412] text-[#E9D7B0] font-semibold text-xs uppercase tracking-wider flex items-center justify-center gap-2 transition-all"
                >
                  <Sparkles className="w-4 h-4 text-[#C5A46D]" />
                  <span>Make With My Gold</span>
                </Link>
              </div>

              <button
                type="button"
                onClick={() =>
                  launchWhatsAppEnquiry(buildSingleDesignMessage(design.name, design.refId))
                }
                className="w-full py-3.5 px-5 min-h-[48px] rounded-xl bg-[#25D366] hover:bg-[#20bd5a] text-white font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 transition-all"
              >
                <WhatsAppIcon className="w-4 h-4" />
                <span>Discuss This Design on WhatsApp</span>
              </button>
            </div>

            <div className="flex items-start gap-2.5 text-xs text-[#A69A8B] pt-2">
              <ShieldCheck className="w-4 h-4 text-[#C5A46D] shrink-0 mt-0.5" />
              <span>
                Bring your own old ornaments, coins, or bars. Our goldsmiths weigh and verify purity transparently before crafting.
              </span>
            </div>
          </div>
        </div>

        {/* Related Designs */}
        <section className="mt-20 pt-14 border-t border-white/10">
          <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#F8F5EF] mb-8">
            More Handcrafted Designs
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
            {relatedDesigns.map((item) => (
              <DesignCard
                key={item.id}
                design={item}
                isWishlisted={isClient && wishlistIds.includes(item.id)}
                isJustAdded={!!relatedAddedIds[item.id]}
                onToggleWishlist={toggleWishlist}
                onAddToCart={handleAddRelated}
              />
            ))}
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}

