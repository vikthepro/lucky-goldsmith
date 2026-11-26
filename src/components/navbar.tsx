'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { ShoppingBag, Menu, X, Sparkles, Phone } from 'lucide-react';
import { LuckyLogo } from '@/components/logo';
import { WhatsAppIcon } from '@/components/whatsapp-button';
import { SITE_CONFIG, getWhatsAppUrl } from '@/lib/config';
import { useCartStore } from '@/lib/cart-store';
import { useIsClient } from '@/lib/use-is-client';
import { CartDrawer } from '@/components/cart-drawer';

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [cartDrawerOpen, setCartDrawerOpen] = useState(false);
  const pathname = usePathname();
  const isClient = useIsClient();
  const rawItemCount = useCartStore((s) => s.itemCount());
  const itemCount = isClient ? rawItemCount : 0;
  const cartAriaLabel = `View Enquiry Cart (${itemCount} ${itemCount === 1 ? 'item' : 'items'})`;
  const whatsappUrl = getWhatsAppUrl(SITE_CONFIG.whatsappDefaultMessage);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 30);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileMenuOpen]);

  const navLinks = [
    { label: 'Home', href: '/' },
    { label: 'Collections', href: '/collections' },
    { label: 'Custom Order', href: '/custom-order' },
    { label: 'About', href: '/about' },
    { label: 'Contact', href: '/contact' },
  ];

  const isActive = (href: string) => {
    if (href === '/') return pathname === '/';
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 pt-[env(safe-area-inset-top)] ${
          scrolled || pathname !== '/'
            ? 'bg-[#101010]/95 backdrop-blur-md py-3 border-b border-[#C5A46D]/20 shadow-xl'
            : 'bg-gradient-to-b from-black/85 to-transparent py-4 sm:py-5'
        }`}
      >
        <div className="w-full max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 flex items-center justify-between gap-3">
          {/* Logo */}
          <LuckyLogo variant="full" size={32} />

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-5 xl:gap-8 min-w-0" aria-label="Main navigation">
            {navLinks.map((link) => {
              const active = isActive(link.href);
              return (
                <Link
                  key={link.label}
                  href={link.href}
                  className={`text-[11px] xl:text-xs uppercase tracking-[0.14em] xl:tracking-[0.18em] font-medium whitespace-nowrap transition-colors relative py-1 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A46D] rounded ${
                    active ? 'text-[#C5A46D]' : 'text-stone-300 hover:text-[#C5A46D]'
                  }`}
                >
                  {link.label}
                  <span
                    className={`absolute bottom-0 left-0 h-[1.5px] bg-[#C5A46D] transition-all duration-300 ${
                      active ? 'w-full' : 'w-0 group-hover:w-full'
                    }`}
                  />
                </Link>
              );
            })}
          </nav>

          {/* Desktop Actions: Call, Cart & Enquire Button */}
          <div className="hidden lg:flex items-center gap-2.5 xl:gap-3.5 shrink-0">
            <a
              href={SITE_CONFIG.telHref}
              className="hidden xl:inline-flex items-center gap-1.5 px-3 py-2 min-h-[40px] rounded-full border border-white/10 hover:border-[#C5A46D]/60 text-xs text-stone-200 hover:text-[#E9D7B0] transition-colors whitespace-nowrap"
              aria-label={`Call LUCKY at ${SITE_CONFIG.phone}`}
            >
              <Phone className="w-3.5 h-3.5 text-[#C5A46D]" />
              <span>{SITE_CONFIG.phone}</span>
            </a>

            <button
              type="button"
              onClick={() => setCartDrawerOpen(true)}
              className="relative p-2.5 min-w-[40px] min-h-[40px] flex items-center justify-center rounded-full border border-white/10 hover:border-[#C5A46D]/60 text-stone-300 hover:text-[#E9D7B0] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A46D]"
              aria-label={cartAriaLabel}
            >
              <ShoppingBag className="w-4 h-4" />
              {itemCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-gradient-to-r from-[#C5A46D] to-[#E9D7B0] text-black text-[10px] font-bold w-5 h-5 rounded-full flex items-center justify-center shadow-md">
                  {itemCount}
                </span>
              )}
            </button>

            <Link
              href={pathname === '/' ? '#custom-ornament' : '/custom-order'}
              className="px-4 xl:px-5 py-2 xl:py-2.5 min-h-[40px] rounded-full bg-gradient-to-r from-[#C5A46D] via-[#E9D7B0] to-[#C5A46D] text-black font-semibold text-[11px] xl:text-xs uppercase tracking-wider hover:brightness-110 active:scale-95 transition-all shadow-md flex items-center gap-1.5 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              <Sparkles className="w-3.5 h-3.5 shrink-0" />
              <span>Create My Ornament</span>
            </Link>
          </div>

          {/* Mobile & Tablet Right Controls */}
          <div className="flex lg:hidden items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setCartDrawerOpen(true)}
              className="relative p-2 min-w-[44px] min-h-[44px] flex items-center justify-center rounded-full border border-white/10 text-stone-300 hover:text-[#C5A46D] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A46D]"
              aria-label={cartAriaLabel}
            >
              <ShoppingBag className="w-5 h-5" />
              {itemCount > 0 && (
                <span className="absolute top-0.5 right-0.5 bg-[#C5A46D] text-black text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
                  {itemCount}
                </span>
              )}
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              className="p-2 min-w-[44px] min-h-[44px] flex items-center justify-center text-stone-300 hover:text-white rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A46D]"
              aria-label="Toggle Navigation Menu"
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            className="fixed top-[60px] sm:top-[68px] left-0 right-0 z-40 lg:hidden bg-[#12100e]/98 backdrop-blur-md border-b border-[#C5A46D]/25 shadow-2xl overflow-y-auto max-h-[calc(100dvh-4rem)] px-5 py-5"
          >
            <nav className="flex flex-col space-y-1" aria-label="Mobile navigation">
              {navLinks.map((link) => {
                const active = isActive(link.href);
                return (
                  <Link
                    key={link.label}
                    href={link.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className={`text-base font-serif font-medium tracking-wider py-3 min-h-[44px] flex items-center justify-between border-b border-white/5 ${
                      active ? 'text-[#C5A46D]' : 'text-stone-200 hover:text-[#C5A46D]'
                    }`}
                  >
                    <span>{link.label}</span>
                  </Link>
                );
              })}

              <Link
                href="/cart"
                onClick={() => setMobileMenuOpen(false)}
                className={`text-base font-serif font-medium tracking-wider py-3 min-h-[44px] flex items-center justify-between border-b border-white/5 ${
                  pathname === '/cart' ? 'text-[#C5A46D]' : 'text-stone-200 hover:text-[#C5A46D]'
                }`}
              >
                <span>Enquiry Cart</span>
                {itemCount > 0 && (
                  <span className="text-xs font-sans bg-[#C5A46D]/20 text-[#C5A46D] px-2.5 py-0.5 rounded-full">
                    {itemCount}
                  </span>
                )}
              </Link>

              <div className="pt-4 space-y-2.5">
                <Link
                  href="/custom-order"
                  onClick={() => setMobileMenuOpen(false)}
                  className="w-full py-3.5 min-h-[44px] rounded-xl bg-gradient-to-r from-[#C5A46D] to-[#E9D7B0] text-black font-semibold text-xs uppercase tracking-wider text-center flex items-center justify-center gap-2 shadow-lg"
                >
                  <Sparkles className="w-4 h-4 shrink-0" />
                  <span>Create My Ornament</span>
                </Link>

                <div className="grid grid-cols-2 gap-2.5">
                  <a
                    href={SITE_CONFIG.telHref}
                    onClick={() => setMobileMenuOpen(false)}
                    className="py-3 min-h-[44px] rounded-xl border border-[#C5A46D]/40 bg-[#181512] text-[#E9D7B0] font-semibold text-xs uppercase tracking-wider flex items-center justify-center gap-1.5"
                  >
                    <Phone className="w-3.5 h-3.5 text-[#C5A46D]" />
                    <span>Call Now</span>
                  </a>
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => setMobileMenuOpen(false)}
                    className="py-3 min-h-[44px] rounded-xl bg-[#25D366] text-white font-semibold text-xs uppercase tracking-wider flex items-center justify-center gap-1.5"
                  >
                    <WhatsAppIcon className="w-4 h-4" />
                    <span>WhatsApp</span>
                  </a>
                </div>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Cart Drawer */}
      <CartDrawer isOpen={cartDrawerOpen} onClose={() => setCartDrawerOpen(false)} />
    </>
  );
}
export default Navbar;
