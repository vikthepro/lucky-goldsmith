'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useForm, useWatch } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { ShieldCheck, CheckCircle2, ShoppingBag, ArrowLeft, Upload, X } from 'lucide-react';
import { useCartStore } from '@/lib/cart-store';
import { useIsClient } from '@/lib/use-is-client';
import { GOLD_PURITY_OPTIONS, GOLD_FORM_OPTIONS } from '@/lib/config';
import { buildEnquiryMessage, launchWhatsAppEnquiry } from '@/lib/whatsapp';
import { WhatsAppIcon } from '@/components/whatsapp-button';

const checkoutSchema = z.object({
  name: z.string().trim().min(2, 'Please enter your full name'),
  phone: z
    .string()
    .trim()
    .min(8, 'Please enter a valid phone or WhatsApp number'),
  preferredContact: z.enum(['WhatsApp', 'Phone Call', 'Either']),
  consultationDate: z.string().optional(),
  hasGold: z.boolean(),
  weight: z.string().optional(),
  purity: z.string().optional(),
  form: z.string().optional(),
  desiredWeight: z.string().optional(),
  notes: z.string().optional(),
});

type CheckoutValues = z.infer<typeof checkoutSchema>;

export function CheckoutForm() {
  const isClient = useIsClient();
  const { items } = useCartStore();
  const [waOpened, setWaOpened] = useState(false);
  const [referenceFileName, setReferenceFileName] = useState('');
  const [referencePreviewUrl, setReferencePreviewUrl] = useState('');

  const {
    register,
    handleSubmit,
    control,
    setValue,
    formState: { errors },
  } = useForm<CheckoutValues>({
    resolver: zodResolver(checkoutSchema),
    defaultValues: {
      name: '',
      phone: '',
      preferredContact: 'WhatsApp',
      consultationDate: '',
      hasGold: true,
      weight: '',
      purity: '22k',
      form: 'old-ornament',
      desiredWeight: '',
      notes: '',
    },
  });

  const hasGold = useWatch({ control, name: 'hasGold' });

  const handleReferenceUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file || !file.type.startsWith('image/')) return;
    setReferenceFileName(file.name);
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') setReferencePreviewUrl(reader.result);
    };
    reader.readAsDataURL(file);
  };

  const onSubmit = (data: CheckoutValues) => {
    if (items.length === 0) return;

    const message = buildEnquiryMessage(
      items,
      {
        name: data.name,
        phone: data.phone,
        preferredContact: data.preferredContact,
        consultationDate: data.consultationDate || undefined,
        notes: data.notes || undefined,
        referenceImageName: referenceFileName || undefined,
      },
      {
        hasGold: data.hasGold,
        weight: data.hasGold ? data.weight || undefined : undefined,
        purity: data.hasGold ? data.purity || undefined : undefined,
        form: data.hasGold ? data.form || undefined : undefined,
        desiredWeight: data.desiredWeight || undefined,
      }
    );

    launchWhatsAppEnquiry(message);
    setWaOpened(true);
  };

  if (!isClient) {
    return (
      <div className="max-w-xl mx-auto text-center py-16 px-4 rounded-3xl bg-[#161412] border border-[#C5A46D]/20 text-xs text-[#A69A8B]">
        Loading your enquiry summary...
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="max-w-xl mx-auto text-center py-16 px-4 rounded-3xl bg-[#161412] border border-[#C5A46D]/20">
        <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-[#201c18] flex items-center justify-center text-[#C5A46D]">
          <ShoppingBag className="w-8 h-8 opacity-75" />
        </div>
        <h2 className="font-serif text-2xl font-bold text-[#F8F5EF] mb-2">
          Your Enquiry Cart is Empty
        </h2>
        <p className="text-xs sm:text-sm text-[#A69A8B] mb-6">
          Add one or more jewellery designs before proceeding to WhatsApp enquiry, or create a completely bespoke ornament.
        </p>
        <div className="flex flex-col sm:flex-row justify-center gap-3">
          <Link
            href="/collections"
            className="px-6 py-3 min-h-[44px] rounded-full bg-[#C5A46D] hover:bg-[#d8b880] text-black font-bold text-xs uppercase tracking-wider inline-flex items-center justify-center"
          >
            Explore Designs
          </Link>
          <Link
            href="/custom-order"
            className="px-6 py-3 min-h-[44px] rounded-full border border-[#C5A46D]/40 text-[#E9D7B0] font-semibold text-xs uppercase tracking-wider inline-flex items-center justify-center"
          >
            Custom Order Wizard
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
      {/* Left: Form */}
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="lg:col-span-7 space-y-6 rounded-2xl sm:rounded-3xl bg-[#161412] border border-[#C5A46D]/25 p-5 sm:p-8"
        noValidate
      >
        {/* Gold Details */}
        <div className="space-y-4">
          <h2 className="font-serif text-xl font-bold text-[#F8F5EF]">
            1. Your Gold Availability
          </h2>
          <div className="grid grid-cols-1 min-[360px]:grid-cols-2 gap-2.5">
            <button
              type="button"
              onClick={() => setValue('hasGold', true)}
              className={`py-3 px-3 min-h-[44px] rounded-xl text-xs font-semibold border transition-all ${
                hasGold
                  ? 'bg-[#C5A46D]/20 border-[#C5A46D] text-[#E9D7B0]'
                  : 'bg-[#101010] border-white/10 text-stone-400 hover:text-white'
              }`}
            >
              I will bring my own Gold
            </button>
            <button
              type="button"
              onClick={() => setValue('hasGold', false)}
              className={`py-3 px-3 min-h-[44px] rounded-xl text-xs font-semibold border transition-all ${
                !hasGold
                  ? 'bg-[#C5A46D]/20 border-[#C5A46D] text-[#E9D7B0]'
                  : 'bg-[#101010] border-white/10 text-stone-400 hover:text-white'
              }`}
            >
              Need Gold from LUCKY
            </button>
          </div>

          {hasGold && (
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
              <div>
                <label htmlFor="chk-weight" className="block text-[11px] uppercase tracking-wider text-stone-300 mb-1.5">
                  Approx Weight (g)
                </label>
                <input
                  id="chk-weight"
                  type="text"
                  inputMode="decimal"
                  placeholder="e.g. 30"
                  {...register('weight')}
                  className="w-full bg-[#101010] border border-white/10 focus:border-[#C5A46D] rounded-xl px-3.5 py-2.5 text-sm text-[#F8F5EF] focus:outline-none min-h-[44px]"
                />
              </div>
              <div>
                <label htmlFor="chk-purity" className="block text-[11px] uppercase tracking-wider text-stone-300 mb-1.5">
                  Purity
                </label>
                <select
                  id="chk-purity"
                  {...register('purity')}
                  className="w-full bg-[#101010] border border-white/10 focus:border-[#C5A46D] rounded-xl px-3.5 py-2.5 text-sm text-[#F8F5EF] focus:outline-none min-h-[44px]"
                >
                  {GOLD_PURITY_OPTIONS.map((opt) => (
                    <option key={opt.value} value={opt.value}>
                      {opt.label}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label htmlFor="chk-form" className="block text-[11px] uppercase tracking-wider text-stone-300 mb-1.5">
                  Gold Form
                </label>
                <select
                  id="chk-form"
                  {...register('form')}
                  className="w-full bg-[#101010] border border-white/10 focus:border-[#C5A46D] rounded-xl px-3.5 py-2.5 text-sm text-[#F8F5EF] focus:outline-none min-h-[44px]"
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
        </div>

        {/* Customer Contact */}
        <div className="space-y-4 pt-6 border-t border-white/10">
          <h2 className="font-serif text-xl font-bold text-[#F8F5EF]">
            2. Contact &amp; Consultation Details
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="chk-name" className="block text-[11px] uppercase tracking-wider text-stone-300 mb-1.5">
                Full Name *
              </label>
              <input
                id="chk-name"
                type="text"
                placeholder="Your Name"
                {...register('name')}
                aria-invalid={!!errors.name}
                className="w-full bg-[#101010] border border-white/10 focus:border-[#C5A46D] rounded-xl px-3.5 py-2.5 text-sm text-[#F8F5EF] focus:outline-none min-h-[44px]"
              />
              {errors.name && (
                <p className="text-xs text-rose-400 mt-1">{errors.name.message}</p>
              )}
            </div>

            <div>
              <label htmlFor="chk-phone" className="block text-[11px] uppercase tracking-wider text-stone-300 mb-1.5">
                Phone / WhatsApp Number *
              </label>
              <input
                id="chk-phone"
                type="tel"
                placeholder="e.g. +91 91826 05657"
                {...register('phone')}
                aria-invalid={!!errors.phone}
                className="w-full bg-[#101010] border border-white/10 focus:border-[#C5A46D] rounded-xl px-3.5 py-2.5 text-sm text-[#F8F5EF] focus:outline-none min-h-[44px]"
              />
              {errors.phone && (
                <p className="text-xs text-rose-400 mt-1">{errors.phone.message}</p>
              )}
            </div>

            <div>
              <label htmlFor="chk-pref" className="block text-[11px] uppercase tracking-wider text-stone-300 mb-1.5">
                Preferred Contact
              </label>
              <select
                id="chk-pref"
                {...register('preferredContact')}
                className="w-full bg-[#101010] border border-white/10 focus:border-[#C5A46D] rounded-xl px-3.5 py-2.5 text-sm text-[#F8F5EF] focus:outline-none min-h-[44px]"
              >
                <option value="WhatsApp">WhatsApp</option>
                <option value="Phone Call">Phone Call</option>
                <option value="Either">Either</option>
              </select>
            </div>

            <div>
              <label htmlFor="chk-date" className="block text-[11px] uppercase tracking-wider text-stone-300 mb-1.5">
                Preferred Workshop Visit Date
              </label>
              <input
                id="chk-date"
                type="date"
                {...register('consultationDate')}
                className="w-full bg-[#101010] border border-white/10 focus:border-[#C5A46D] rounded-xl px-3.5 py-2.5 text-sm text-[#F8F5EF] focus:outline-none min-h-[44px]"
              />
            </div>
          </div>

          {/* Reference Image Input */}
          <div>
            <span className="block text-[11px] uppercase tracking-wider text-stone-300 mb-1.5">
              Reference Image (Optional)
            </span>
            {!referencePreviewUrl ? (
              <label className="flex items-center gap-3 p-3 rounded-xl border border-dashed border-white/15 hover:border-[#C5A46D]/60 bg-[#101010] cursor-pointer text-xs text-stone-300">
                <Upload className="w-4 h-4 text-[#C5A46D] shrink-0" />
                <span>Attach a design photo (remember to send it inside WhatsApp as well)</span>
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleReferenceUpload}
                  className="sr-only"
                />
              </label>
            ) : (
              <div className="p-2.5 rounded-xl bg-[#101010] border border-[#C5A46D]/30 flex items-center gap-3">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={referencePreviewUrl}
                  alt="Reference upload preview"
                  className="w-12 h-12 rounded-lg object-cover shrink-0"
                />
                <span className="text-xs text-[#E9D7B0] truncate flex-1">{referenceFileName}</span>
                <button
                  type="button"
                  onClick={() => {
                    setReferenceFileName('');
                    setReferencePreviewUrl('');
                  }}
                  className="p-1.5 text-stone-400 hover:text-rose-400"
                  aria-label="Remove reference photo"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            )}
          </div>

          <div>
            <label htmlFor="chk-notes" className="block text-[11px] uppercase tracking-wider text-stone-300 mb-1.5">
              Additional Instructions
            </label>
            <textarea
              id="chk-notes"
              rows={3}
              placeholder="Ring size, bangle diameter, chain length, stone choice, etc."
              {...register('notes')}
              className="w-full bg-[#101010] border border-white/10 focus:border-[#C5A46D] rounded-xl p-3 text-xs sm:text-sm text-[#F8F5EF] focus:outline-none resize-none"
            />
          </div>
        </div>

        <div className="p-3.5 rounded-xl bg-[#101010] border border-[#C5A46D]/20 text-xs text-stone-400 flex items-start gap-2.5">
          <ShieldCheck className="w-4 h-4 text-[#C5A46D] shrink-0 mt-0.5" />
          <span>
            Final pricing, making charges, and payment instructions will be confirmed directly by the LUCKY business owner after gold inspection.
          </span>
        </div>

        <button
          type="submit"
          className="w-full py-4 min-h-[48px] bg-[#25D366] hover:bg-[#20bd5a] text-white font-bold text-xs sm:text-sm tracking-wider uppercase rounded-xl flex items-center justify-center gap-2 shadow-xl transition-all active:scale-[0.99]"
        >
          <WhatsAppIcon className="w-5 h-5 shrink-0" />
          <span>Proceed to Payment via WhatsApp</span>
        </button>

        {waOpened && (
          <div className="p-3.5 bg-emerald-950/60 border border-emerald-500/40 text-emerald-300 text-xs rounded-xl flex items-start gap-2">
            <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" />
            <span>
              WhatsApp opened with your enquiry details. Please send the message in WhatsApp (and attach any reference photo) — LUCKY will reply with quotation and payment instructions.
            </span>
          </div>
        )}
      </form>

      {/* Right: Order Summary */}
      <aside className="lg:col-span-5 rounded-2xl sm:rounded-3xl bg-[#161412] border border-[#C5A46D]/25 p-5 sm:p-6 space-y-4">
        <div className="flex items-center justify-between gap-2 pb-3 border-b border-white/10">
          <h2 className="font-serif text-xl font-bold text-[#F8F5EF]">
            Selected Designs ({items.length})
          </h2>
          <Link
            href="/cart"
            className="text-xs text-[#C5A46D] hover:underline inline-flex items-center gap-1"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Edit Cart</span>
          </Link>
        </div>

        <div className="space-y-3 max-h-[420px] overflow-y-auto pr-1">
          {items.map((item) => (
            <div
              key={item.design.id}
              className="flex gap-3 p-3 rounded-xl bg-[#101010] border border-white/5"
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
              <div className="min-w-0 flex-1">
                <h3 className="font-serif text-sm font-semibold text-[#F8F5EF] truncate">
                  {item.design.name}
                </h3>
                <p className="text-[11px] font-mono text-[#C5A46D]">{item.design.refId}</p>
                <p className="text-xs text-stone-400 mt-1">Qty: {item.quantity}</p>
                {item.customization && (
                  <p className="text-[11px] text-[#E9D7B0] mt-1 break-words">
                    Note: {item.customization}
                  </p>
                )}
              </div>
            </div>
          ))}
        </div>
      </aside>
    </div>
  );
}
export default CheckoutForm;
