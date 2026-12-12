import type { Metadata } from "next";
import { Outfit, Plus_Jakarta_Sans } from "next/font/google";
import {
  BOX50_PRODUCT,
  BOX50_UNIT_PRICE,
  CATALOG_PRICES,
  SITE_CONFIG,
  formatEur,
  formatEurShort,
} from "@/config/catalog.config";
import { MetaPixel } from "@/components/MetaPixel";
import { getMetaPixelId } from "@/lib/meta-pixel";
import "./globals.css";

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
  weight: ["500", "600", "700", "800", "900"],
  display: "swap",
});

const plusJakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_CONFIG.siteUrl),
  title: `${BOX50_PRODUCT.name} • ${formatEurShort(CATALOG_PRICES.box50Price)} | ${SITE_CONFIG.brandName}`,
  description:
    `${CATALOG_PRICES.box50Units} Tequeños de queso blanco llanero auténtico por solo ${formatEurShort(CATALOG_PRICES.box50Price)} (${formatEur(BOX50_UNIT_PRICE)}/ud). Formato de ${CATALOG_PRICES.box50Units} unidades crudas ultracongeladas con salsa tártara de regalo. Listos en 6 minutos. ${SITE_CONFIG.deliverySchedule}. ${SITE_CONFIG.paymentMethod}.`,
  keywords: [
    "tequeños málaga",
    "tequeños costa del sol",
    `caja ${CATALOG_PRICES.box50Units} tequeños`,
    "tequeños crudos",
    `tequeños ${CATALOG_PRICES.box50Price} euros`,
    "tequeños queso blanco llanero",
    "comprar tequeños málaga",
    "tequeños catering fiesta málaga",
    "tequeños airfryer",
  ],
  alternates: {
    canonical: SITE_CONFIG.siteUrl,
  },
  openGraph: {
    title: `${CATALOG_PRICES.box50Units} Tequeños Crudos por ${formatEurShort(CATALOG_PRICES.box50Price)} • ${SITE_CONFIG.brandName}`,
    description:
      `Auténtico queso blanco llanero que funde y estira. ${CATALOG_PRICES.box50Units} unidades crudas ultracongeladas por ${formatEurShort(CATALOG_PRICES.box50Price)}. ${SITE_CONFIG.deliverySchedule}. ${SITE_CONFIG.paymentMethodShort}.`,
    url: SITE_CONFIG.siteUrl,
    siteName: SITE_CONFIG.brandName,
    type: "website",
    locale: "es_ES",
    images: [
      {
        url: "/images/hero-platter.jpg",
        width: 1200,
        height: 900,
        alt: BOX50_PRODUCT.name,
      },
    ],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const metaPixelId = getMetaPixelId();

  return (
    <html
      lang="es"
      className={`${outfit.variable} ${plusJakarta.variable} scroll-smooth antialiased`}
    >
      <body className="min-h-screen bg-[#080B10] text-[#FFFDF7] selection:bg-[#FFB703] selection:text-black">
        <MetaPixel pixelId={metaPixelId} />
        {children}
      </body>
    </html>
  );
}
