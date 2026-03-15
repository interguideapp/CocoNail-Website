import type { Metadata } from "next";
import { Cormorant_Garamond, Inter, Playfair_Display } from "next/font/google";
import "./globals.css";
import { I18nProvider } from "@/lib/i18n";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-cormorant",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-playfair",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://coconails.com"),
  title: "Coco Lash & Nail Beauty Club | Chiang Mai",
  description:
    "Premium nail, lash and beauty services in Chiang Mai, Thailand. 3 convenient locations in Astra Condo, Astra Sky River, and Meta Mall. Book your appointment today.",
  keywords:
    "nail salon chiang mai, eyelash extension chiang mai, manicure pedicure chiang mai, coco nails, coconails thailand",
  openGraph: {
    title: "Coco Lash & Nail Beauty Club | Chiang Mai",
    description:
      "Premium nail, lash and beauty services in Chiang Mai, Thailand. 3 convenient locations.",
    type: "website",
    images: ["/images/hero-banner.jpg"],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${cormorant.variable} ${inter.variable} ${playfair.variable}`}>
      <body>
        <I18nProvider>{children}</I18nProvider>
      </body>
    </html>
  );
}
