'use client';

import React, { useState } from 'react';
import { MapPin, Phone, Navigation, ExternalLink, ShieldCheck } from 'lucide-react';
import { SITE_CONFIG, getWhatsAppUrl } from '@/lib/config';
import { WhatsAppIcon } from '@/components/whatsapp-button';

interface VisitLuckySectionProps {
  compactHeading?: boolean;
}

export function VisitLuckySection({ compactHeading = false }: VisitLuckySectionProps) {
  const [mapLoaded, setMapLoaded] = useState(false);
  const whatsappUrl = getWhatsAppUrl(SITE_CONFIG.whatsappDefaultMessage);

  return (
    <section
      id="visit-lucky"
      className="py-20 sm:py-24 px-4 sm:px-6 lg:px-8 bg-[#12100e] border-t border-white/5 w-full overflow-hidden"
      aria-labelledby="visit-lucky-heading"
    >
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          {/* Left: Official Store Details & Contact Actions */}
          <div className="lg:col-span-5 flex flex-col justify-between rounded-2xl sm:rounded-3xl bg-[#181512] border border-[#C5A46D]/25 p-5 sm:p-8 shadow-xl">
            <div className="space-y-5">
              <div>
                <span className="text-xs font-semibold uppercase tracking-[0.25em] text-[#C5A46D]">
                  Secunderabad Workshop
                </span>
                {compactHeading ? (
                  <h2
                    id="visit-lucky-heading"
                    className="font-serif text-3xl sm:text-4xl font-bold text-[#F8F5EF] mt-2"
                  >
                    Visit LUCKY
                  </h2>
                ) : (
                  <h2
                    id="visit-lucky-heading"
                    className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-[#F8F5EF] mt-2"
                  >
                    Visit LUCKY
                  </h2>
                )}
                <div className="w-14 h-[2px] bg-[#C5A46D] mt-3" />
              </div>

              <p className="text-xs sm:text-sm text-[#A69A8B] leading-relaxed">
                Visit our goldsmith workshop in person to test your gold purity transparently, discuss custom ornament designs, and inspect craftsmanship directly with LUCKY.
              </p>

              {/* Address */}
              <div className="p-4 rounded-2xl bg-[#101010] border border-white/10 space-y-3.5 text-xs sm:text-sm">
                <div className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-[#C5A46D] shrink-0 mt-0.5" />
                  <div>
                    <span className="block text-[11px] uppercase tracking-wider text-stone-400">
                      Workshop Address
                    </span>
                    <address className="not-italic text-[#F8F5EF] font-medium mt-0.5 leading-relaxed">
                      {SITE_CONFIG.name}, {SITE_CONFIG.address}
                    </address>
                  </div>
                </div>

                <div className="flex items-start gap-3 pt-3 border-t border-white/5">
                  <Phone className="w-5 h-5 text-[#C5A46D] shrink-0 mt-0.5" />
                  <div>
                    <span className="block text-[11px] uppercase tracking-wider text-stone-400">
                      Phone &amp; WhatsApp
                    </span>
                    <a
                      href={SITE_CONFIG.telHref}
                      className="text-[#E9D7B0] hover:text-[#C5A46D] font-semibold mt-0.5 inline-block transition-colors"
                    >
                      {SITE_CONFIG.phone}
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Primary Actions (Touch-Friendly) */}
            <div className="mt-6 pt-6 border-t border-white/10 space-y-3">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <a
                  href={SITE_CONFIG.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-3.5 min-h-[48px] rounded-xl bg-gradient-to-r from-[#C5A46D] to-[#E9D7B0] text-black font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 shadow-lg hover:brightness-110 transition-all"
                >
                  <Navigation className="w-4 h-4 shrink-0" />
                  <span>Get Directions</span>
                </a>

                <a
                  href={SITE_CONFIG.telHref}
                  className="px-4 py-3.5 min-h-[48px] rounded-xl border border-[#C5A46D]/45 hover:border-[#C5A46D] bg-[#101010] text-[#E9D7B0] font-semibold text-xs uppercase tracking-wider flex items-center justify-center gap-2 transition-all"
                >
                  <Phone className="w-4 h-4 text-[#C5A46D] shrink-0" />
                  <span>Call Now</span>
                </a>
              </div>

              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full px-4 py-3.5 min-h-[48px] rounded-xl bg-[#25D366] hover:bg-[#20bd5a] text-white font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 shadow-lg transition-all"
              >
                <WhatsAppIcon className="w-4 h-4 shrink-0" />
                <span>WhatsApp Us</span>
              </a>
            </div>
          </div>

          {/* Right: Lazy-loaded Interactive Google Map with Clean Fallback */}
          <div className="lg:col-span-7 flex flex-col rounded-2xl sm:rounded-3xl bg-[#161412] border border-[#C5A46D]/30 overflow-hidden shadow-2xl min-h-[300px] sm:min-h-[380px]">
            <div className="relative flex-1 w-full min-h-[260px] sm:min-h-[340px] bg-[#141210]">
              {!mapLoaded && (
                <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center pointer-events-none">
                  <MapPin className="w-8 h-8 text-[#C5A46D] mb-2 opacity-80" />
                  <p className="text-xs text-[#E9D7B0] font-medium">
                    Loading Google Map for {SITE_CONFIG.address}
                  </p>
                </div>
              )}
              <iframe
                title="LUCKY Goldsmith Workshop Location Map — H. No. 1-5-1, Kalasiguda, Secunderabad"
                src={SITE_CONFIG.mapsEmbedUrl}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                onLoad={() => setMapLoaded(true)}
                className="relative z-10 w-full h-full min-h-[260px] sm:min-h-[340px] border-0"
                allowFullScreen
              />
            </div>

            {/* Guaranteed Link Fallback Bar */}
            <div className="px-4 py-3 sm:px-5 bg-[#101010] border-t border-white/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 text-xs">
              <div className="flex items-center gap-2 text-stone-400 min-w-0">
                <ShieldCheck className="w-4 h-4 text-[#C5A46D] shrink-0" />
                <span className="truncate">{SITE_CONFIG.address}</span>
              </div>
              <a
                href={SITE_CONFIG.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-[#C5A46D] hover:text-[#E9D7B0] font-semibold shrink-0 py-1"
              >
                <span>Open Store Pin in Google Maps</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
export default VisitLuckySection;

