import type { Metadata } from "next";
import { TequenosLandingClient } from "@/components/TequenosLandingClient";
import {
  BOX50_PRODUCT,
  BOX50_UNIT_PRICE,
  CATALOG_PRICES,
  SITE_CONFIG,
  formatEur,
  formatEurShort,
} from "@/config/catalog.config";

export const metadata: Metadata = {
  title: `${BOX50_PRODUCT.name} • ${formatEurShort(CATALOG_PRICES.box50Price)} | ${SITE_CONFIG.brandName}`,
  description: `${CATALOG_PRICES.box50Units} tequeños crudos ultracongelados de queso blanco llanero por ${formatEurShort(CATALOG_PRICES.box50Price)} (${formatEur(BOX50_UNIT_PRICE)}/ud). Listos en 6 minutos. ${SITE_CONFIG.deliverySchedule}. ${SITE_CONFIG.paymentMethod}.`,
  alternates: {
    canonical: `${SITE_CONFIG.siteUrl}/tequenos`,
  },
  openGraph: {
    title: `${CATALOG_PRICES.box50Units} Tequeños Crudos por ${formatEurShort(CATALOG_PRICES.box50Price)} • ${SITE_CONFIG.brandName}`,
    description: `Ultracongelados para freír en casa. ${SITE_CONFIG.deliverySchedule}. ${SITE_CONFIG.paymentMethodShort}.`,
    url: `${SITE_CONFIG.siteUrl}/tequenos`,
    images: ["/images/hero-platter.jpg"],
  },
};

export default function TequenosPage() {
  return <TequenosLandingClient />;
}
