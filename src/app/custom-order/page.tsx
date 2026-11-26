'use client';

import React, { Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import { Navbar } from '@/components/navbar';
import { Footer } from '@/components/footer';
import { CustomOrderWizard } from '@/components/custom-order-wizard';

const CATEGORY_TO_ORNAMENT: Record<string, string> = {
  necklaces: 'Necklace',
  rings: 'Ring',
  bangles: 'Bangles',
  earrings: 'Earrings',
  chains: 'Chain',
  pendants: 'Pendant',
  mangalsutras: 'Mangalsutra',
  bridal: 'Bridal Set',
};

function CustomOrderContent() {
  const searchParams = useSearchParams();
  const designParam = searchParams.get('design');
  const categoryParam = searchParams.get('category') || '';

  const initialOrnament =
    CATEGORY_TO_ORNAMENT[categoryParam.toLowerCase()] || 'Necklace';
  const initialNotes = designParam
    ? `Interested in customizing the "${designParam}" design using my own gold.`
    : '';

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pt-28 pb-20 w-full">
      <div className="mb-8">
        <Link
          href="/collections"
          className="inline-flex items-center gap-1.5 text-xs text-[#C5A46D] hover:underline mb-4"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Explore Catalogue Designs</span>
        </Link>
        <h1 className="font-serif text-3xl sm:text-5xl font-bold text-[#F8F5EF]">
          Custom Ornament Wizard
        </h1>
        <p className="text-xs sm:text-sm text-[#A69A8B] max-w-2xl mt-3 leading-relaxed">
          Tell us what ornament you want crafted, how much gold you have, and your preferred finishing. Send directly to our master goldsmith on WhatsApp.
        </p>
      </div>

      <CustomOrderWizard
        initialOrnamentType={initialOrnament}
        initialNotes={initialNotes}
      />
    </div>
  );
}

export default function CustomOrderPage() {
  return (
    <div className="min-h-screen bg-[#101010] text-[#F8F5EF] flex flex-col w-full overflow-x-hidden">
      <Navbar />
      <main className="flex-1">
        <Suspense
          fallback={
            <div className="max-w-5xl mx-auto px-4 pt-32 pb-20 text-sm text-[#A69A8B]">
              Loading custom ornament wizard...
            </div>
          }
        >
          <CustomOrderContent />
        </Suspense>
      </main>
      <Footer />
    </div>
  );
}

