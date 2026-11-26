import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ShieldCheck, Scale, Hammer, Gem, ArrowRight, MapPin } from 'lucide-react';
import { Navbar } from '@/components/navbar';
import { Footer } from '@/components/footer';
import { SITE_CONFIG } from '@/lib/config';

export default function AboutPage() {
  return (
    <div className="min-h-dvh bg-[#101010] text-[#F8F5EF] flex flex-col w-full overflow-x-clip">
      <Navbar />

      <main className="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-6 lg:px-8 pt-28 pb-20 space-y-16">
        {/* Hero Story */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          <div className="lg:col-span-7 space-y-5">
            <span className="text-xs font-semibold uppercase tracking-[0.25em] text-[#C5A46D]">
              About {SITE_CONFIG.name}
            </span>
            <h1 className="font-serif text-3xl sm:text-5xl font-bold text-[#F8F5EF] leading-tight">
              Your Gold. Your Story. Our Craft.
            </h1>
            <p className="text-sm sm:text-base text-[#A69A8B] leading-relaxed">
              {SITE_CONFIG.description}
            </p>
            <p className="text-sm text-[#A69A8B] leading-relaxed">
              Instead of forcing families to sell old ornaments at retail deductions or pay showroom markups on new metal, LUCKY puts your own gold at the heart of every piece. From delicate everyday bands to heirloom bridal sets, we craft to order with transparent assessment and direct communication.
            </p>
            <div className="flex items-start gap-2.5 text-xs sm:text-sm text-[#E9D7B0] pt-1">
              <MapPin className="w-4 h-4 text-[#C5A46D] shrink-0 mt-0.5" />
              <span>{SITE_CONFIG.address}</span>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="relative aspect-square w-full max-w-[380px] mx-auto rounded-3xl overflow-hidden border border-[#C5A46D]/35 bg-black shadow-2xl">
              <Image
                src="/images/bridal-gold-set.jpg"
                alt="Handcrafted 22K gold jewellery at LUCKY Goldsmith Workshop"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 380px, 420px"
              />
            </div>
          </div>
        </section>

        {/* Core Values */}
        <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          <div className="p-6 rounded-2xl bg-[#161412] border border-[#C5A46D]/20 space-y-2.5">
            <Scale className="w-6 h-6 text-[#C5A46D]" />
            <h2 className="font-serif text-lg font-bold text-[#F8F5EF]">Transparent Weight</h2>
            <p className="text-xs text-[#A69A8B] leading-relaxed">
              Your existing gold is weighed and purity-tested in person before any melting or crafting begins.
            </p>
          </div>
          <div className="p-6 rounded-2xl bg-[#161412] border border-[#C5A46D]/20 space-y-2.5">
            <Hammer className="w-6 h-6 text-[#C5A46D]" />
            <h2 className="font-serif text-lg font-bold text-[#F8F5EF]">Artisan Craftsmanship</h2>
            <p className="text-xs text-[#A69A8B] leading-relaxed">
              Each ornament is sculpted, set, and finished to your specifications rather than mass-produced.
            </p>
          </div>
          <div className="p-6 rounded-2xl bg-[#161412] border border-[#C5A46D]/20 space-y-2.5">
            <ShieldCheck className="w-6 h-6 text-[#C5A46D]" />
            <h2 className="font-serif text-lg font-bold text-[#F8F5EF]">Direct Pricing</h2>
            <p className="text-xs text-[#A69A8B] leading-relaxed">
              Clear quotation of making charges and timeline directly with the LUCKY workshop owner.
            </p>
          </div>
          <div className="p-6 rounded-2xl bg-[#161412] border border-[#C5A46D]/20 space-y-2.5">
            <Gem className="w-6 h-6 text-[#C5A46D]" />
            <h2 className="font-serif text-lg font-bold text-[#F8F5EF]">Made to Order</h2>
            <p className="text-xs text-[#A69A8B] leading-relaxed">
              Pick from our design inspiration catalogue or share your own reference photo or sketch.
            </p>
          </div>
        </section>

        {/* CTA Banner */}
        <section className="p-6 sm:p-10 rounded-3xl bg-[#181512] border border-[#C5A46D]/30 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div>
            <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#F8F5EF]">
              Ready to Transform Your Gold?
            </h2>
            <p className="text-xs sm:text-sm text-[#A69A8B] mt-1">
              Explore designs or start your custom ornament enquiry directly with LUCKY.
            </p>
          </div>
          <div className="flex flex-col sm:flex-row gap-3 w-full md:w-auto">
            <Link
              href="/collections"
              className="px-6 py-3 min-h-[44px] rounded-full border border-[#C5A46D]/45 text-[#E9D7B0] font-semibold text-xs uppercase tracking-wider inline-flex items-center justify-center"
            >
              Explore Designs
            </Link>
            <Link
              href="/custom-order"
              className="px-6 py-3 min-h-[44px] rounded-full bg-[#C5A46D] hover:bg-[#d8b880] text-black font-bold text-xs uppercase tracking-wider inline-flex items-center justify-center gap-2"
            >
              <span>Create My Ornament</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}

