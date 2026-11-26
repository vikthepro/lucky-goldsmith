'use client';

import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useIsClient } from '@/lib/use-is-client';

function shouldShowIntroInitially(): boolean {
  if (typeof window === 'undefined') return false;
  try {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return false;
    }
    return sessionStorage.getItem('lucky_intro_seen') !== 'true';
  } catch {
    return false;
  }
}

export function IntroLoader() {
  const isClient = useIsClient();
  const [dismissed, setDismissed] = useState(false);

  const shouldRender = isClient && !dismissed && shouldShowIntroInitially();

  useEffect(() => {
    if (!shouldRender) return;

    const markSeenAndHide = () => {
      setDismissed(true);
      try {
        sessionStorage.setItem('lucky_intro_seen', 'true');
      } catch {
        // Ignore storage restrictions
      }
    };

    // Short, reliable loader that never traps mobile users or locks scroll
    const timer = setTimeout(markSeenAndHide, 1300);
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') markSeenAndHide();
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      clearTimeout(timer);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [shouldRender]);

  const handleSkip = () => {
    setDismissed(true);
    try {
      sessionStorage.setItem('lucky_intro_seen', 'true');
    } catch {
      // Ignore storage restrictions
    }
  };

  return (
    <AnimatePresence>
      {shouldRender && (
        <motion.div
          key="intro-loader"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.45, ease: 'easeOut' }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#0d0c0b] px-6 text-center select-none overflow-hidden"
          role="status"
          aria-label="Loading LUCKY Goldsmith"
        >
          {/* Subtle Radial Ambient Gold Glow */}
          <div className="absolute w-[min(90vw,460px)] h-[min(90vw,460px)] rounded-full bg-[#C5A46D]/12 blur-[110px] pointer-events-none" />

          {/* Monogram immediately visible (never blank dark screen) */}
          <div className="relative mb-5">
            <div className="relative w-24 h-24 sm:w-28 sm:h-28 flex items-center justify-center">
              <svg
                width="100%"
                height="100%"
                viewBox="0 0 100 100"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <defs>
                  <linearGradient id="introGoldGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#C5A46D" />
                    <stop offset="50%" stopColor="#F4EAD4" />
                    <stop offset="100%" stopColor="#8C6E3D" />
                  </linearGradient>
                </defs>
                <polygon
                  points="50,4 96,50 50,96 4,50"
                  stroke="url(#introGoldGrad)"
                  strokeWidth="2.5"
                  fill="#151311"
                />
                <path
                  d="M38 27 C38 24.5 40 23 44 23 L46 23 C46 25 44 32 44 48 L44 65 C44 69 46.5 70.5 52 70.5 L64 70.5 C67.5 70.5 70 69 71 65 L72.5 65.5 L71 74 L33 74 C31 74 30 72 31 70 L34 68.5 C37 67 38 65 38 61 Z"
                  fill="url(#introGoldGrad)"
                />
              </svg>
            </div>
          </div>

          {/* Wordmark and Tagline immediately visible */}
          <div className="flex flex-col items-center">
            <p className="font-serif text-3xl md:text-4xl font-bold tracking-[0.35em] text-[#F8F5EF]">
              LUCKY
            </p>
            <div className="h-[1px] w-16 bg-gradient-to-r from-transparent via-[#C5A46D] to-transparent my-3" />
            <p className="text-xs md:text-sm uppercase tracking-[0.25em] sm:tracking-[0.3em] text-[#C5A46D] font-medium">
              Goldsmith &amp; Custom Jewellery
            </p>
            <p className="mt-2.5 text-xs text-[#A69A8B] tracking-widest font-light">
              Your Gold • Your Story • Our Craft
            </p>
          </div>

          {/* Skip button */}
          <button
            type="button"
            onClick={handleSkip}
            className="absolute bottom-[max(1.5rem,env(safe-area-inset-bottom))] right-6 text-xs tracking-widest text-[#A69A8B] hover:text-[#C5A46D] border border-white/15 px-4 py-2 min-h-[40px] rounded-full transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A46D]"
          >
            SKIP
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
export default IntroLoader;
