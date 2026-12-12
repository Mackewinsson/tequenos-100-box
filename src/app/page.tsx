import type { Metadata } from "next";
import { HomeHubClient } from "@/components/HomeHubClient";
import { SITE_CONFIG } from "@/config/catalog.config";

export const metadata: Metadata = {
  title: `${SITE_CONFIG.brandName} · Tequeños, queso y pan de jamón en Málaga`,
  description: `Obrador artesanal en Málaga capital: tequeños ultracongelados, queso llanero y pan de jamón. ${SITE_CONFIG.deliverySchedule}. ${SITE_CONFIG.paymentMethod}. Pedido individual o combinado.`,
  alternates: {
    canonical: SITE_CONFIG.siteUrl,
  },
};

export default function Home() {
  return <HomeHubClient />;
}
