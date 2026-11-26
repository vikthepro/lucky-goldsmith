'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Trash2, ShoppingBag, ArrowRight, Sparkles, CheckCircle2 } from 'lucide-react';
import { useCartStore } from '@/lib/cart-store';
import { buildEnquiryMessage, launchWhatsAppEnquiry } from '@/lib/whatsapp';
import { GOLD_PURITY_OPTIONS, GOLD_FORM_OPTIONS } from '@/lib/config';
import { WhatsAppIcon } from '@/components/whatsapp-button';
import Image from 'next/image';
import Link from 'next/link';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
}

export function CartDrawer({ isOpen, onClose }: CartDrawerProps) {
  const { items, removeItem, updateQuantity, clearCart } = useCartStore();

  const [hasGold, setHasGold] = useState(true);
  const [goldWeight, setGoldWeight] = useState('');
  const [goldPurity, setGoldPurity] = useState('22k');
  const [goldForm, setGoldForm] = useState('old-ornament');
  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [notes, setNotes] = useState('');
  const [validationError, setValidationError] = useState('');
  const [waOpened, setWaOpened] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isOpen, onClose]);

  const handleSendWhatsAppEnquiry = (e: React.FormEvent) => {
    e.preventDefault();
    if (items.length === 0) return;

    if (!customerName.trim() || !customerPhone.trim()) {
      setValidationError('Please enter your name and phone number before continuing to WhatsApp.');
      return;
    }

    setValidationError('');

    const message = buildEnquiryMessage(
      items,
      {
        name: customerName.trim(),
        phone: customerPhone.trim(),
        preferredContact: 'WhatsApp',
        notes: notes.trim() || undefined,
      },
      {
        hasGold,
        weight: hasGold ? goldWeight.trim() : undefined,
        purity: hasGold ? goldPurity : undefined,
        form: hasGold ? goldForm : undefined,
      }
    );

    launchWhatsAppEnquiry(message);
    setWaOpened(true);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm"
            aria-hidden="true"
          />

          {/* Drawer Panel */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 28, stiffness: 300 }}
            role="dialog"
            aria-modal="true"
            aria-labelledby="cart-drawer-title"
            className="fixed inset-y-0 right-0 z-50 h-dvh w-full max-w-md bg-[#141210] border-l border-[#C5A46D]/20 shadow-2xl flex flex-col overflow-hidden"
          >
            {/* Header */}
            <div className="flex items-center justify-between gap-2 p-4 sm:p-5 pt-[max(1rem,env(safe-area-inset-top))] border-b border-white/10 bg-[#181614] shrink-0">
              <div className="flex items-center gap-2 min-w-0">
                <ShoppingBag className="w-5 h-5 text-[#C5A46D] shrink-0" />
                <h3 id="cart-drawer-title" className="font-serif text-lg sm:text-xl font-bold text-[#F8F5EF] truncate">
                  Enquiry Selection
                </h3>
                <span className="text-[11px] bg-[#C5A46D]/20 text-[#C5A46D] px-2 py-0.5 rounded-full font-medium shrink-0">
                  {items.length} {items.length === 1 ? 'item' : 'items'}
                </span>
              </div>
              <div className="flex items-center gap-1 shrink-0">
                {items.length > 0 && (
                  <button
                    type="button"
                    onClick={clearCart}
                    className="text-[11px] text-stone-400 hover:text-red-400 px-2 py-1.5 rounded-lg transition-colors"
                  >
                    Clear
                  </button>
                )}
                <button
                  type="button"
                  onClick={onClose}
                  className="p-2 min-w-[40px] min-h-[40px] flex items-center justify-center text-stone-400 hover:text-white rounded-full transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A46D]"
                  aria-label="Close cart"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Scrollable Content */}
            <form
              id="cart-drawer-checkout-form"
              onSubmit={handleSendWhatsAppEnquiry}
              className="flex-1 overflow-y-auto p-4 sm:p-5 space-y-5 min-h-0"
              noValidate
            >
              {items.length === 0 ? (
                <div className="py-12 sm:py-16 text-center px-2">
                  <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-[#1e1b18] flex items-center justify-center text-[#C5A46D]">
                    <ShoppingBag className="w-8 h-8 opacity-60" />
                  </div>
                  <h4 className="font-serif text-lg font-medium text-[#F8F5EF] mb-1">
                    No Designs in Enquiry Yet
                  </h4>
                  <p className="text-xs text-[#A69A8B] max-w-xs mx-auto mb-6">
                    Browse our handcrafted catalogue and click &ldquo;Add to Enquiry&rdquo; to build your custom gold request.
                  </p>
                  <Link
                    href="/collections"
                    onClick={onClose}
                    className="inline-flex items-center justify-center px-6 py-3 min-h-[44px] bg-gradient-to-r from-[#C5A46D] to-[#E9D7B0] text-black font-semibold text-xs tracking-wider uppercase rounded-full hover:brightness-110 transition-all"
                  >
                    Explore Designs
                  </Link>
                </div>
              ) : (
                <>
                  {/* Item List */}
                  <div className="space-y-3">
                    {items.map((item) => (
                      <div
                        key={item.design.id}
                        className="flex gap-3 p-3 rounded-xl bg-[#1b1916] border border-white/5 relative"
                      >
                        <div className="relative w-16 h-16 rounded-lg overflow-hidden bg-black shrink-0 border border-[#C5A46D]/20">
                          <Image
                            src={item.design.image}
                            alt={item.design.name}
                            fill
                            className="object-cover"
                            sizes="64px"
                          />
                        </div>
                        <div className="flex-1 min-w-0">
                          <h4 className="font-serif text-sm font-semibold text-[#F8F5EF] truncate">
                            {item.design.name}
                          </h4>
                          <p className="text-[11px] text-[#C5A46D] font-mono mb-1.5">
                            {item.design.refId}
                          </p>
                          <div className="flex items-center gap-2.5">
                            <span className="text-[11px] text-[#A69A8B]">Qty:</span>
                            <div className="flex items-center border border-white/10 rounded-lg overflow-hidden">
                              <button
                                type="button"
                                onClick={() => updateQuantity(item.design.id, item.quantity - 1)}
                                className="w-8 h-8 flex items-center justify-center text-xs hover:bg-white/5 hover:text-[#C5A46D] transition-colors"
                                aria-label={`Decrease quantity of ${item.design.name}`}
                              >
                                -
                              </button>
                              <span className="px-2.5 text-xs font-medium">{item.quantity}</span>
                              <button
                                type="button"
                                onClick={() => updateQuantity(item.design.id, item.quantity + 1)}
                                className="w-8 h-8 flex items-center justify-center text-xs hover:bg-white/5 hover:text-[#C5A46D] transition-colors"
                                aria-label={`Increase quantity of ${item.design.name}`}
                              >
                                +
                              </button>
                            </div>
                          </div>
                        </div>
                        <button
                          type="button"
                          onClick={() => removeItem(item.design.id)}
                          className="text-stone-500 hover:text-red-400 p-2 min-w-[36px] min-h-[36px] flex items-center justify-center self-start transition-colors"
                          aria-label={`Remove ${item.design.name}`}
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    ))}
                  </div>

                  {/* Customer Gold Form */}
                  <div className="p-3.5 sm:p-4 rounded-xl bg-[#181614] border border-[#C5A46D]/20 space-y-4">
                    <div className="flex items-center gap-2">
                      <Sparkles className="w-4 h-4 text-[#C5A46D] shrink-0" />
                      <h4 className="font-serif text-sm font-semibold text-[#F8F5EF]">
                        Your Gold Details
                      </h4>
                    </div>

                    <div className="grid grid-cols-1 min-[360px]:grid-cols-2 gap-2">
                      <button
                        type="button"
                        onClick={() => setHasGold(true)}
                        className={`py-2.5 px-2 text-xs rounded-lg border transition-all min-h-[40px] ${hasGold
                            ? 'bg-[#C5A46D]/20 border-[#C5A46D] text-[#E9D7B0] font-semibold'
                            : 'border-white/10 text-stone-400 hover:text-white'
                          }`}
                      >
                        I have my own Gold
                      </button>
                      <button
                        type="button"
                        onClick={() => setHasGold(false)}
                        className={`py-2.5 px-2 text-xs rounded-lg border transition-all min-h-[40px] ${!hasGold
                            ? 'bg-[#C5A46D]/20 border-[#C5A46D] text-[#E9D7B0] font-semibold'
                            : 'border-white/10 text-stone-400 hover:text-white'
                          }`}
                      >
                        Need Gold from LUCKY
                      </button>
                    </div>

                    {hasGold && (
                      <div className="grid grid-cols-1 min-[380px]:grid-cols-2 gap-2.5 pt-1">
                        <div>
                          <label htmlFor="drawer-gold-weight" className="block text-[10px] uppercase tracking-wider text-stone-400 mb-1">
                            Approx Weight (g)
                          </label>
                          <input
                            id="drawer-gold-weight"
                            type="text"
                            inputMode="decimal"
                            placeholder="e.g. 25"
                            value={goldWeight}
                            onChange={(e) => setGoldWeight(e.target.value)}
                            className="w-full text-xs bg-[#101010] border border-white/10 rounded-lg p-2.5 text-[#F8F5EF] focus:outline-none focus:border-[#C5A46D]"
                          />
                        </div>
                        <div>
                          <label htmlFor="drawer-gold-purity" className="block text-[10px] uppercase tracking-wider text-stone-400 mb-1">
                            Purity
                          </label>
                          <select
                            id="drawer-gold-purity"
                            value={goldPurity}
                            onChange={(e) => setGoldPurity(e.target.value)}
                            className="w-full text-xs bg-[#101010] border border-white/10 rounded-lg p-2.5 text-[#F8F5EF] focus:outline-none focus:border-[#C5A46D]"
                          >
                            {GOLD_PURITY_OPTIONS.map((opt) => (
                              <option key={opt.value} value={opt.value}>
                                {opt.label}
                              </option>
                            ))}
                          </select>
                        </div>
                        <div className="min-[380px]:col-span-2">
                          <label htmlFor="drawer-gold-form" className="block text-[10px] uppercase tracking-wider text-stone-400 mb-1">
                            Current Gold Form
                          </label>
                          <select
                            id="drawer-gold-form"
                            value={goldForm}
                            onChange={(e) => setGoldForm(e.target.value)}
                            className="w-full text-xs bg-[#101010] border border-white/10 rounded-lg p-2.5 text-[#F8F5EF] focus:outline-none focus:border-[#C5A46D]"
                          >
                            {GOLD_FORM_OPTIONS.map((opt) => (
                              <option key={opt.value} value={opt.value}>
                                {opt.label}
                              </option>
                            ))}
                          </select>
                        </div>
                      </div>
                    )}

                    <div className="pt-2 border-t border-white/10 space-y-2.5">
                      <div>
                        <label htmlFor="drawer-customer-name" className="block text-[10px] uppercase tracking-wider text-stone-400 mb-1">
                          Your Name *
                        </label>
                        <input
                          id="drawer-customer-name"
                          type="text"
                          placeholder="Enter your name"
                          value={customerName}
                          onChange={(e) => setCustomerName(e.target.value)}
                          required
                          className="w-full text-xs bg-[#101010] border border-white/10 rounded-lg p-2.5 text-[#F8F5EF] focus:outline-none focus:border-[#C5A46D]"
                        />
                      </div>
                      <div>
                        <label htmlFor="drawer-customer-phone" className="block text-[10px] uppercase tracking-wider text-stone-400 mb-1">
                          Phone / WhatsApp *
                        </label>
                        <input
                          id="drawer-customer-phone"
                          type="tel"
                          placeholder="e.g. +91 91826 05657"
                          value={customerPhone}
                          onChange={(e) => setCustomerPhone(e.target.value)}
                          required
                          className="w-full text-xs bg-[#101010] border border-white/10 rounded-lg p-2.5 text-[#F8F5EF] focus:outline-none focus:border-[#C5A46D]"
                        />
                      </div>
                      <div>
                        <label htmlFor="drawer-notes" className="block text-[10px] uppercase tracking-wider text-stone-400 mb-1">
                          Custom Instructions
                        </label>
                        <textarea
                          id="drawer-notes"
                          rows={2}
                          placeholder="Specific size, antique finish, stone preferences..."
                          value={notes}
                          onChange={(e) => setNotes(e.target.value)}
                          className="w-full text-xs bg-[#101010] border border-white/10 rounded-lg p-2.5 text-[#F8F5EF] focus:outline-none focus:border-[#C5A46D] resize-none"
                        />
                      </div>
                    </div>
                  </div>

                  {validationError && (
                    <div className="p-3 bg-rose-950/60 border border-rose-500/40 text-rose-300 text-xs rounded-xl">
                      {validationError}
                    </div>
                  )}

                  {waOpened && (
                    <div className="p-3 bg-emerald-950/60 border border-emerald-500/40 text-emerald-300 text-xs rounded-xl flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" />
                      <span>
                        WhatsApp opened with your enquiry summary. Please press Send in WhatsApp; final pricing and payment instructions will be confirmed by the LUCKY business owner.
                      </span>
                    </div>
                  )}
                </>
              )}
            </form>

            {/* Footer with WhatsApp Send & Full Cart/Checkout Links */}
            {items.length > 0 && (
              <div className="p-4 sm:p-5 pb-[max(1rem,env(safe-area-inset-bottom))] border-t border-white/10 bg-[#181614] space-y-3 shrink-0">
                <p className="text-[11px] text-stone-400 leading-snug">
                  Final pricing, making charges, and payment instructions will be confirmed by the LUCKY business owner.
                </p>

                <button
                  type="submit"
                  form="cart-drawer-checkout-form"
                  className="w-full py-3.5 min-h-[44px] bg-[#25D366] hover:bg-[#20bd5a] text-white font-bold text-xs tracking-wider uppercase rounded-xl flex items-center justify-center gap-2 shadow-xl transition-all active:scale-[0.98]"
                >
                  <WhatsAppIcon className="w-4 h-4 shrink-0" />
                  <span>Proceed to Payment via WhatsApp</span>
                </button>

                <div className="flex items-center justify-between gap-3 text-xs pt-0.5">
                  <Link
                    href="/cart"
                    onClick={onClose}
                    className="text-stone-300 hover:text-[#C5A46D] transition-colors underline underline-offset-4"
                  >
                    Open Full Cart
                  </Link>
                  <Link
                    href="/checkout"
                    onClick={onClose}
                    className="inline-flex items-center gap-1 text-[#E9D7B0] hover:text-[#C5A46D] font-medium transition-colors"
                  >
                    <span>Full Checkout Form</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
export default CartDrawer;
