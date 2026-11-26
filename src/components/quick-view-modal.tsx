'use client';

import React, { useEffect, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ShoppingBag, ArrowRight } from 'lucide-react';
import type { JewelleryDesign } from '@/lib/demo-data';
import { buildSingleDesignMessage, launchWhatsAppEnquiry } from '@/lib/whatsapp';
import { WhatsAppIcon } from '@/components/whatsapp-button';

interface QuickViewModalProps {
  design: JewelleryDesign | null;
  onClose: () => void;
  onAddToCart: (design: JewelleryDesign) => void;
}

function QuickViewContent({
  design,
  onClose,
  onAddToCart,
}: {
  design: JewelleryDesign;
  onClose: () => void;
  onAddToCart: (design: JewelleryDesign) => void;
}) {
  const [activeImageIdx, setActiveImageIdx] = useState(0);

  const gallery = design.images?.length ? design.images : [design.image];
  const activeImage = gallery[activeImageIdx] || design.image;

  return (
    <motion.div
      initial={{ scale: 0.95, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      exit={{ scale: 0.95, opacity: 0 }}
      className="relative w-full max-w-2xl max-h-[90dvh] overflow-y-auto bg-[#171513] border border-[#C5A46D]/40 rounded-2xl sm:rounded-3xl shadow-2xl z-10 grid grid-cols-1 sm:grid-cols-2"
    >
      {/* Image + Thumbnails */}
      <div className="bg-black flex flex-col">
        <div className="relative aspect-square w-full overflow-hidden">
          <Image
            src={activeImage}
            alt={design.name}
            fill
            className="object-cover"
            sizes="(max-width: 640px) 100vw, 336px"
          />
        </div>
        {gallery.length > 1 && (
          <div className="flex items-center gap-2 p-2.5 bg-[#11100e] border-t border-white/10 overflow-x-auto">
            {gallery.map((imgUrl, idx) => (
              <button
                key={`${design.id}-thumb-${idx}`}
                type="button"
                onClick={() => setActiveImageIdx(idx)}
                className={`relative w-12 h-12 rounded-lg overflow-hidden border transition-all shrink-0 ${
                  idx === activeImageIdx
                    ? 'border-[#C5A46D] ring-1 ring-[#C5A46D]'
                    : 'border-white/10 opacity-65 hover:opacity-100'
                }`}
                aria-label={`View image ${idx + 1} of ${design.name}`}
              >
                <Image src={imgUrl} alt="" fill className="object-cover" sizes="48px" />
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Info & Actions */}
      <div className="p-5 sm:p-6 flex flex-col justify-between">
        <div>
          <div className="flex justify-between items-start gap-2">
            <span className="text-xs uppercase tracking-widest text-[#C5A46D]">
              {design.category} • {design.style}
            </span>
            <button
              type="button"
              onClick={onClose}
              className="p-2 -mr-2 -mt-2 min-w-[36px] min-h-[36px] flex items-center justify-center rounded-full text-stone-400 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A46D]"
              aria-label="Close quick view"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
          <h3 id="quick-view-title" className="font-serif text-xl sm:text-2xl font-bold text-[#F8F5EF] mt-1">
            {design.name}
          </h3>
          <p className="text-xs font-mono text-[#C5A46D] mt-0.5">
            Ref: {design.refId}
          </p>
          <p className="text-xs text-stone-300 mt-3 leading-relaxed">
            {design.description}
          </p>
          <div className="mt-3 flex flex-wrap gap-2 text-[11px]">
            {design.estimatedWeightRange && (
              <span className="px-2.5 py-1 rounded bg-[#221e1a] border border-[#C5A46D]/25 text-[#E9D7B0]">
                Est. Gold: <strong>{design.estimatedWeightRange}</strong>
              </span>
            )}
            <span className="px-2.5 py-1 rounded bg-[#221e1a] border border-white/10 text-stone-300">
              Occasion: {design.occasion}
            </span>
          </div>
        </div>

        <div className="pt-5 border-t border-white/10 space-y-2 mt-5">
          <button
            type="button"
            onClick={() => {
              onAddToCart(design);
              onClose();
            }}
            className="w-full py-3 min-h-[44px] bg-[#C5A46D] hover:bg-[#d8b880] text-black font-bold text-xs uppercase tracking-wider rounded-xl transition-all flex items-center justify-center gap-2"
          >
            <ShoppingBag className="w-4 h-4" />
            <span>Add to Enquiry Selection</span>
          </button>
          <button
            type="button"
            onClick={() => launchWhatsAppEnquiry(buildSingleDesignMessage(design.name, design.refId))}
            className="w-full py-2.5 min-h-[42px] bg-[#25D366] hover:bg-[#20bd5a] text-white font-bold text-xs uppercase tracking-wider rounded-xl transition-all flex items-center justify-center gap-2"
          >
            <WhatsAppIcon className="w-4 h-4" />
            <span>Enquire on WhatsApp</span>
          </button>
          <Link
            href={`/collections/${design.id}`}
            onClick={onClose}
            className="w-full py-2 text-center text-xs text-[#E9D7B0] hover:text-[#C5A46D] flex items-center justify-center gap-1 pt-1"
          >
            <span>Open Full Product Details</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>
    </motion.div>
  );
}

export function QuickViewModal({ design, onClose, onAddToCart }: QuickViewModalProps) {
  useEffect(() => {
    if (!design) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [design, onClose]);

  return (
    <AnimatePresence>
      {design && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="quick-view-title"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/80 backdrop-blur-sm"
            aria-hidden="true"
          />
          <QuickViewContent
            key={design.id}
            design={design}
            onClose={onClose}
            onAddToCart={onAddToCart}
          />
        </div>
      )}
    </AnimatePresence>
  );
}
export default QuickViewModal;
