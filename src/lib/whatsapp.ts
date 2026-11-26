// ============================================================
// LUCKY — WhatsApp Message Builder
// ============================================================
import { getWhatsAppUrl, isWhatsAppConfigured } from './config';
import type { CartItem } from './cart-store';

export interface CustomerDetails {
  name: string;
  phone: string;
  preferredContact: string;
  consultationDate?: string;
  notes?: string;
  referenceImageName?: string;
}

export interface GoldDetails {
  hasGold: boolean;
  weight?: string;
  purity?: string;
  form?: string;
  desiredWeight?: string;
}

export function buildEnquiryMessage(
  items: CartItem[],
  customer: CustomerDetails,
  gold: GoldDetails
): string {
  const lines: string[] = [];

  lines.push('*LUCKY — NEW CUSTOM JEWELLERY ENQUIRY*');
  lines.push('');
  lines.push(`Customer Name: ${customer.name}`);
  lines.push(`Phone: ${customer.phone}`);
  lines.push(`Preferred Contact: ${customer.preferredContact}`);
  if (customer.consultationDate) {
    lines.push(`Preferred Visit Date: ${customer.consultationDate}`);
  }
  lines.push(`Enquiry ID: ${generateRequestId()}`);
  lines.push('');
  lines.push('*Selected Designs*');
  lines.push('');

  items.forEach((item, index) => {
    lines.push(`${index + 1}. Ornament: ${item.design.name}`);
    lines.push(`   Reference ID: ${item.design.refId}`);
    lines.push(`   Quantity: ${item.quantity}`);
    if (item.customization) {
      lines.push(`   Customization: ${item.customization}`);
    }
    lines.push('');
  });

  lines.push('*Customer Gold Details*');
  lines.push('');
  lines.push(`Customer Gold Available: ${gold.hasGold ? 'Yes' : 'No (Gold from LUCKY)'}`);
  if (gold.weight) lines.push(`Declared Gold Weight: ${gold.weight} grams`);
  if (gold.purity) lines.push(`Declared Gold Purity: ${gold.purity.toUpperCase()}`);
  if (gold.form) lines.push(`Current Gold Form: ${gold.form}`);
  if (gold.desiredWeight)
    lines.push(`Desired Ornament Weight: ${gold.desiredWeight} grams`);
  lines.push('');

  if (customer.referenceImageName) {
    lines.push('*Reference Image*');
    lines.push(
      `Selected file: ${customer.referenceImageName} (I will attach this photo directly in WhatsApp).`
    );
    lines.push('');
  }

  if (customer.notes) {
    lines.push('*Customer Notes*');
    lines.push(customer.notes);
    lines.push('');
  }

  lines.push('*Quotation / Payment Enquiry*');
  lines.push(
    'Please confirm design feasibility, physical gold inspection, making charges, completion timeline, and payment instructions.'
  );

  return lines.join('\n');
}

export function buildSingleDesignMessage(
  designName: string,
  refId: string
): string {
  return `Hello LUCKY! I am interested in the *${designName}* (Ref: ${refId}). I would like to discuss making this design with my gold. Please share more details.`;
}

export function buildCustomOrderMessage(orderSummary: string): string {
  return `*LUCKY — CUSTOM ORNAMENT ENQUIRY*\n\n${orderSummary}\n\nPlease confirm design feasibility, physical gold inspection requirements, making charges, and payment instructions.`;
}

export function openWhatsApp(message: string): boolean {
  if (!isWhatsAppConfigured()) return false;
  const url = getWhatsAppUrl(message);
  if (url) {
    window.open(url, '_blank', 'noopener,noreferrer');
    return true;
  }
  return false;
}

/** Opens the official LUCKY WhatsApp enquiry chat with encoded message. */
export function launchWhatsAppEnquiry(message: string): void {
  const url = getWhatsAppUrl(message);
  if (url) {
    window.open(url, '_blank', 'noopener,noreferrer');
  }
}

function generateRequestId(): string {
  const date = new Date();
  const dateStr = `${date.getFullYear()}${String(date.getMonth() + 1).padStart(2, '0')}${String(date.getDate()).padStart(2, '0')}`;
  const rand = Math.random().toString(36).substring(2, 6).toUpperCase();
  return `LK-${dateStr}-${rand}`;
}
