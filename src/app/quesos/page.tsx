import type { Metadata } from "next";
import { QuesosLandingClient } from "@/components/QuesosLandingClient";
import { SITE_CONFIG } from "@/config/catalog.config";

export const metadata: Metadata = {
  title: "Queso Llanero Fresco en Málaga Capital | Tequeños Málaga",
  description:
    "Compra queso llanero blanco prensado en Málaga capital (1 kg por 16 € o 500 g por 8,50 €). Entregas refrigeradas todos los sábados.",
  alternates: {
    canonical: `${SITE_CONFIG.siteUrl}/quesos`,
  },
  openGraph: {
    images: ["/images/queso-llanero.jpg"],
  },
};

export default function QuesosPage() {
  return <QuesosLandingClient />;
}
