import type { Metadata } from "next";
import { PanDeJamonLandingClient } from "@/components/PanDeJamonLandingClient";
import {
  PAN_DE_JAMON_PRODUCT,
  SITE_CONFIG,
  formatEur,
} from "@/config/catalog.config";

export const metadata: Metadata = {
  title: "Pan de Jamón Artesanal en Málaga Capital | Tequeños Málaga",
  description: `Compra pan de jamón venezolano artesanal en Málaga capital por ${formatEur(PAN_DE_JAMON_PRODUCT.price, 0)}. Pieza de ${PAN_DE_JAMON_PRODUCT.lengthCm} cm (~1 kg) con jamón ahumado, tocineta, pasas y aceitunas rellenas. Entregas todos los sábados.`,
  alternates: {
    canonical: `${SITE_CONFIG.siteUrl}/pan-de-jamon`,
  },
  openGraph: {
    images: ["/images/pan-de-jamon.jpg"],
  },
};

export default function PanDeJamonPage() {
  return <PanDeJamonLandingClient />;
}
