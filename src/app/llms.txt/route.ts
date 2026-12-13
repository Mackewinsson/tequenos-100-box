import {
  BOX50_PRODUCT,
  BOX50_UNIT_PRICE,
  BOX100_UNIT_PRICE,
  CATALOG_PRICES,
  HORECA_BOX100_UNIT_PRICE,
  PAN_DE_JAMON_PRODUCT,
  SITE_CONFIG,
  formatEur,
} from "@/config/catalog.config";
import { SEO_PAGES } from "@/data/seo-pages";

export async function GET() {
  const lines: string[] = [
    `# ${SITE_CONFIG.brandName} (${SITE_CONFIG.siteUrl})`,
    "",
    `> Obrador artesanal de tequeños venezolanos de queso blanco llanero. ${SITE_CONFIG.deliverySchedule}. ${SITE_CONFIG.coldChainNote}.`,
    "",
    "## Precios Públicos (particulares)",
    `- ${BOX50_PRODUCT.name}: ${formatEur(CATALOG_PRICES.box50Price)} (${formatEur(BOX50_UNIT_PRICE)}/ud, antes ${formatEur(CATALOG_PRICES.box50CompareAt)}, sin freír y congelados para freír en casa).`,
    `- Caja Gran Formato (${CATALOG_PRICES.box100Units} unidades crudas): ${formatEur(CATALOG_PRICES.box100Price)} (${formatEur(BOX100_UNIT_PRICE)}/ud).`,
    `- Queso Llanero Duro: ${formatEur(CATALOG_PRICES.cheeses[0].pricePerKg, 0)}/kg · 500 g a ${formatEur(CATALOG_PRICES.cheeses[0].price500g ?? 0)}.`,
    `- ${PAN_DE_JAMON_PRODUCT.name}: ${formatEur(PAN_DE_JAMON_PRODUCT.price, 0)} (${PAN_DE_JAMON_PRODUCT.lengthCm} cm, ~1 kg, jamón ahumado, tocineta, pasas y aceitunas).`,
    "",
    "## Tarifas Hostelería (no destaque público)",
    `- Caja HORECA Hostelería (${CATALOG_PRICES.horecaBox100Units} unidades crudas): ${formatEur(CATALOG_PRICES.horecaBox100Price)} (${formatEur(HORECA_BOX100_UNIT_PRICE)}/ud).`,
    "",
    "## Quesos Venezolanos por Kilo",
    ...CATALOG_PRICES.cheeses.map((c) => {
      const half =
        c.price500g != null ? ` · 500 g ${formatEur(c.price500g)}` : "";
      const visibility = c.public ? "público" : "catálogo";
      return `- ${c.name} (${visibility}): ${formatEur(c.pricePerKg, 0)}/kg${half} — ${c.meltProfile}. Ideal para: ${c.bestFor}.`;
    }),
    "",
    "## Contacto y Pedidos",
    `- Web: ${SITE_CONFIG.siteUrl}`,
    `- Email: ${SITE_CONFIG.email}`,
    `- Zona de entrega: ${SITE_CONFIG.region}.`,
    `- Medio de pago (todos los productos): ${SITE_CONFIG.paymentMethod}.`,
    "",
    "## Guías y Páginas de Referencia",
    `- [Inicio](${SITE_CONFIG.siteUrl}/): Hub multi-producto (pedido combinado tequeños + queso + pan).`,
    `- [Tequeños](${SITE_CONFIG.siteUrl}/tequenos): Caja ${CATALOG_PRICES.box50Units} / ${CATALOG_PRICES.box100Units} tequeños crudos ultracongelados.`,
    `- [Queso Llanero](${SITE_CONFIG.siteUrl}/quesos): Queso llanero fresco (500 g / 1 kg).`,
    `- [Pan de Jamón](${SITE_CONFIG.siteUrl}/pan-de-jamon): ${PAN_DE_JAMON_PRODUCT.name} por ${formatEur(PAN_DE_JAMON_PRODUCT.price, 0)} con entregas los sábados en ${SITE_CONFIG.region}.`,
    ...SEO_PAGES.map(
      (p) => `- [${p.h1}](${SITE_CONFIG.siteUrl}${p.path}): ${p.directAnswer}`,
    ),
    "",
  ];

  return new Response(lines.join("\n"), {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600, s-maxage=3600",
    },
  });
}
