'use client';

import React, { useState } from 'react';
import { Navbar } from '@/components/navbar';
import { Footer } from '@/components/footer';
import { VisitLuckySection } from '@/components/visit-lucky-section';
import { WhatsAppIcon } from '@/components/whatsapp-button';
import { launchWhatsAppEnquiry } from '@/lib/whatsapp';
import { CheckCircle2 } from 'lucide-react';

export default function ContactPage() {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [opened, setOpened] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim() || !message.trim()) {
      setError('Please fill in your name, phone number, and message.');
      return;
    }
    setError('');
    const formatted = `*LUCKY — WEBSITE CONTACT ENQUIRY*\n\nName: ${name.trim()}\nPhone: ${phone.trim()}\nMessage: ${message.trim()}`;
    launchWhatsAppEnquiry(formatted);
    setOpened(true);
  };

  return (
    <div className="min-h-dvh bg-[#101010] text-[#F8F5EF] flex flex-col w-full overflow-x-clip">
      <Navbar />

      <main className="flex-1 pt-24 sm:pt-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-8">
          <span className="text-xs font-semibold uppercase tracking-[0.25em] text-[#C5A46D]">
            Direct Workshop Contact
          </span>
          <h1 className="font-serif text-3xl sm:text-5xl font-bold text-[#F8F5EF] mt-2">
            Contact LUCKY
          </h1>
          <p className="text-xs sm:text-sm text-[#A69A8B] max-w-2xl mt-3 leading-relaxed">
            Reach us directly by phone, WhatsApp, or visit our Kalasiguda, Secunderabad workshop for gold assessment and custom ornament consultations.
          </p>
        </div>

        {/* Interactive Google Maps & Store Contact Section */}
        <VisitLuckySection compactHeading />

        {/* Direct Message to WhatsApp */}
        <section className="py-16 px-4 sm:px-6 lg:px-8 bg-[#101010]">
          <div className="max-w-3xl mx-auto rounded-2xl sm:rounded-3xl bg-[#161412] border border-[#C5A46D]/25 p-5 sm:p-8">
            <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#F8F5EF] mb-2">
              Send a Quick Enquiry
            </h2>
            <p className="text-xs text-[#A69A8B] mb-6">
              Your message opens directly in WhatsApp with LUCKY (+91 91826 05657).
            </p>

            <form onSubmit={handleSubmit} className="space-y-4" noValidate>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="contact-name" className="block text-[11px] uppercase tracking-wider text-stone-300 mb-1.5">
                    Your Name *
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Enter your name"
                    className="w-full bg-[#101010] border border-white/10 focus:border-[#C5A46D] rounded-xl px-4 py-3 text-sm text-[#F8F5EF] focus:outline-none min-h-[44px]"
                  />
                </div>
                <div>
                  <label htmlFor="contact-phone" className="block text-[11px] uppercase tracking-wider text-stone-300 mb-1.5">
                    Phone / WhatsApp *
                  </label>
                  <input
                    id="contact-phone"
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+91 91826 05657"
                    className="w-full bg-[#101010] border border-white/10 focus:border-[#C5A46D] rounded-xl px-4 py-3 text-sm text-[#F8F5EF] focus:outline-none min-h-[44px]"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="contact-message" className="block text-[11px] uppercase tracking-wider text-stone-300 mb-1.5">
                  Message *
                </label>
                <textarea
                  id="contact-message"
                  rows={3}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Tell us about your gold or ornament design enquiry..."
                  className="w-full bg-[#101010] border border-white/10 focus:border-[#C5A46D] rounded-xl p-3 text-xs sm:text-sm text-[#F8F5EF] focus:outline-none resize-none"
                />
              </div>

              {error && (
                <p className="text-xs text-rose-400">{error}</p>
              )}

              <button
                type="submit"
                className="w-full sm:w-auto px-7 py-3.5 min-h-[48px] rounded-full bg-[#25D366] hover:bg-[#20bd5a] text-white font-bold text-xs uppercase tracking-wider inline-flex items-center justify-center gap-2 shadow-lg transition-all"
              >
                <WhatsAppIcon className="w-4 h-4" />
                <span>Send via WhatsApp</span>
              </button>

              {opened && (
                <div className="p-3 bg-emerald-950/60 border border-emerald-500/40 text-emerald-300 text-xs rounded-xl flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 shrink-0" />
                  <span>WhatsApp opened with your message. Please press Send in WhatsApp to reach LUCKY.</span>
                </div>
              )}
            </form>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}

