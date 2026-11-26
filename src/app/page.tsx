'use client';

import React, { useState, useMemo } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Sparkles,
  ArrowRight,
  ShieldCheck,
  Scale,
  Hammer,
  Gem,
  CheckCircle2,
  ChevronDown,
  Layers,
  Flame,
  Award,
} from 'lucide-react';

import { IntroLoader } from '@/components/intro-loader';
import { Navbar } from '@/components/navbar';
import { Footer } from '@/components/footer';
import { DesignCard } from '@/components/design-card';
import { QuickViewModal } from '@/components/quick-view-modal';
import { CustomOrderWizard } from '@/components/custom-order-wizard';
import { VisitLuckySection } from '@/components/visit-lucky-section';

import { CATEGORIES } from '@/lib/config';
import { DEMO_DESIGNS, FAQ_DATA, type JewelleryDesign } from '@/lib/demo-data';
import { useCartStore } from '@/lib/cart-store';
import { useWishlistStore } from '@/lib/wishlist-store';
import { useIsClient } from '@/lib/use-is-client';

export default function LuckyHomePage() {
  const isClient = useIsClient();

  // State for Collections Filtering
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [quickViewItem, setQuickViewItem] = useState<JewelleryDesign | null>(null);
  const [addedItemIds, setAddedItemIds] = useState<Record<string, boolean>>({});

  // State for FAQ Accordion
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  // Zustand Stores
  const addItemToCart = useCartStore((s) => s.addItem);
  const { ids: wishlistIds, toggle: toggleWishlist } = useWishlistStore();

  // Filtered designs
  const filteredDesigns = useMemo(() => {
    if (selectedCategory === 'all') return DEMO_DESIGNS;
    return DEMO_DESIGNS.filter((d) => d.category === selectedCategory);
  }, [selectedCategory]);

  const handleAddToCart = (design: JewelleryDesign) => {
    addItemToCart(design);
    setAddedItemIds((prev) => ({ ...prev, [design.id]: true }));
    setTimeout(() => {
      setAddedItemIds((prev) => ({ ...prev, [design.id]: false }));
    }, 1800);
  };

  return (
    <div className="min-h-dvh bg-[#101010] text-[#F8F5EF] overflow-x-clip w-full selection:bg-[#C5A46D] selection:text-black">
      {/* Reliable Brand Loader (SSR content remains immediately visible underneath) */}
      <IntroLoader />

      {/* Main Navigation */}
      <Navbar />

      <main>
        {/* ================= HERO SECTION (Always visible immediately in SSR HTML) ================= */}
        <section
          id="hero"
          className="relative pt-24 sm:pt-28 pb-14 sm:pb-20 px-4 sm:px-6 lg:px-8 overflow-hidden w-full bg-gradient-to-b from-[#181512] via-[#101010] to-[#101010]"
        >
          {/* Ambient Gold Glows */}
          <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[min(90vw,700px)] h-[min(65vw,500px)] bg-[#C5A46D]/12 blur-[140px] pointer-events-none rounded-full" />

          <div className="relative z-10 w-full max-w-7xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
              {/* Left / Top Hero Copy */}
              <div className="lg:col-span-7 text-center lg:text-left flex flex-col items-center lg:items-start">
                {/* Top Badge */}
                <div className="inline-flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-full bg-[#201c18] border border-[#C5A46D]/40 text-[#E9D7B0] text-[10px] sm:text-xs font-medium tracking-wide sm:tracking-wider uppercase mb-5 shadow-md max-w-full text-center">
                  <Sparkles className="w-3 h-3 text-[#C5A46D] shrink-0" />
                  <span>Artisan Goldsmith Workshop • Secunderabad</span>
                </div>

                {/* Main Headline */}
                <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl xl:text-7xl font-bold tracking-tight text-[#F8F5EF] leading-[1.12] max-w-full">
                  Your Gold. Your Story.{' '}
                  <span className="block mt-1 gold-gradient-text">Our Craft.</span>
                </h1>

                {/* Description */}
                <p className="mt-5 sm:mt-6 text-sm sm:text-lg text-[#A69A8B] max-w-xl font-light leading-relaxed">
                  Turn the gold you already own into the jewellery you love. Bring your old ornaments, coins, or raw gold to LUCKY — our master goldsmiths assess, refine, and handcraft them into brand-new bespoke ornaments.
                </p>

                {/* Primary Hero CTAs */}
                <div className="mt-8 flex flex-col sm:flex-row items-stretch sm:items-center justify-center lg:justify-start gap-3 w-full max-w-sm sm:max-w-none">
                  <a
                    href="#custom-ornament"
                    className="px-6 sm:px-8 py-3.5 sm:py-4 min-h-[48px] rounded-full bg-gradient-to-r from-[#C5A46D] via-[#E9D7B0] to-[#C5A46D] text-black font-bold text-xs sm:text-sm tracking-wider uppercase hover:brightness-110 active:scale-95 transition-all shadow-xl flex items-center justify-center gap-2 group text-center"
                  >
                    <span>Create My Ornament</span>
                    <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1 shrink-0" />
                  </a>

                  <a
                    href="#collections"
                    className="px-6 sm:px-8 py-3.5 sm:py-4 min-h-[48px] rounded-full border border-[#C5A46D]/45 hover:border-[#C5A46D] bg-[#161412] hover:bg-[#1f1c19] text-[#E9D7B0] font-semibold text-xs sm:text-sm tracking-wider uppercase transition-all flex items-center justify-center gap-2 text-center"
                  >
                    <span>Explore Designs</span>
                  </a>
                </div>
              </div>

              {/* Right / Hero Jewellery Showcase Image */}
              <div className="lg:col-span-5 flex justify-center w-full">
                <div className="relative w-full max-w-[340px] sm:max-w-[400px] lg:max-w-none aspect-square rounded-3xl overflow-hidden border border-[#C5A46D]/40 bg-[#141210] shadow-[0_20px_60px_rgba(0,0,0,0.7)] gold-glow">
                  <Image
                    src="/images/bridal-gold-set.jpg"
                    alt="Handcrafted 22K South Indian gold bridal temple necklace and jhumka earrings by LUCKY Goldsmith"
                    fill
                    priority
                    className="object-cover"
                    sizes="(max-width: 640px) 340px, (max-width: 1024px) 400px, 480px"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent pointer-events-none" />
                  <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between gap-2 text-xs">
                    <span className="px-3 py-1 rounded-full bg-black/75 border border-[#C5A46D]/40 text-[#E9D7B0] font-medium backdrop-blur-sm">
                      Crafted From Your Gold
                    </span>
                    <Link
                      href="/collections/10"
                      className="px-3 py-1 rounded-full bg-[#C5A46D] text-black font-bold hover:brightness-110 transition-all"
                    >
                      View Design
                    </Link>
                  </div>
                </div>
              </div>
            </div>

            {/* Trust Highlights Strip */}
            <div className="mt-12 sm:mt-16 w-full pt-8 border-t border-white/10 grid grid-cols-1 min-[360px]:grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4 text-center">
              <div className="flex flex-col items-center p-2.5 sm:p-3">
                <Scale className="w-5 h-5 text-[#C5A46D] mb-1.5 shrink-0" />
                <span className="text-xs font-semibold text-[#F8F5EF]">Exact Weight Match</span>
                <span className="text-[11px] text-stone-400 mt-0.5">Transparent weighing before &amp; after</span>
              </div>
              <div className="flex flex-col items-center p-2.5 sm:p-3">
                <Hammer className="w-5 h-5 text-[#C5A46D] mb-1.5 shrink-0" />
                <span className="text-xs font-semibold text-[#F8F5EF]">Master Craftsmen</span>
                <span className="text-[11px] text-stone-400 mt-0.5">Decades of artisan experience</span>
              </div>
              <div className="flex flex-col items-center p-2.5 sm:p-3">
                <ShieldCheck className="w-5 h-5 text-[#C5A46D] mb-1.5 shrink-0" />
                <span className="text-xs font-semibold text-[#F8F5EF]">Pure Making Charges</span>
                <span className="text-[11px] text-stone-400 mt-0.5">No retail markup or showroom fees</span>
              </div>
              <div className="flex flex-col items-center p-2.5 sm:p-3">
                <Gem className="w-5 h-5 text-[#C5A46D] mb-1.5 shrink-0" />
                <span className="text-xs font-semibold text-[#F8F5EF]">100% Customization</span>
                <span className="text-[11px] text-stone-400 mt-0.5">Crafted to your exact specifications</span>
              </div>
            </div>
          </div>
        </section>

        {/* ================= PROCESS SECTION ("HOW LUCKY WORKS") ================= */}
        <section id="how-it-works" className="py-20 sm:py-24 px-4 sm:px-6 lg:px-8 bg-[#141210] relative w-full overflow-hidden">
          <div className="max-w-7xl mx-auto w-full">
            <div className="text-center max-w-2xl mx-auto mb-12 sm:mb-16">
              <span className="text-xs font-semibold uppercase tracking-[0.25em] text-[#C5A46D]">
                Transparent &amp; Simple
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-[#F8F5EF] mt-2">
                How Lucky Works
              </h2>
              <div className="w-16 h-[2px] bg-[#C5A46D] mx-auto mt-4" />
              <p className="mt-4 text-xs sm:text-sm text-[#A69A8B] leading-relaxed">
                We eliminate traditional jewellery markups. You supply the gold, we provide master craftsmanship.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8 relative w-full">
              <div className="p-6 rounded-2xl bg-[#1a1714] border border-[#C5A46D]/20 relative hover:border-[#C5A46D]/60 transition-all group">
                <div className="w-12 h-12 rounded-xl bg-[#25201b] border border-[#C5A46D]/40 flex items-center justify-center text-[#C5A46D] font-serif font-bold text-xl mb-5 group-hover:scale-110 transition-transform">
                  01
                </div>
                <h3 className="font-serif text-lg font-bold text-[#F8F5EF] mb-2">
                  Bring Your Gold
                </h3>
                <p className="text-xs text-[#A69A8B] leading-relaxed">
                  Bring old ornaments, heirloom pieces, coins, or scrap gold. We test purity and weigh everything in your presence with absolute transparency.
                </p>
              </div>

              <div className="p-6 rounded-2xl bg-[#1a1714] border border-[#C5A46D]/20 relative hover:border-[#C5A46D]/60 transition-all group">
                <div className="w-12 h-12 rounded-xl bg-[#25201b] border border-[#C5A46D]/40 flex items-center justify-center text-[#C5A46D] font-serif font-bold text-xl mb-5 group-hover:scale-110 transition-transform">
                  02
                </div>
                <h3 className="font-serif text-lg font-bold text-[#F8F5EF] mb-2">
                  Select or Co-Design
                </h3>
                <p className="text-xs text-[#A69A8B] leading-relaxed">
                  Choose from our extensive catalogue, share a reference photo, or customize weight, finish, and motif details with our goldsmith.
                </p>
              </div>

              <div className="p-6 rounded-2xl bg-[#1a1714] border border-[#C5A46D]/20 relative hover:border-[#C5A46D]/60 transition-all group">
                <div className="w-12 h-12 rounded-xl bg-[#25201b] border border-[#C5A46D]/40 flex items-center justify-center text-[#C5A46D] font-serif font-bold text-xl mb-5 group-hover:scale-110 transition-transform">
                  03
                </div>
                <h3 className="font-serif text-lg font-bold text-[#F8F5EF] mb-2">
                  Workshop Crafting
                </h3>
                <p className="text-xs text-[#A69A8B] leading-relaxed">
                  Our goldsmiths melt, refine, cast, and meticulously carve your ornament by hand using authentic South Indian artisan techniques.
                </p>
              </div>

              <div className="p-6 rounded-2xl bg-[#1a1714] border border-[#C5A46D]/20 relative hover:border-[#C5A46D]/60 transition-all group">
                <div className="w-12 h-12 rounded-xl bg-[#25201b] border border-[#C5A46D]/40 flex items-center justify-center text-[#C5A46D] font-serif font-bold text-xl mb-5 group-hover:scale-110 transition-transform">
                  04
                </div>
                <h3 className="font-serif text-lg font-bold text-[#F8F5EF] mb-2">
                  Inspect &amp; Cherish
                </h3>
                <p className="text-xs text-[#A69A8B] leading-relaxed">
                  Receive your custom jewellery along with a complete gold weight breakdown. Pay only the agreed making charges and celebrate your bespoke creation.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ================= COLLECTIONS SHOWCASE ================= */}
        <section id="collections" className="py-20 sm:py-24 px-4 sm:px-6 lg:px-8 bg-[#101010] w-full overflow-hidden">
          <div className="max-w-7xl mx-auto w-full overflow-hidden">
            {/* Header */}
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10 sm:mb-12">
              <div>
                <span className="text-xs font-semibold uppercase tracking-[0.25em] text-[#C5A46D]">
                  Handcrafted Inspiration
                </span>
                <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-[#F8F5EF] mt-2">
                  Jewellery Collections
                </h2>
              </div>
              <div className="flex flex-col sm:items-end gap-2">
                <p className="text-xs sm:text-sm text-[#A69A8B] max-w-md md:text-right">
                  Any of these designs can be manufactured using your gold. Making charges are confirmed upon gold assessment.
                </p>
                <Link
                  href="/collections"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#C5A46D] hover:text-[#E9D7B0] transition-colors"
                >
                  <span>Explore All Designs &amp; Search</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>

            {/* Category Filter Pills */}
            <div className="flex items-center gap-2 overflow-x-auto sm:flex-wrap sm:overflow-visible pb-4 mb-8 sm:mb-10 w-full max-w-full no-scrollbar">
              <button
                type="button"
                onClick={() => setSelectedCategory('all')}
                className={`px-4 sm:px-5 py-2 min-h-[38px] rounded-full text-xs font-medium tracking-wider whitespace-nowrap shrink-0 transition-all ${
                  selectedCategory === 'all'
                    ? 'bg-[#C5A46D] text-black font-bold shadow-lg'
                    : 'bg-[#181614] text-stone-300 hover:text-white border border-white/10'
                }`}
              >
                All Designs ({DEMO_DESIGNS.length})
              </button>
              {CATEGORIES.map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setSelectedCategory(cat.id)}
                  className={`px-4 py-2 min-h-[38px] rounded-full text-xs font-medium tracking-wider whitespace-nowrap shrink-0 transition-all flex items-center gap-1.5 ${
                    selectedCategory === cat.id
                      ? 'bg-[#C5A46D] text-black font-bold shadow-lg'
                      : 'bg-[#181614] text-stone-300 hover:text-white border border-white/10'
                  }`}
                >
                  <span>{cat.icon}</span>
                  <span>{cat.name}</span>
                </button>
              ))}
            </div>

            {/* Product Grid */}
            {filteredDesigns.length === 0 ? (
              <div className="py-12 px-6 text-center rounded-2xl bg-[#161412] border border-white/10">
                <p className="text-sm text-[#A69A8B] mb-4">
                  Custom designs are created directly from your inspiration or sketch.
                </p>
                <Link
                  href="/custom-order"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#C5A46D] text-black font-bold text-xs uppercase tracking-wider"
                >
                  <span>Start Custom Ornament Wizard</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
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
        </section>

        {/* ================= CUSTOM ORNAMENT MANUFACTURING WIZARD ================= */}
        <section
          id="custom-ornament"
          className="py-20 sm:py-24 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-[#141210] to-[#101010] relative w-full overflow-hidden"
        >
          <div className="max-w-5xl mx-auto w-full">
            <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-14">
              <span className="text-xs font-semibold uppercase tracking-[0.25em] text-[#C5A46D]">
                Bespoke Manufacturing
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-[#F8F5EF] mt-2">
                Custom Gold Jewellery
              </h2>
              <div className="w-16 h-[2px] bg-[#C5A46D] mx-auto mt-4" />
              <p className="mt-4 text-xs sm:text-sm text-[#A69A8B]">
                Configure your requirements step by step. Upload a reference image, declare your gold weight &amp; purity, and proceed to WhatsApp enquiry.
              </p>
            </div>

            <CustomOrderWizard />
          </div>
        </section>

        {/* ================= TRANSFORM OLD GOLD SECTION ================= */}
        <section className="py-20 sm:py-24 px-4 sm:px-6 lg:px-8 bg-[#0d0c0a] relative w-full overflow-hidden">
          <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-12 items-center">
            <div>
              <span className="text-xs font-semibold uppercase tracking-[0.25em] text-[#C5A46D]">
                Gold Transformation
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-[#F8F5EF] mt-2 leading-tight">
                Don&apos;t Let Your Old Gold Sit Locked Away.
              </h2>
              <div className="w-16 h-[2px] bg-[#C5A46D] mt-4 mb-6" />
              <p className="text-sm text-[#A69A8B] leading-relaxed mb-6">
                Many households possess broken chains, single earrings, out-of-fashion bangles, or heavy traditional sets that are rarely worn. Selling them at retail shops often incurs steep deductions and depreciation.
              </p>
              <p className="text-sm text-[#A69A8B] leading-relaxed mb-8">
                At LUCKY, your gold is melted down and recast into exquisite contemporary or heritage designs of your choice. You retain the full value of your gold and pay only for authentic artisan craftsmanship.
              </p>

              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-[#C5A46D] shrink-0 mt-0.5" />
                  <div>
                    <h4 className="text-sm font-semibold text-[#F8F5EF]">Zero Deduction on Real Gold</h4>
                    <p className="text-xs text-stone-400">Exact gold calculation based on tested carat purity.</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-[#C5A46D] shrink-0 mt-0.5" />
                  <div>
                    <h4 className="text-sm font-semibold text-[#F8F5EF]">Combine Multiple Old Pieces</h4>
                    <p className="text-xs text-stone-400">Melt diverse gold items together to forge a single signature bridal or daily wear piece.</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-[#C5A46D] shrink-0 mt-0.5" />
                  <div>
                    <h4 className="text-sm font-semibold text-[#F8F5EF]">Direct Goldsmith Dialogue</h4>
                    <p className="text-xs text-stone-400">Speak directly with the goldsmith sculpting your ornament.</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Visual Showcase Card */}
            <div className="relative rounded-2xl sm:rounded-3xl bg-gradient-to-tr from-[#1b1713] to-[#25201a] border border-[#C5A46D]/30 p-5 sm:p-8 shadow-2xl">
              <div className="flex items-center gap-3.5 sm:gap-4 mb-6">
                <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-2xl bg-[#101010] border border-[#C5A46D]/40 flex items-center justify-center shrink-0">
                  <Flame className="w-6 h-6 sm:w-7 sm:h-7 text-[#C5A46D]" />
                </div>
                <div className="min-w-0">
                  <h3 className="font-serif text-lg sm:text-xl font-bold text-[#F8F5EF]">
                    The Melting &amp; Forging Process
                  </h3>
                  <p className="text-xs text-[#C5A46D]">Artisanal Tradition Meets Precision</p>
                </div>
              </div>

              <div className="space-y-3 text-xs text-stone-300 leading-relaxed border-t border-white/10 pt-5">
                <div className="flex flex-col min-[420px]:flex-row min-[420px]:justify-between min-[420px]:items-center gap-1 py-2 border-b border-white/5">
                  <span className="text-stone-400">Step A: Purity Assessment</span>
                  <span className="text-[#E9D7B0] font-semibold">Touchstone &amp; Spectrometer Verified</span>
                </div>
                <div className="flex flex-col min-[420px]:flex-row min-[420px]:justify-between min-[420px]:items-center gap-1 py-2 border-b border-white/5">
                  <span className="text-stone-400">Step B: Melting &amp; Ingot Casting</span>
                  <span className="text-[#E9D7B0] font-semibold">High Temperature Crucible</span>
                </div>
                <div className="flex flex-col min-[420px]:flex-row min-[420px]:justify-between min-[420px]:items-center gap-1 py-2 border-b border-white/5">
                  <span className="text-stone-400">Step C: Hand Carving &amp; Setting</span>
                  <span className="text-[#E9D7B0] font-semibold">Traditional Chisel &amp; Wire Drawing</span>
                </div>
                <div className="flex flex-col min-[420px]:flex-row min-[420px]:justify-between min-[420px]:items-center gap-1 py-2">
                  <span className="text-stone-400">Step D: Hallmarking &amp; Polish</span>
                  <span className="text-[#E9D7B0] font-semibold">Mirror Luster / Antique Patina</span>
                </div>
              </div>

              <div className="mt-6 pt-5 border-t border-white/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
                <span className="text-xs text-stone-400">Have questions about your gold?</span>
                <a
                  href="#custom-ornament"
                  className="w-full sm:w-auto text-center px-5 py-2.5 min-h-[40px] inline-flex items-center justify-center rounded-full bg-[#C5A46D] hover:bg-[#d8b880] text-black font-bold text-xs uppercase tracking-wider transition-all"
                >
                  Inquire Now
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* ================= MASTER CRAFTSMANSHIP SECTION ================= */}
        <section id="craftsmanship" className="py-20 sm:py-24 px-4 sm:px-6 lg:px-8 bg-[#12100e] w-full overflow-hidden">
          <div className="max-w-7xl mx-auto text-center w-full">
            <span className="text-xs font-semibold uppercase tracking-[0.25em] text-[#C5A46D]">
              The Art of Goldsmithing
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-[#F8F5EF] mt-2">
              South Indian Heritage Crafts
            </h2>
            <div className="w-16 h-[2px] bg-[#C5A46D] mx-auto mt-4 mb-12 sm:mb-16" />

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 text-left">
              <div className="p-6 sm:p-7 rounded-2xl bg-[#171512] border border-[#C5A46D]/20 hover:border-[#C5A46D]/60 transition-all">
                <Award className="w-8 h-8 text-[#C5A46D] mb-4" />
                <h3 className="font-serif text-xl font-bold text-[#F8F5EF] mb-2">
                  Temple Nakshi &amp; Filigree
                </h3>
                <p className="text-xs text-[#A69A8B] leading-relaxed">
                  Hand-embossed motifs of deities, florets, and traditional iconography carved directly into gold sheets using time-honored chisels and repousse techniques.
                </p>
              </div>

              <div className="p-6 sm:p-7 rounded-2xl bg-[#171512] border border-[#C5A46D]/20 hover:border-[#C5A46D]/60 transition-all">
                <Layers className="w-8 h-8 text-[#C5A46D] mb-4" />
                <h3 className="font-serif text-xl font-bold text-[#F8F5EF] mb-2">
                  Precision Gem &amp; Stone Setting
                </h3>
                <p className="text-xs text-[#A69A8B] leading-relaxed">
                  Secure prong, bezel, and kemp stone encrusting that withstands generations of daily wear while maximizing gemstone brilliance and natural gold warmth.
                </p>
              </div>

              <div className="p-6 sm:p-7 rounded-2xl bg-[#171512] border border-[#C5A46D]/20 hover:border-[#C5A46D]/60 transition-all">
                <Sparkles className="w-8 h-8 text-[#C5A46D] mb-4" />
                <h3 className="font-serif text-xl font-bold text-[#F8F5EF] mb-2">
                  Custom Alloys &amp; Sizing
                </h3>
                <p className="text-xs text-[#A69A8B] leading-relaxed">
                  Tailored 22K (91.6%) and 18K (75%) alloy compounding, custom chain linking, seamless bangle hinges, and bespoke ring sizings fitted to comfort.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ================= FAQ SECTION ================= */}
        <section id="faq" className="py-20 sm:py-24 px-4 sm:px-6 lg:px-8 bg-[#101010] w-full overflow-hidden">
          <div className="max-w-4xl mx-auto w-full">
            <div className="text-center mb-12 sm:mb-16">
              <span className="text-xs font-semibold uppercase tracking-[0.25em] text-[#C5A46D]">
                Got Questions?
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-[#F8F5EF] mt-2">
                Frequently Asked Questions
              </h2>
              <div className="w-16 h-[2px] bg-[#C5A46D] mx-auto mt-4" />
            </div>

            <div className="space-y-3.5 sm:space-y-4">
              {FAQ_DATA.map((item, idx) => {
                const isOpen = openFaqIndex === idx;
                return (
                  <div
                    key={item.question}
                    className="rounded-2xl bg-[#161412] border border-white/10 overflow-hidden transition-colors"
                  >
                    <button
                      type="button"
                      onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                      aria-expanded={isOpen}
                      className="w-full p-4 sm:p-5 text-left flex items-center justify-between gap-4 focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#C5A46D]"
                    >
                      <span className="font-serif text-base sm:text-lg font-semibold text-[#F8F5EF]">
                        {item.question}
                      </span>
                      <ChevronDown
                        className={`w-5 h-5 text-[#C5A46D] shrink-0 transition-transform duration-300 ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                      />
                    </button>

                    <AnimatePresence>
                      {isOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.25 }}
                        >
                          <div className="px-4 sm:px-5 pb-5 pt-1 text-xs sm:text-sm text-[#A69A8B] leading-relaxed border-t border-white/5">
                            {item.answer}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* ================= VISIT LUCKY & GOOGLE MAPS SECTION ================= */}
        <VisitLuckySection />
      </main>

      {/* Quick View Modal */}
      <QuickViewModal
        design={quickViewItem}
        onClose={() => setQuickViewItem(null)}
        onAddToCart={handleAddToCart}
      />

      {/* Main Footer */}
      <Footer />
    </div>
  );
}
