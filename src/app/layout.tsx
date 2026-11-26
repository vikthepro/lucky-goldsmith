import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Manrope } from "next/font/google";
import { WhatsAppButton } from "@/components/whatsapp-button";
import { SITE_CONFIG } from "@/lib/config";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "LUCKY — Goldsmith & Custom Gold Jewellery Workshop | Secunderabad",
  description:
    "Your Gold. Your Story. Our Craft. Custom gold jewellery manufacturing at H. No. 1-5-1, Kalasiguda, Secunderabad, Telangana. Bring your own gold and pay only transparent making charges. Call +91 91826 05657.",
  keywords: [
    "LUCKY Goldsmith",
    "Custom Jewellery Secunderabad",
    "Goldsmith Kalasiguda Secunderabad",
    "Old Gold Remake Telangana",
    "Custom Gold Ornament Manufacturing",
    "Handmade Gold Jewellery",
  ],
  authors: [{ name: SITE_CONFIG.name }],
  openGraph: {
    title: "LUCKY — Goldsmith & Custom Gold Jewellery Workshop",
    description:
      "Turn the gold you own into the jewellery you love. Visit LUCKY at Kalasiguda, Secunderabad or WhatsApp +91 91826 05657.",
    type: "website",
    locale: "en_IN",
  },
};

export const viewport: Viewport = {
  themeColor: "#101010",
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  viewportFit: "cover",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${manrope.variable} antialiased selection:bg-[#C5A46D] selection:text-black`}
    >
      <body className="min-h-dvh flex flex-col bg-[#101010] text-[#F8F5EF] font-sans antialiased">
        {children}
        <WhatsAppButton />
      </body>
    </html>
  );
}
