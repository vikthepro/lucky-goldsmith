// ============================================================
// LUCKY — Central Configuration
// All verified business-configurable values live here.
// ============================================================

export const SITE_CONFIG = {
  name: 'LUCKY',
  tagline: 'Your Gold. Your Story. Our Craft.',
  supportingHeadline: 'Turn the Gold You Own Into the Jewellery You Love.',
  description:
    'LUCKY is a custom goldsmith workshop in Kalasiguda, Secunderabad. Bring your existing gold, choose or customize a design, and our craftsmen manufacture the jewellery you love.',
  url: 'https://lucky-jewellery.com',

  // Official WhatsApp & Phone (verified by owner)
  WHATSAPP_NUMBER: '919182605657',
  whatsappDisplay: '+91 91826 05657',
  whatsappDefaultMessage:
    'Hello LUCKY, I would like to enquire about custom gold jewellery making. Please share more details.',

  phone: '+91 91826 05657',
  telHref: 'tel:+919182605657',
  email: '',
  address: 'H. No. 1-5-1, Kalasiguda, Secunderabad, Telangana, India.',
  mapsUrl: 'https://maps.app.goo.gl/s48tZ4VZNQWVn1qv8',
  mapsEmbedUrl:
    'https://maps.google.com/maps?q=H.%20No.%201-5-1%2C%20Kalasiguda%2C%20Secunderabad%2C%20Telangana%2C%20India&t=&z=16&ie=UTF8&iwloc=&output=embed',
  businessHours: '',

  social: {
    instagram: '',
    facebook: '',
    youtube: '',
    pinterest: '',
  },
} as const;

// Brand color tokens
export const BRAND = {
  obsidian: '#101010',
  antiqueGold: '#C5A46D',
  champagneGold: '#E9D7B0',
  warmIvory: '#F8F5EF',
  richEspresso: '#28221D',
  softTaupe: '#A69A8B',
  white: '#FFFFFF',
} as const;

// Jewellery categories
export const CATEGORIES = [
  { id: 'necklaces', name: 'Necklaces', icon: '✦', enabled: true },
  { id: 'rings', name: 'Rings', icon: '◇', enabled: true },
  { id: 'bangles', name: 'Bangles', icon: '○', enabled: true },
  { id: 'earrings', name: 'Earrings', icon: '◈', enabled: true },
  { id: 'chains', name: 'Chains', icon: '⟡', enabled: true },
  { id: 'pendants', name: 'Pendants', icon: '◆', enabled: true },
  { id: 'bracelets', name: 'Bracelets', icon: '⊛', enabled: true },
  { id: 'mangalsutras', name: 'Mangalsutras', icon: '❖', enabled: true },
  { id: 'bridal', name: 'Bridal Jewellery', icon: '♛', enabled: true },
  { id: 'temple', name: 'Temple Jewellery', icon: '☸', enabled: true },
  { id: 'daily-wear', name: 'Daily Wear', icon: '✧', enabled: true },
  { id: 'custom', name: 'Custom Designs', icon: '✎', enabled: true },
] as const;

export type CategoryId = (typeof CATEGORIES)[number]['id'];

// Gold purity options
export const GOLD_PURITY_OPTIONS = [
  { value: '24k', label: '24K (99.9% Pure)' },
  { value: '22k', label: '22K (91.6% Pure)' },
  { value: '18k', label: '18K (75% Pure)' },
  { value: 'other', label: 'Other' },
  { value: 'not-sure', label: 'Not Sure' },
] as const;

// Gold form options
export const GOLD_FORM_OPTIONS = [
  { value: 'old-ornament', label: 'Old Ornament' },
  { value: 'coin', label: 'Gold Coin' },
  { value: 'bar', label: 'Gold Bar' },
  { value: 'other', label: 'Other' },
] as const;

// WhatsApp utility
export function getWhatsAppUrl(
  message: string = SITE_CONFIG.whatsappDefaultMessage
): string {
  const number = SITE_CONFIG.WHATSAPP_NUMBER;
  if (!number) return '';
  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
}

export function isWhatsAppConfigured(): boolean {
  return SITE_CONFIG.WHATSAPP_NUMBER.length > 0;
}
