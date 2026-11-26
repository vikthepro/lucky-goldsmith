'use client';

import React, { useState } from 'react';
import {
  ShieldCheck,
  CheckCircle2,
  Upload,
  X,
  ArrowRight,
  ArrowLeft,
} from 'lucide-react';
import { GOLD_PURITY_OPTIONS, GOLD_FORM_OPTIONS } from '@/lib/config';
import { buildCustomOrderMessage, launchWhatsAppEnquiry } from '@/lib/whatsapp';
import { WhatsAppIcon } from '@/components/whatsapp-button';

const ORNAMENT_TYPES = [
  'Necklace',
  'Ring',
  'Bangles',
  'Earrings',
  'Chain',
  'Pendant',
  'Mangalsutra',
  'Bridal Set',
] as const;

const FINISH_TYPES = [
  'High Polish',
  'Antique Heritage',
  'Matte Satin',
  'Temple Nakshi',
] as const;

const STEPS = [
  { num: 1, title: 'Ornament' },
  { num: 2, title: 'Design' },
  { num: 3, title: 'Your Gold' },
  { num: 4, title: 'Review' },
] as const;

interface CustomOrderWizardProps {
  initialOrnamentType?: string;
  initialNotes?: string;
}

export function CustomOrderWizard({
  initialOrnamentType = 'Necklace',
  initialNotes = '',
}: CustomOrderWizardProps) {
  const [step, setStep] = useState(1);

  // Persistent state across all steps
  const [ornamentType, setOrnamentType] = useState(initialOrnamentType);
  const [finishType, setFinishType] = useState('High Polish');
  const [referenceFileName, setReferenceFileName] = useState('');
  const [referencePreviewUrl, setReferencePreviewUrl] = useState('');
  const [hasGold, setHasGold] = useState(true);
  const [goldWeight, setGoldWeight] = useState('25');
  const [goldPurity, setGoldPurity] = useState('22k');
  const [goldForm, setGoldForm] = useState('old-ornament');
  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [customNotes, setCustomNotes] = useState(initialNotes);

  const [stepError, setStepError] = useState('');
  const [waOpened, setWaOpened] = useState(false);

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      setStepError('Please select a valid image file (JPG, PNG, or WebP).');
      return;
    }
    setStepError('');
    setReferenceFileName(file.name);
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setReferencePreviewUrl(reader.result);
      }
    };
    reader.readAsDataURL(file);
  };

  const clearReferenceImage = () => {
    setReferenceFileName('');
    setReferencePreviewUrl('');
  };

  const handleNext = () => {
    setStepError('');
    if (step === 3 && hasGold) {
      const weightNum = Number(goldWeight);
      if (!goldWeight.trim() || Number.isNaN(weightNum) || weightNum <= 0) {
        setStepError('Please enter a valid gold weight in grams.');
        return;
      }
    }
    setStep((s) => Math.min(4, s + 1));
  };

  const handleBack = () => {
    setStepError('');
    setStep((s) => Math.max(1, s - 1));
  };

  const handleCustomOrderSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customerName.trim() || customerPhone.trim().length < 8) {
      setStepError('Please enter your full name and valid phone / WhatsApp number.');
      return;
    }
    setStepError('');

    const formLabel =
      GOLD_FORM_OPTIONS.find((opt) => opt.value === goldForm)?.label || goldForm;

    const summary = [
      `*Customer Name:* ${customerName.trim()}`,
      `*Phone:* ${customerPhone.trim()}`,
      `*Ornament Category:* ${ornamentType}`,
      `*Finishing Preference:* ${finishType}`,
      `*Customer Has Gold:* ${hasGold ? 'Yes' : 'No (Gold from LUCKY)'}`,
      hasGold ? `*Declared Gold Weight:* ${goldWeight.trim()} grams` : '',
      hasGold ? `*Declared Gold Purity:* ${goldPurity.toUpperCase()}` : '',
      hasGold ? `*Gold Form:* ${formLabel}` : '',
      referenceFileName
        ? `*Reference Image:* ${referenceFileName} (Please attach this image directly in WhatsApp)`
        : '',
      customNotes.trim() ? `*Customer Notes:* ${customNotes.trim()}` : '',
    ]
      .filter(Boolean)
      .join('\n');

    const msg = buildCustomOrderMessage(summary);
    launchWhatsAppEnquiry(msg);
    setWaOpened(true);
  };

  return (
    <div className="rounded-2xl sm:rounded-3xl bg-[#181512] border border-[#C5A46D]/30 p-4 sm:p-8 lg:p-10 shadow-2xl relative w-full">
      {/* Compact Step Progress Header */}
      <div className="mb-6 sm:mb-8 pb-5 border-b border-white/10">
        <div className="grid grid-cols-4 gap-1.5 sm:gap-3">
          {STEPS.map((item) => {
            const active = step === item.num;
            const completed = step > item.num;
            return (
              <button
                key={item.num}
                type="button"
                onClick={() => {
                  setStepError('');
                  setStep(item.num);
                }}
                className={`flex flex-col items-center p-2 rounded-xl border transition-all text-center min-h-[48px] ${
                  active
                    ? 'bg-[#C5A46D]/15 border-[#C5A46D] text-[#E9D7B0]'
                    : completed
                      ? 'bg-[#101010] border-[#C5A46D]/40 text-[#C5A46D]'
                      : 'bg-[#101010] border-white/10 text-stone-400'
                }`}
              >
                <span className="text-[10px] font-mono font-bold">
                  0{item.num}
                </span>
                <span className="text-[10px] sm:text-xs font-medium leading-tight mt-0.5 truncate max-w-full">
                  {item.title}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      <form onSubmit={handleCustomOrderSubmit} className="space-y-6" noValidate>
        {/* STEP 1: Select Ornament Category */}
        {step === 1 && (
          <div className="space-y-4">
            <label className="block text-xs uppercase tracking-wider text-[#C5A46D] font-bold">
              Step 1: Choose Ornament Category
            </label>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 sm:gap-3">
              {ORNAMENT_TYPES.map((type) => (
                <button
                  key={type}
                  type="button"
                  onClick={() => setOrnamentType(type)}
                  aria-pressed={ornamentType === type}
                  className={`py-3 px-2.5 sm:px-4 min-h-[48px] rounded-xl text-xs font-semibold border transition-all text-center ${
                    ornamentType === type
                      ? 'bg-[#C5A46D] text-black border-[#C5A46D] shadow-md font-bold'
                      : 'bg-[#101010] border-white/10 text-stone-300 hover:border-[#C5A46D]/50'
                  }`}
                >
                  {type}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* STEP 2: Design Reference Upload & Finishing */}
        {step === 2 && (
          <div className="space-y-6">
            <div>
              <label className="block text-xs uppercase tracking-wider text-[#C5A46D] font-bold mb-3">
                Step 2: Finishing Preference
              </label>
              <div className="grid grid-cols-1 min-[360px]:grid-cols-2 sm:grid-cols-4 gap-2.5">
                {FINISH_TYPES.map((f) => (
                  <button
                    key={f}
                    type="button"
                    onClick={() => setFinishType(f)}
                    aria-pressed={finishType === f}
                    className={`py-3 px-3 min-h-[44px] text-xs rounded-xl border transition-all text-center ${
                      finishType === f
                        ? 'bg-[#C5A46D]/20 border-[#C5A46D] text-[#E9D7B0] font-semibold'
                        : 'bg-[#101010] border-white/10 text-stone-400 hover:border-white/30'
                    }`}
                  >
                    {f}
                  </button>
                ))}
              </div>
            </div>

            <div className="pt-4 border-t border-white/10 grid grid-cols-1 md:grid-cols-2 gap-5">
              <div>
                <span className="block text-xs uppercase tracking-wider text-stone-300 font-semibold mb-2">
                  Upload Reference Photo (Optional)
                </span>
                {!referencePreviewUrl ? (
                  <label
                    htmlFor="wizard-ref-upload"
                    className="flex flex-col items-center justify-center p-5 rounded-xl border border-dashed border-[#C5A46D]/40 bg-[#101010] hover:border-[#C5A46D] cursor-pointer text-center min-h-[120px] transition-colors"
                  >
                    <Upload className="w-6 h-6 text-[#C5A46D] mb-2" />
                    <span className="text-xs text-[#E9D7B0] font-medium">
                      Tap to upload a design image
                    </span>
                    <span className="text-[11px] text-stone-500 mt-1">
                      JPG, PNG or WebP (attach manually in WhatsApp too)
                    </span>
                    <input
                      id="wizard-ref-upload"
                      type="file"
                      accept="image/*"
                      onChange={handleImageChange}
                      className="sr-only"
                    />
                  </label>
                ) : (
                  <div className="p-3 rounded-xl bg-[#101010] border border-[#C5A46D]/30 flex items-center gap-3">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={referencePreviewUrl}
                      alt="Uploaded design reference preview"
                      className="w-20 h-20 object-cover rounded-lg border border-white/10 shrink-0"
                    />
                    <div className="min-w-0 flex-1">
                      <p className="text-xs text-[#F8F5EF] font-medium truncate">
                        {referenceFileName}
                      </p>
                      <p className="text-[11px] text-[#C5A46D] mt-1">
                        Preview ready — remember to attach this photo in WhatsApp.
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={clearReferenceImage}
                      className="p-2 min-w-[36px] min-h-[36px] text-stone-400 hover:text-rose-400"
                      aria-label="Remove uploaded reference image"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                )}
              </div>

              <div>
                <label
                  htmlFor="wizard-custom-notes"
                  className="block text-xs uppercase tracking-wider text-stone-300 font-semibold mb-2"
                >
                  Design Notes or Size Preferences
                </label>
                <textarea
                  id="wizard-custom-notes"
                  rows={4}
                  placeholder="Describe bangle diameter, ring size, necklace length, stone colors, or paste a reference link..."
                  value={customNotes}
                  onChange={(e) => setCustomNotes(e.target.value)}
                  className="w-full bg-[#101010] border border-white/10 focus:border-[#C5A46D] rounded-xl p-3 text-xs sm:text-sm text-[#F8F5EF] focus:outline-none resize-none"
                />
              </div>
            </div>
          </div>
        )}

        {/* STEP 3: Gold Details */}
        {step === 3 && (
          <div className="space-y-5">
            <label className="block text-xs uppercase tracking-wider text-[#C5A46D] font-bold">
              Step 3: Your Gold Details
            </label>

            <div className="grid grid-cols-1 min-[360px]:grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => setHasGold(true)}
                className={`py-3 px-4 min-h-[44px] rounded-xl text-xs font-semibold border transition-all ${
                  hasGold
                    ? 'bg-[#C5A46D]/20 border-[#C5A46D] text-[#E9D7B0]'
                    : 'bg-[#101010] border-white/10 text-stone-400 hover:text-white'
                }`}
              >
                I will bring my own Gold
              </button>
              <button
                type="button"
                onClick={() => setHasGold(false)}
                className={`py-3 px-4 min-h-[44px] rounded-xl text-xs font-semibold border transition-all ${
                  !hasGold
                    ? 'bg-[#C5A46D]/20 border-[#C5A46D] text-[#E9D7B0]'
                    : 'bg-[#101010] border-white/10 text-stone-400 hover:text-white'
                }`}
              >
                Need Gold from LUCKY
              </button>
            </div>

            {hasGold && (
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-5 pt-2">
                <div>
                  <label
                    htmlFor="wizard-gold-weight"
                    className="block text-xs uppercase tracking-wider text-stone-300 font-semibold mb-2"
                  >
                    Approximate Weight (grams) *
                  </label>
                  <input
                    id="wizard-gold-weight"
                    type="number"
                    inputMode="decimal"
                    min="1"
                    max="1000"
                    step="0.1"
                    value={goldWeight}
                    onChange={(e) => setGoldWeight(e.target.value)}
                    required
                    className="w-full bg-[#101010] border border-white/10 focus:border-[#C5A46D] rounded-xl px-4 py-3 text-sm text-[#F8F5EF] focus:outline-none min-h-[44px]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="wizard-gold-purity"
                    className="block text-xs uppercase tracking-wider text-stone-300 font-semibold mb-2"
                  >
                    Expected Gold Purity
                  </label>
                  <select
                    id="wizard-gold-purity"
                    value={goldPurity}
                    onChange={(e) => setGoldPurity(e.target.value)}
                    className="w-full bg-[#101010] border border-white/10 focus:border-[#C5A46D] rounded-xl px-4 py-3 text-sm text-[#F8F5EF] focus:outline-none min-h-[44px]"
                  >
                    {GOLD_PURITY_OPTIONS.map((opt) => (
                      <option key={opt.value} value={opt.value}>
                        {opt.label}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="wizard-gold-form"
                    className="block text-xs uppercase tracking-wider text-stone-300 font-semibold mb-2"
                  >
                    Source of Gold
                  </label>
                  <select
                    id="wizard-gold-form"
                    value={goldForm}
                    onChange={(e) => setGoldForm(e.target.value)}
                    className="w-full bg-[#101010] border border-white/10 focus:border-[#C5A46D] rounded-xl px-4 py-3 text-sm text-[#F8F5EF] focus:outline-none min-h-[44px]"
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
        )}

        {/* STEP 4: Contact & Review */}
        {step === 4 && (
          <div className="space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="wizard-customer-name"
                  className="block text-xs uppercase tracking-wider text-stone-300 font-semibold mb-2"
                >
                  Your Full Name *
                </label>
                <input
                  id="wizard-customer-name"
                  type="text"
                  placeholder="Enter your full name"
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  required
                  className="w-full bg-[#101010] border border-white/10 focus:border-[#C5A46D] rounded-xl px-4 py-3 text-sm text-[#F8F5EF] focus:outline-none min-h-[44px]"
                />
              </div>

              <div>
                <label
                  htmlFor="wizard-customer-phone"
                  className="block text-xs uppercase tracking-wider text-stone-300 font-semibold mb-2"
                >
                  Phone / WhatsApp Number *
                </label>
                <input
                  id="wizard-customer-phone"
                  type="tel"
                  placeholder="e.g. +91 91826 05657"
                  value={customerPhone}
                  onChange={(e) => setCustomerPhone(e.target.value)}
                  required
                  className="w-full bg-[#101010] border border-white/10 focus:border-[#C5A46D] rounded-xl px-4 py-3 text-sm text-[#F8F5EF] focus:outline-none min-h-[44px]"
                />
              </div>
            </div>

            {/* Summary Review Box */}
            <div className="p-4 rounded-xl bg-[#101010] border border-[#C5A46D]/25 text-xs space-y-2">
              <p className="text-[#C5A46D] font-bold uppercase tracking-wider">
                Custom Enquiry Summary
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-stone-300">
                <div>
                  Ornament: <strong className="text-[#F8F5EF]">{ornamentType}</strong>
                </div>
                <div>
                  Finishing: <strong className="text-[#F8F5EF]">{finishType}</strong>
                </div>
                <div>
                  Gold Available:{' '}
                  <strong className="text-[#F8F5EF]">
                    {hasGold ? `Yes (${goldWeight}g, ${goldPurity.toUpperCase()})` : 'Need gold from LUCKY'}
                  </strong>
                </div>
                {referenceFileName && (
                  <div className="truncate">
                    Reference Photo: <strong className="text-[#E9D7B0]">{referenceFileName}</strong>
                  </div>
                )}
              </div>
              {customNotes.trim() && (
                <p className="text-stone-400 pt-1 border-t border-white/5">
                  Notes: {customNotes}
                </p>
              )}
            </div>
          </div>
        )}

        {stepError && (
          <div className="p-3 rounded-xl bg-rose-950/60 border border-rose-500/40 text-rose-300 text-xs">
            {stepError}
          </div>
        )}

        {/* Navigation & Submit Footer */}
        <div className="pt-4 border-t border-white/10 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
          <div className="text-xs text-stone-400 flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-[#C5A46D] shrink-0" />
            <span>
              Final pricing &amp; payment instructions confirmed by LUCKY owner after physical gold assessment.
            </span>
          </div>

          <div className="flex items-center gap-2.5 shrink-0">
            {step > 1 && (
              <button
                type="button"
                onClick={handleBack}
                className="px-4 py-3 min-h-[44px] rounded-full border border-white/15 hover:border-[#C5A46D] text-xs font-semibold uppercase tracking-wider text-stone-200 inline-flex items-center justify-center gap-1.5"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>Back</span>
              </button>
            )}

            {step < 4 ? (
              <button
                type="button"
                onClick={handleNext}
                className="flex-1 sm:flex-none px-7 py-3 min-h-[44px] rounded-full bg-[#C5A46D] hover:bg-[#d8b880] text-black font-bold text-xs uppercase tracking-wider inline-flex items-center justify-center gap-1.5 shadow-lg"
              >
                <span>Next Step</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            ) : (
              <button
                type="submit"
                className="flex-1 sm:flex-none px-6 sm:px-7 py-3.5 min-h-[44px] bg-[#25D366] hover:bg-[#20bd5a] text-white font-bold text-xs tracking-wider uppercase rounded-full flex items-center justify-center gap-2 shadow-xl transition-transform active:scale-95"
              >
                <WhatsAppIcon className="w-4 h-4 shrink-0" />
                <span>Proceed to Payment via WhatsApp</span>
              </button>
            )}
          </div>
        </div>

        {waOpened && (
          <div className="p-3 bg-emerald-950/60 border border-emerald-500/40 text-emerald-300 text-xs rounded-xl flex items-start gap-2">
            <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" />
            <span>
              WhatsApp opened with your custom enquiry details. Please send the message in WhatsApp (and attach your reference photo if selected) — LUCKY will confirm making charges and payment instructions.
            </span>
          </div>
        )}
      </form>
    </div>
  );
}
export default CustomOrderWizard;
