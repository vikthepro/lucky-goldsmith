'use client';

import React from 'react';
import { Navbar } from '@/components/navbar';
import { Footer } from '@/components/footer';
import { CheckoutForm } from '@/components/checkout-form';

export default function CheckoutPage() {
  return (
    <div className="min-h-screen bg-[#101010] text-[#F8F5EF] flex flex-col w-full overflow-x-hidden">
      <Navbar />

      <main className="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-6 lg:px-8 pt-28 pb-24">
        <div className="mb-10">
          <span className="text-xs font-semibold uppercase tracking-[0.25em] text-[#C5A46D]">
            Direct Goldsmith Quotation
          </span>
          <h1 className="font-serif text-3xl sm:text-5xl font-bold text-[#F8F5EF] mt-2">
            Complete Your WhatsApp Enquiry
          </h1>
          <p className="text-xs sm:text-sm text-[#A69A8B] max-w-2xl mt-3 leading-relaxed">
            Share your gold details and contact preferences. No online payment is collected — our master goldsmith confirms purity, making charges, and timeline directly with you.
          </p>
        </div>

        <CheckoutForm />
      </main>

      <Footer />
    </div>
  );
}

