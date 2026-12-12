const rawSiteUrl = (
  process.env.SITE_URL ?? "https://tequenosmalaga.com"
).trim();

const siteUrl = rawSiteUrl.replace(/\/+$/, "") || "https://tequenosmalaga.com";
const whatsappNumber = (
  process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ??
  process.env.WHATSAPP_NUMBER ??
  "34654990421"
).trim();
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
  region: "Málaga capital",
  /** Single customer-facing delivery promise — keep all UI in sync. */
  deliverySchedule: "Entregas los sábados en Málaga capital",
  deliveryFeeNote: "Envío refrigerado incluido en Málaga capital",
  coldChainNote: "Cadena de frío garantizada (−18 °C)",
  /** Medio de pago único en todos los productos. */
  paymentMethod: "Pago en efectivo al momento de la entrega",
  paymentMethodShort: "Sin pago online · Efectivo a la entrega",
} as const;

/** Product families used to scope checkout on dedicated landings. */
export const CHECKOUT_CATALOGS = {
  all: [
    "box50",
    "box100",
    "panDeJamon",
    "queso1kg",
    "queso500g",
  ],
  tequenos: ["box50", "box100"],
  panDeJamon: ["panDeJamon"],
  quesos: ["queso1kg", "queso500g"],
} as const;

export type CheckoutCatalogKey = keyof typeof CHECKOUT_CATALOGS;

export type CheckoutProduct = {
  id: string;
  name: string;
  description: string;
  price: number;
  badge?: string;
};

export interface CheeseCatalogItem {
  id: string;
  name: string;
  pricePerKg: number;
  unit: "€/kg";
  meltProfile: string;
  saltLevel: string;
  bestFor: string;
  description: string;
  /** Half-kilo sell price when offered as 500 g. */
  price500g?: number;
  /** Whether this cheese is shown on the public pricing section. */
  public: boolean;
}

/**
 * Sell prices only (what customers pay). Keep supplier purchase costs
 * out of this file — it ships to the browser and this repo is public.
 *
 * Public focus: tequeños packs + queso llanero.
 */
export const CATALOG_PRICES = {
  box50Price: 45,
  box50CompareAt: 60,
  box50Units: 50,
  box50WeightGrams: 1250,

  box100Price: 85,
  box100Units: 100,

  horecaBox100Price: 75,
  horecaBox100Units: 100,

  panDeJamonPrice: 22,
  panDeJamonWeightGrams: 1000,
  panDeJamonLengthCm: 44,

  cheeses: [
    {
      id: "queso-llanero-duro",
      name: "Queso Llanero Duro",
      pricePerKg: 16,
      price500g: 8.5,
      unit: "€/kg",
      meltProfile: "Funde sin escurrirse, mantiene estructura firme",
      saltLevel: "Medio-alto tradicional",
      bestFor: "Tequeños, arepas, cachapas y rallado",
      description:
        "Queso blanco prensado de pasta firme y sabor lácteo intenso. Es el queso estándar de nuestros tequeños porque resiste la fritura sin abrir la masa.",
      public: true,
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
      public: false,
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
      public: false,
    },
  ] satisfies CheeseCatalogItem[],
} as const;

export const PUBLIC_CHEESES = CATALOG_PRICES.cheeses.filter((c) => c.public);

export const QUESO_LLANERO = CATALOG_PRICES.cheeses.find(
  (c) => c.id === "queso-llanero-duro",
)!;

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

export const BOX100_PRODUCT = {
  name: `Caja Gran Formato de ${CATALOG_PRICES.box100Units} tequeños crudos`,
  description: `Caja de ${CATALOG_PRICES.box100Units} unidades`,
  price: CATALOG_PRICES.box100Price,
  units: CATALOG_PRICES.box100Units,
  unitPrice: BOX100_UNIT_PRICE,
} as const;

export const PAN_DE_JAMON_PRODUCT = {
  name: "Pan de Jamón Artesanal",
  description:
    "Pan de jamón venezolano tradicional (44 cm, ~1 kg) con jamón ahumado, tocineta, pasas y aceitunas rellenas",
  price: CATALOG_PRICES.panDeJamonPrice,
  weightGrams: CATALOG_PRICES.panDeJamonWeightGrams,
  lengthCm: CATALOG_PRICES.panDeJamonLengthCm,
} as const;

export const CHECKOUT_PRODUCTS = {
  box50: {
    id: "box-50",
    name: BOX50_PRODUCT.name,
    description: `${BOX50_PRODUCT.description} (1,25 kg) • Queso llanero + salsa tártara`,
    price: BOX50_PRODUCT.price,
    badge: "Tequeños · Más pedida",
  },
  box100: {
    id: "box-100",
    name: BOX100_PRODUCT.name,
    description: `${BOX100_PRODUCT.description} (2,5 kg) • Queso llanero + salsa tártara`,
    price: BOX100_PRODUCT.price,
    badge: "Tequeños · Formato fiesta",
  },
  queso1kg: {
    id: "queso-llanero-1kg",
    name: `${QUESO_LLANERO.name} (1 kg)`,
    description: "1 kg de queso blanco prensado fresco envasado al vacío",
    price: QUESO_LLANERO.pricePerKg,
    badge: "Queso fresco · 1 kg",
  },
  queso500g: {
    id: "queso-llanero-500g",
    name: `${QUESO_LLANERO.name} (500 g)`,
    description: "500 g de queso blanco prensado fresco envasado al vacío",
    price: QUESO_LLANERO.price500g ?? 8.5,
    badge: "Queso fresco · 500 g",
  },
  panDeJamon: {
    id: "pan-de-jamon",
    name: PAN_DE_JAMON_PRODUCT.name,
    description: PAN_DE_JAMON_PRODUCT.description,
    price: PAN_DE_JAMON_PRODUCT.price,
    badge: "Pan de Jamón · Artesanal",
  },
} satisfies Record<string, CheckoutProduct>;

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

export type CheckoutCatalogProductKey =
  (typeof CHECKOUT_CATALOGS)[CheckoutCatalogKey][number];

export function getCheckoutProductsForCatalog(
  catalog: CheckoutCatalogKey = "all",
): CheckoutProduct[] {
  return CHECKOUT_CATALOGS[catalog].map(
    (key) => CHECKOUT_PRODUCTS[key as keyof typeof CHECKOUT_PRODUCTS],
  );
}
