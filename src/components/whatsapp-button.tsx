'use client';

import React from 'react';
import { SITE_CONFIG, getWhatsAppUrl } from '@/lib/config';

/** Official recognizable WhatsApp glyph rendered in crisp white. */
export function WhatsAppIcon({ className = 'w-7 h-7' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M16.004 2.667C8.64 2.667 2.67 8.637 2.67 16.001c0 2.352.615 4.648 1.783 6.672L2.667 29.333l6.824-1.756a13.28 13.28 0 0 0 6.513 1.693h.005c7.362 0 13.332-5.971 13.332-13.335 0-3.562-1.387-6.91-3.904-9.429a13.245 13.245 0 0 0-9.433-3.839Zm7.78 18.894c-.329.927-1.919 1.773-2.648 1.883-.675.102-1.529.145-2.467-.154-.568-.181-1.298-.423-2.231-.827-3.927-1.695-6.492-5.649-6.688-5.91-.195-.261-1.595-2.121-1.595-4.047 0-1.926 1.008-2.874 1.367-3.266.359-.392.783-.49 1.044-.49.261 0 .522.003.751.014.241.012.564-.092.882.673.329.789 1.116 2.725 1.214 2.921.098.196.163.425.033.686-.131.261-.196.425-.391.653-.196.229-.411.51-.587.686-.195.195-.399.407-.171.799.228.392 1.014 1.673 2.177 2.711 1.496 1.334 2.757 1.747 3.149 1.943.392.196.621.163.849-.098.229-.261.979-1.142 1.24-1.533.261-.392.522-.326.881-.196.359.131 2.283 1.077 2.675 1.273.392.196.653.294.751.457.098.163.098.947-.231 1.874Z" />
    </svg>
  );
}

export function WhatsAppButton() {
  const whatsappHref = getWhatsAppUrl(SITE_CONFIG.whatsappDefaultMessage);

  return (
    <a
      href={whatsappHref}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with LUCKY on WhatsApp (+91 91826 05657)"
      title="Chat with LUCKY on WhatsApp"
      className="fixed z-[35] right-4 bottom-[calc(20px+env(safe-area-inset-bottom))] [@media(max-height:480px)]:bottom-3 md:right-6 md:bottom-6 w-[54px] h-[54px] md:w-[58px] md:h-[58px] rounded-full bg-[#25D366] hover:bg-[#20bd5a] text-white flex items-center justify-center shadow-[0_8px_28px_rgba(37,211,102,0.42)] hover:shadow-[0_12px_34px_rgba(37,211,102,0.55)] transition-transform duration-200 hover:scale-105 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#101010]"
    >
      <WhatsAppIcon className="w-7 h-7 md:w-8 md:h-8 text-white" />
    </a>
  );
}
export default WhatsAppButton;
