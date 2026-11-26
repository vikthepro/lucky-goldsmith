'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Heart, Eye, CheckCircle2, ShoppingBag } from 'lucide-react';
import type { JewelleryDesign } from '@/lib/demo-data';
import { buildSingleDesignMessage, launchWhatsAppEnquiry } from '@/lib/whatsapp';
import { WhatsAppIcon } from '@/components/whatsapp-button';

interface DesignCardProps {
  design: JewelleryDesign;
  isWishlisted: boolean;
  isJustAdded: boolean;
  onToggleWishlist: (id: string) => void;
  onAddToCart: (design: JewelleryDesign) => void;
  onQuickView?: (design: JewelleryDesign) => void;
}

export function DesignCard({
  design,
  isWishlisted,
  isJustAdded,
  onToggleWishlist,
  onAddToCart,
  onQuickView,
}: DesignCardProps) {
  return (
    <article className="rounded-2xl bg-[#161412] border border-[#C5A46D]/20 overflow-hidden hover:border-[#C5A46D]/60 transition-all flex flex-col group h-full min-w-0">
      {/* Image container */}
      <div className="relative aspect-square w-full bg-black overflow-hidden">
        <Link
          href={`/collections/${design.id}`}
          className="block relative w-full h-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#C5A46D]"
          aria-label={`View ${design.name} details`}
        >
          <Image
            src={design.image}
            alt={design.name}
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-500"
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-60 pointer-events-none" />
        </Link>

        {/* Ref Badge */}
        <span className="absolute top-3 left-3 bg-black/75 backdrop-blur-md border border-[#C5A46D]/40 text-[#E9D7B0] text-[10px] font-mono px-2.5 py-1 rounded-md pointer-events-none">
          {design.refId}
        </span>

        {/* Wishlist Button */}
        <button
          type="button"
          onClick={() => onToggleWishlist(design.id)}
          className={`absolute top-2.5 right-2.5 p-2 min-w-[36px] min-h-[36px] flex items-center justify-center rounded-full backdrop-blur-md transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A46D] ${
            isWishlisted
              ? 'bg-rose-500/20 text-rose-400 border border-rose-500/40'
              : 'bg-black/65 text-stone-300 hover:text-rose-400 border border-white/10'
          }`}
          aria-label={isWishlisted ? `Remove ${design.name} from wishlist` : `Save ${design.name} to wishlist`}
          aria-pressed={isWishlisted}
        >
          <Heart className={`w-4 h-4 ${isWishlisted ? 'fill-rose-400' : ''}`} />
        </button>

        {/* Quick View Button — always visible on mobile/touch, hover/focus on desktop */}
        {onQuickView && (
          <button
            type="button"
            onClick={() => onQuickView(design)}
            className="absolute bottom-2.5 right-2.5 p-2 min-w-[36px] min-h-[36px] flex items-center justify-center rounded-full bg-black/80 text-stone-200 hover:text-[#C5A46D] border border-white/15 opacity-95 sm:opacity-0 sm:group-hover:opacity-100 sm:group-focus-within:opacity-100 transition-opacity focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A46D]"
            aria-label={`Quick view ${design.name}`}
          >
            <Eye className="w-4 h-4" />
          </button>
        )}
      </div>

      {/* Card Details */}
      <div className="p-4 flex-1 flex flex-col justify-between min-w-0">
        <div>
          <div className="flex items-center justify-between gap-2 text-[11px] text-[#C5A46D] mb-1">
            <span className="uppercase tracking-wider truncate">{design.category}</span>
            <span className="shrink-0">{design.style}</span>
          </div>
          <Link
            href={`/collections/${design.id}`}
            className="block group/title focus-visible:outline-none focus-visible:underline"
          >
            <h3 className="font-serif text-lg font-bold text-[#F8F5EF] leading-snug group-hover/title:text-[#C5A46D] transition-colors">
              {design.name}
            </h3>
          </Link>
          <p className="text-xs text-[#A69A8B] line-clamp-2 mt-1.5 leading-relaxed">
            {design.description}
          </p>
          {design.estimatedWeightRange && (
            <div className="mt-2.5 inline-block text-[11px] bg-[#201c18] text-[#E9D7B0] px-2.5 py-0.5 rounded border border-[#C5A46D]/20">
              Est. Gold: {design.estimatedWeightRange}
            </div>
          )}
        </div>

        {/* Card Actions */}
        <div className="pt-4 mt-3 border-t border-white/10 flex items-center gap-2">
          <button
            type="button"
            onClick={() => onAddToCart(design)}
            className={`flex-1 py-2.5 px-3 min-h-[40px] rounded-xl font-semibold text-xs tracking-wider uppercase transition-all flex items-center justify-center gap-1.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A46D] ${
              isJustAdded
                ? 'bg-emerald-600 text-white'
                : 'bg-[#C5A46D] hover:bg-[#d8b880] text-black active:scale-95'
            }`}
          >
            {isJustAdded ? (
              <>
                <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                <span>Added ✓</span>
              </>
            ) : (
              <>
                <ShoppingBag className="w-3.5 h-3.5 shrink-0" />
                <span className="truncate">Add to Enquiry</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={() => launchWhatsAppEnquiry(buildSingleDesignMessage(design.name, design.refId))}
            className="p-2.5 min-w-[40px] min-h-[40px] flex items-center justify-center rounded-xl bg-[#25D366]/20 hover:bg-[#25D366] text-[#25D366] hover:text-white border border-[#25D366]/40 transition-colors shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#25D366]"
            title="Enquire on WhatsApp"
            aria-label={`Enquire about ${design.name} on WhatsApp`}
          >
            <WhatsAppIcon className="w-4 h-4" />
          </button>
        </div>
      </div>
    </article>
  );
}
export default DesignCard;

