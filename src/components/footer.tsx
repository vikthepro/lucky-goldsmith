'use client';

import React from 'react';
import Link from 'next/link';
import { LuckyLogo } from '@/components/logo';
import { SITE_CONFIG, getWhatsAppUrl } from '@/lib/config';
import { Phone, MapPin, ShieldCheck, Gem, Navigation } from 'lucide-react';
import { WhatsAppIcon } from '@/components/whatsapp-button';

export function Footer() {
  const currentYear = new Date().getFullYear();
  const whatsappUrl = getWhatsAppUrl(SITE_CONFIG.whatsappDefaultMessage);

  return (
    <footer className="bg-[#0b0a09] border-t border-[#C5A46D]/20 text-[#A69A8B] pt-14 sm:pt-16 pb-24 sm:pb-16 w-full overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-10 pb-12 border-b border-white/10">
          {/* Column 1: Brand & Philosophy */}
          <div className="space-y-4">
            <LuckyLogo variant="full" size={40} />
            <p className="text-xs leading-relaxed text-stone-400 mt-3">
              {SITE_CONFIG.description}
            </p>
            <div className="flex items-center gap-2 pt-1 text-[#C5A46D] text-xs font-medium">
              <ShieldCheck className="w-4 h-4 shrink-0" />
              <span>Custom Gold Ornament Manufacturing</span>
            </div>
          </div>

          {/* Column 2: Explore & Pages */}
          <div>
            <h4 className="font-serif text-sm font-semibold tracking-wider uppercase text-[#F8F5EF] mb-4">
              Explore LUCKY
            </h4>
            <ul className="space-y-2.5 text-xs">
              <li>
                <Link href="/collections" className="hover:text-[#C5A46D] transition-colors">
                  All Jewellery Collections
                </Link>
              </li>
              <li>
                <Link href="/custom-order" className="hover:text-[#C5A46D] transition-colors">
                  Custom Ornament Wizard
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-[#C5A46D] transition-colors">
                  About Us &amp; Our Craft
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-[#C5A46D] transition-colors">
                  Contact &amp; Workshop Visit
                </Link>
              </li>
              <li>
                <Link href="/cart" className="hover:text-[#C5A46D] transition-colors">
                  Enquiry Cart &amp; WhatsApp Checkout
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Workshop Values */}
          <div>
            <h4 className="font-serif text-sm font-semibold tracking-wider uppercase text-[#F8F5EF] mb-4">
              The LUCKY Promise
            </h4>
            <ul className="space-y-2.5 text-xs text-stone-400">
              <li className="flex items-start gap-2">
                <span className="text-[#C5A46D] font-bold shrink-0">✦</span>
                <span>Bring your own gold, select a design, and pay only making charges.</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-[#C5A46D] font-bold shrink-0">✦</span>
                <span>Transparent purity assessment &amp; weighing before and after crafting.</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-[#C5A46D] font-bold shrink-0">✦</span>
                <span>Final charges and payment instructions confirmed directly by LUCKY.</span>
              </li>
            </ul>
          </div>

          {/* Column 4: Verified Store Location & Phone */}
          <div>
            <h4 className="font-serif text-sm font-semibold tracking-wider uppercase text-[#F8F5EF] mb-4">
              Visit &amp; Contact
            </h4>
            <div className="space-y-3 text-xs">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#C5A46D] shrink-0 mt-0.5" />
                <span className="leading-relaxed text-stone-300">{SITE_CONFIG.address}</span>
              </div>

              <div className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-[#C5A46D] shrink-0" />
                <a
                  href={SITE_CONFIG.telHref}
                  className="text-[#E9D7B0] hover:text-[#C5A46D] font-semibold transition-colors"
                >
                  {SITE_CONFIG.phone}
                </a>
              </div>

              <div className="flex flex-wrap gap-2 pt-1">
                <a
                  href={SITE_CONFIG.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3 py-2 min-h-[38px] rounded-lg bg-[#1a1714] border border-[#C5A46D]/30 text-xs text-[#E9D7B0] hover:border-[#C5A46D] transition-colors"
                >
                  <Navigation className="w-3.5 h-3.5 text-[#C5A46D] shrink-0" />
                  <span>Get Directions</span>
                </a>

                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3 py-2 min-h-[38px] rounded-lg bg-[#25D366]/15 border border-[#25D366]/40 text-xs text-[#25D366] hover:bg-[#25D366] hover:text-white transition-colors"
                >
                  <WhatsAppIcon className="w-3.5 h-3.5 shrink-0" />
                  <span>WhatsApp</span>
                </a>
              </div>

              <div className="pt-1">
                <Link
                  href="/custom-order"
                  className="inline-flex items-center gap-1.5 text-xs text-[#C5A46D] hover:text-[#E9D7B0] transition-colors"
                >
                  <Gem className="w-3.5 h-3.5 shrink-0" />
                  <span>Create Custom Ornament →</span>
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom strip */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-[11px] text-stone-500 gap-4 text-center sm:text-left">
          <p>© {currentYear} {SITE_CONFIG.name} Goldsmith &amp; Custom Jewellery. Secunderabad, Telangana.</p>
          <p className="sm:text-right">
            Final gold weight &amp; making charges confirmed after physical gold inspection at LUCKY.
          </p>
        </div>
      </div>
    </footer>
  );
}
export default Footer;
