const rawSiteUrl = (
  process.env.SITE_URL ?? "https://tequenosmalaga.com"
).trim();

const siteUrl = rawSiteUrl.replace(/\/+$/, "") || "https://tequenosmalaga.com";
const whatsappNumber = (process.env.WHATSAPP_NUMBER ?? "").trim();
const leadWebhookUrl = (process.env.LEAD_WEBHOOK_URL ?? "").trim();

export const SITE_CONFIG = {
  siteUrl,
  domain: "tequenosmalaga.com",
  brandName: "Tequeños Málaga",
  brandShort: "TM",
  brandTagline: "Obrador Artesanal • Málaga",
  email: "pedidos@tequenosmalaga.com",
  whatsappNumber,
  leadWebhookUrl,
  region: "Málaga y Costa del Sol",
} as const;

export interface CheeseCatalogItem {
  id: string;
  name: string;
  pricePerKg: number;
  unit: "€/kg";
  meltProfile: string;
  saltLevel: string;
  bestFor: string;
  description: string;
}

// Ajusta aquí los precios de tu agenda en un solo sitio
export const CATALOG_PRICES = {
  box50Price: 45,
  box50CompareAt: 60,
  box50Units: 50,
  box50WeightGrams: 1250,
  box100Price: 82,
  box100Units: 100,
  horecaBox100Price: 75,
  horecaBox100Units: 100,
  cheeses: [
    {
      id: "queso-llanero-duro",
      name: "Queso Llanero Duro",
      pricePerKg: 16,
      unit: "€/kg",
      meltProfile: "Funde sin escurrirse, mantiene estructura firme",
      saltLevel: "Medio-alto tradicional",
      bestFor: "Tequeños, arepas, cachapas y rallado",
      description:
        "Queso blanco prensado de pasta firme y sabor lácteo intenso. Es el queso estándar de nuestros tequeños porque resiste la fritura sin abrir la masa.",
    },
    {
      id: "queso-de-mano",
      name: "Queso de Mano",
      pricePerKg: 18,
      unit: "€/kg",
      meltProfile: "Muy cremoso y elástico al primer golpe de calor",
      saltLevel: "Suave y equilibrado",
      bestFor: "Cachapas, arepas rellenas y tequeños gourmet",
      description:
        "Queso fresco hilado artesanalmente en capas suaves y húmedas, con textura sedosa y fundido inmediato.",
    },
    {
      id: "queso-guayanes",
      name: "Queso Guayanés",
      pricePerKg: 18,
      unit: "€/kg",
      meltProfile: "Ultra fundente y jugoso",
      saltLevel: "Suave-medio cremoso",
      bestFor: "Arepas, tequeños especiales y tablas calientes",
      description:
        "Queso blanco tierno de cuajada fresca y humedad alta, muy apreciado por su cremosidad natural al calentarse.",
    },
  ] satisfies CheeseCatalogItem[],
} as const;

export const BOX50_UNIT_PRICE =
  CATALOG_PRICES.box50Price / CATALOG_PRICES.box50Units;

export const BOX50_DISCOUNT_PERCENT = Math.round(
  ((CATALOG_PRICES.box50CompareAt - CATALOG_PRICES.box50Price) /
    CATALOG_PRICES.box50CompareAt) *
    100,
);

export const BOX100_UNIT_PRICE =
  CATALOG_PRICES.box100Price / CATALOG_PRICES.box100Units;

export const HORECA_BOX100_UNIT_PRICE =
  CATALOG_PRICES.horecaBox100Price / CATALOG_PRICES.horecaBox100Units;

export const BOX50_PRODUCT = {
  name: `Caja Premium de ${CATALOG_PRICES.box50Units} tequeños crudos`,
  description: `Caja de ${CATALOG_PRICES.box50Units} unidades`,
  price: CATALOG_PRICES.box50Price,
  compareAt: CATALOG_PRICES.box50CompareAt,
  units: CATALOG_PRICES.box50Units,
  unitPrice: BOX50_UNIT_PRICE,
  weightGrams: CATALOG_PRICES.box50WeightGrams,
} as const;

export function formatEur(amount: number, decimals = 2): string {
  return `${amount.toFixed(decimals).replace(".", ",")} €`;
}

export function formatEurShort(amount: number): string {
  if (Number.isInteger(amount)) {
    return `${amount}€`;
  }
  return `${amount.toFixed(2).replace(".", ",")}€`;
}

export function buildWhatsAppUrl(text: string): string {
  const digits = SITE_CONFIG.whatsappNumber.replace(/\D/g, "");
  const encoded = encodeURIComponent(text);
  return digits
    ? `https://wa.me/${digits}?text=${encoded}`
    : `https://wa.me/?text=${encoded}`;
}
