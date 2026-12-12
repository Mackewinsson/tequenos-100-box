import {
  BOX50_UNIT_PRICE,
  BOX100_UNIT_PRICE,
  CATALOG_PRICES,
  HORECA_BOX100_UNIT_PRICE,
  SITE_CONFIG,
  formatEur,
  formatEurShort,
} from "@/config/catalog.config";

export type SeoPageCategory = "precios" | "quesos" | "eventos" | "zonas";

export interface SeoFaqItem {
  question: string;
  answer: string;
}

export interface SeoSection {
  heading: string;
  body: string;
  bullets?: string[];
}

export interface SeoPageData {
  slug: string[];
  path: string;
  category: SeoPageCategory;
  categoryLabel: string;
  title: string;
  metaDescription: string;
  h1: string;
  directAnswer: string;
  heroBadge: string;
  keywords: string[];
  tableTitle: string;
  tableColumns: string[];
  tableRows: string[][];
  sections: SeoSection[];
  faqs: SeoFaqItem[];
  ctaLabel: string;
  updatedAt: string;
  relatedPaths: { label: string; href: string }[];
}

const UPDATED_AT = "2026-12-07";

const ZONE_CONFIGS: {
  slug: string;
  name: string;
  deliveryWindow: string;
  areas: string;
  highlight: string;
}[] = [
  {
    slug: "marbella",
    name: "Marbella",
    deliveryWindow: "sábados en frío (−18 °C)",
    areas: "Marbella Centro, Puerto Banús, Nueva Andalucía, San Pedro Alcántara y Elviria",
    highlight: "villas privadas, beach clubs, cumpleaños y catering corporativo en la Milla de Oro",
  },
  {
    slug: "fuengirola",
    name: "Fuengirola",
    deliveryWindow: "sábados en frío (−18 °C)",
    areas: "Los Boliches, Fuengirola Centro, Torreblanca y Carvajal",
    highlight: "reuniones familiares, bares de tapas y eventos frente al Paseo Marítimo",
  },
  {
    slug: "benalmadena",
    name: "Benalmádena",
    deliveryWindow: "sábados en frío (−18 °C)",
    areas: "Arroyo de la Miel, Benalmádena Costa, Puerto Marina y Benalmádena Pueblo",
    highlight: "fiestas en terrazas, apartamentos turísticos y hostelería local",
  },
  {
    slug: "torremolinos",
    name: "Torremolinos",
    deliveryWindow: "sábados en frío (−18 °C)",
    areas: "La Carihuela, Playamar, El Bajondillo y Torremolinos Centro",
    highlight: "chiringuitos, celebraciones privadas y locales de ocio nocturno",
  },
  {
    slug: "estepona",
    name: "Estepona",
    deliveryWindow: "sábados en frío (−18 °C)",
    areas: "Estepona Centro, Cancelada, Selwo, Valle Romano y Nueva Milla de Oro",
    highlight: "urbanizaciones, eventos de fin de semana y restaurantes de cocina fusión",
  },
  {
    slug: "mijas",
    name: "Mijas",
    deliveryWindow: "sábados en frío (−18 °C)",
    areas: "Las Lagunas, La Cala de Mijas, Mijas Costa y Mijas Pueblo",
    highlight: "chalets, bodas boutique y eventos de residentes internacionales",
  },
  {
    slug: "nerja",
    name: "Nerja",
    deliveryWindow: "sábados en frío (−18 °C)",
    areas: "Nerja Centro, Burriana, Maro y Frigiliana",
    highlight: "casas rurales, bodas con vistas al mar y grupos vacacionales",
  },
];

const zonePages: SeoPageData[] = ZONE_CONFIGS.map((zone) => ({
  slug: ["zonas", zone.slug],
  path: `/zonas/${zone.slug}`,
  category: "zonas",
  categoryLabel: "Zonas de Reparto",
  title: `Tequeños en ${zone.name} a Domicilio • Caja ${CATALOG_PRICES.box50Units} uds (${formatEurShort(CATALOG_PRICES.box50Price)}) | ${SITE_CONFIG.brandName}`,
  metaDescription: `Compra tequeños venezolanos artesanales en ${zone.name}. Caja de ${CATALOG_PRICES.box50Units} unidades crudas por ${formatEur(CATALOG_PRICES.box50Price)} (${formatEur(BOX50_UNIT_PRICE)}/ud) con envío refrigerado ${zone.deliveryWindow}.`,
  h1: `Tequeños artesanales en ${zone.name} a domicilio`,
  directAnswer: `En ${zone.name}, ${SITE_CONFIG.brandName} entrega la Caja Premium de ${CATALOG_PRICES.box50Units} tequeños crudos por ${formatEur(CATALOG_PRICES.box50Price)} (${formatEur(BOX50_UNIT_PRICE)}/ud) y la Caja de ${CATALOG_PRICES.box100Units} unidades por ${formatEur(CATALOG_PRICES.box100Price)} con transporte refrigerado ${zone.deliveryWindow} hasta ${zone.areas}.`,
  heroBadge: `Reparto Refrigerado • ${zone.name}`,
  keywords: [
    `tequeños ${zone.name.toLowerCase()}`,
    `comprar tequeños en ${zone.name.toLowerCase()}`,
    `tequeños a domicilio ${zone.name.toLowerCase()}`,
    `tequeños catering ${zone.name.toLowerCase()}`,
  ],
  tableTitle: `Tarifas y reparto de tequeños en ${zone.name}`,
  tableColumns: ["Formato", "Unidades", "Precio", "Coste/ud", "Entrega en " + zone.name],
  tableRows: [
    [
      "Caja Premium Crudos",
      `${CATALOG_PRICES.box50Units} uds`,
      formatEur(CATALOG_PRICES.box50Price),
      formatEur(BOX50_UNIT_PRICE),
      zone.deliveryWindow,
    ],
    [
      "Caja Familiar / Evento",
      `${CATALOG_PRICES.box100Units} uds`,
      formatEur(CATALOG_PRICES.box100Price),
      formatEur(BOX100_UNIT_PRICE),
      zone.deliveryWindow,
    ],
    [
      "Caja HORECA Hostelería",
      `${CATALOG_PRICES.horecaBox100Units} uds`,
      formatEur(CATALOG_PRICES.horecaBox100Price),
      formatEur(HORECA_BOX100_UNIT_PRICE),
      "Ruta profesional semanal",
    ],
  ],
  sections: [
    {
      heading: `Cobertura refrigerada en ${zone.name}`,
      body: `Cubrimos ${zone.areas} manteniendo cadena de frío continua a -18 °C para que el queso llanero llegue intacto y la masa no pierda hojaldrado. Ideal para ${zone.highlight}.`,
      bullets: [
        `Precio cerrado con salsa tártara artesana incluida en la Caja de ${CATALOG_PRICES.box50Units} uds (${formatEur(CATALOG_PRICES.box50Price)}).`,
        "Listos en 6 minutos en airfryer (190 °C) o 3-4 minutos en sartén sin descongelar.",
        "Conservación hasta 6 meses en congelador doméstico o profesional.",
      ],
    },
    {
      heading: `¿Cuántas cajas pedir para tu reunión en ${zone.name}?`,
      body: `Calcula entre 5 y 6 tequeños por invitado para un aperitivo generoso. Una caja de ${CATALOG_PRICES.box50Units} unidades resuelve una reunión de 8 a 10 personas por ${formatEur(CATALOG_PRICES.box50Price / 10)} por persona.`,
    },
  ],
  faqs: [
    {
      question: `¿Cuánto tarda el envío de tequeños a ${zone.name}?`,
      answer: `El reparto refrigerado en ${zone.name} se realiza en ${zone.deliveryWindow} desde nuestro obrador en Málaga, con ventana horaria coordinada por WhatsApp.`,
    },
    {
      question: `¿Los tequeños llegan crudos o fritos a ${zone.name}?`,
      answer: `Llegan crudos y ultracongelados para que los frías o los hagas en airfryer en 6 minutos y los sirvas crujientes y con el queso fundido al instante.`,
    },
  ],
  ctaLabel: `Pedir Caja en ${zone.name} - ${formatEurShort(CATALOG_PRICES.box50Price)}`,
  updatedAt: UPDATED_AT,
  relatedPaths: [
    { label: "Precios al por mayor en Málaga", href: "/precios/tequenos-al-por-mayor-malaga" },
    { label: "Tequeños para eventos y bodas", href: "/eventos/tequenos-para-eventos-malaga" },
    { label: "Comparativa de quesos venezolanos", href: "/quesos/queso-llanero-guayanes-mano-malaga" },
  ],
}));

export const SEO_PAGES: SeoPageData[] = [
  {
    slug: ["precios", "tequenos-al-por-mayor-malaga"],
    path: "/precios/tequenos-al-por-mayor-malaga",
    category: "precios",
    categoryLabel: "Precios & HORECA",
    title: `Tequeños al por Mayor en Málaga • Cajas ${CATALOG_PRICES.box50Units} y ${CATALOG_PRICES.box100Units} uds | ${SITE_CONFIG.brandName}`,
    metaDescription: `Precios directos de obrador para hostelería, catering y eventos en Málaga: Caja ${CATALOG_PRICES.box50Units} uds (${formatEur(CATALOG_PRICES.box50Price)}), Caja ${CATALOG_PRICES.box100Units} uds (${formatEur(CATALOG_PRICES.box100Price)}) y tarifa HORECA ${CATALOG_PRICES.horecaBox100Units} uds (${formatEur(CATALOG_PRICES.horecaBox100Price)}).`,
    h1: "Precios de tequeños al por mayor y HORECA en Málaga",
    directAnswer: `En ${SITE_CONFIG.brandName}, la Caja Premium de ${CATALOG_PRICES.box50Units} tequeños crudos cuesta ${formatEur(CATALOG_PRICES.box50Price)} (${formatEur(BOX50_UNIT_PRICE)}/ud), la Caja de ${CATALOG_PRICES.box100Units} unidades cuesta ${formatEur(CATALOG_PRICES.box100Price)} (${formatEur(BOX100_UNIT_PRICE)}/ud) y la tarifa HORECA de ${CATALOG_PRICES.horecaBox100Units} unidades para bares y catering parte de ${formatEur(CATALOG_PRICES.horecaBox100Price)} (${formatEur(HORECA_BOX100_UNIT_PRICE)}/ud).`,
    heroBadge: "Tarifa Directa de Obrador • HORECA Málaga",
    keywords: [
      "tequeños al por mayor málaga",
      "proveedor tequeños hostelería málaga",
      "caja 100 tequeños precio",
      "tequeños horeca costa del sol",
    ],
    tableTitle: "Catálogo oficial de cajas y tarifas por volumen",
    tableColumns: ["Formato", "Unidades", "Precio Total", "Coste Unitario", "Uso Recomendado"],
    tableRows: [
      [
        "Caja Premium Particular",
        `${CATALOG_PRICES.box50Units} uds`,
        formatEur(CATALOG_PRICES.box50Price),
        formatEur(BOX50_UNIT_PRICE),
        "Reuniones 8-10 personas + tártara gratis",
      ],
      [
        "Caja Gran Formato",
        `${CATALOG_PRICES.box100Units} uds`,
        formatEur(CATALOG_PRICES.box100Price),
        formatEur(BOX100_UNIT_PRICE),
        "Eventos privados 16-20 personas",
      ],
      [
        "Caja HORECA Profesional",
        `${CATALOG_PRICES.horecaBox100Units} uds`,
        formatEur(CATALOG_PRICES.horecaBox100Price),
        formatEur(HORECA_BOX100_UNIT_PRICE),
        "Bares, restaurantes, beach clubs y catering",
      ],
    ],
    sections: [
      {
        heading: "Rentabilidad en carta para hostelería en Málaga",
        body: `Con un coste unitario HORECA de ${formatEur(HORECA_BOX100_UNIT_PRICE)} por pieza en caja de ${CATALOG_PRICES.horecaBox100Units} unidades (${formatEur(CATALOG_PRICES.horecaBox100Price)}), una ración de 5 tequeños tiene un escandallo de ${formatEur(HORECA_BOX100_UNIT_PRICE * 5)} antes de fritura, permitiendo márgenes brutos superiores al 75% en bares y gastrobares de la Costa del Sol.`,
        bullets: [
          "Sin merma: se fríen directos del congelador en 3-4 minutos.",
          "Masa sellada artesanalmente que no revienta ni pierde queso en freidora.",
          "Reparto semanal programado en Málaga capital y Costa del Sol.",
        ],
      },
      {
        heading: "También suministramos queso venezolano por kilo",
        body: `Además de tequeños listos para freír, trabajamos quesos frescos por kilo para cocinas y particulares: ${CATALOG_PRICES.cheeses
          .map((c) => `${c.name} (${formatEur(c.pricePerKg, 0)}/kg)`)
          .join(", ")}.`,
      },
    ],
    faqs: [
      {
        question: "¿Cuál es el pedido mínimo para tarifa HORECA en Málaga?",
        answer: `La tarifa HORECA (${formatEur(CATALOG_PRICES.horecaBox100Price)} por caja de ${CATALOG_PRICES.horecaBox100Units} uds) aplica a bares, restaurantes y empresas de catering con reposición recurrente en Málaga y Costa del Sol.`,
      },
      {
        question: "¿Incluyen factura y registro sanitario?",
        answer: "Sí. Todos los pedidos profesionales y particulares cuentan con trazabilidad alimentaria UE y factura completa con IVA desglosado.",
      },
    ],
    ctaLabel: `Reservar Caja - ${formatEurShort(CATALOG_PRICES.box50Price)}`,
    updatedAt: UPDATED_AT,
    relatedPaths: [
      { label: "Comparativa de quesos venezolanos", href: "/quesos/queso-llanero-guayanes-mano-malaga" },
      { label: "Tequeños para eventos y bodas", href: "/eventos/tequenos-para-eventos-malaga" },
      { label: "Reparto en Marbella", href: "/zonas/marbella" },
    ],
  },
  {
    slug: ["quesos", "queso-llanero-guayanes-mano-malaga"],
    path: "/quesos/queso-llanero-guayanes-mano-malaga",
    category: "quesos",
    categoryLabel: "Quesos Venezolanos",
    title: `Queso Llanero, Guayanés y de Mano en Málaga • Precios €/kg | ${SITE_CONFIG.brandName}`,
    metaDescription: `Comparativa técnica y precios por kilo de queso venezolano en Málaga: ${CATALOG_PRICES.cheeses
      .map((c) => `${c.name} ${formatEur(c.pricePerKg, 0)}/kg`)
      .join(", ")}. Comportamiento de fundido, salinidad y usos.`,
    h1: "Queso Llanero, de Mano y Guayanés en Málaga: comparativa y precios",
    directAnswer: `En ${SITE_CONFIG.brandName} el queso público es Queso Llanero Duro a ${formatEur(CATALOG_PRICES.cheeses[0].pricePerKg, 0)}/kg (500 g a ${formatEur(CATALOG_PRICES.cheeses[0].price500g ?? 0)}). También trabajamos ${CATALOG_PRICES.cheeses
      .filter((c) => !c.public)
      .map((c) => `${c.name} a ${formatEur(c.pricePerKg, 0)}/kg`)
      .join(" y ")}. Para tequeños crujientes usamos Queso Llanero Duro porque funde por dentro sin escapar de la masa.`,
    heroBadge: "Guía Técnica de Quesos • Obrador Málaga",
    keywords: [
      "queso llanero málaga",
      "queso guayanés málaga",
      "queso de mano málaga",
      "comprar queso venezolano málaga",
    ],
    tableTitle: "Comparativa técnica y precios por kilo en Málaga",
    tableColumns: ["Queso", "Precio", "Perfil de Fundido", "Salinidad", "Uso Ideal"],
    tableRows: CATALOG_PRICES.cheeses.map((cheese) => [
      cheese.name,
      cheese.price500g != null
        ? `${formatEur(cheese.pricePerKg, 0)}/kg · 500 g ${formatEur(cheese.price500g)}`
        : `${formatEur(cheese.pricePerKg, 0)}/kg`,
      cheese.meltProfile,
      cheese.saltLevel,
      cheese.bestFor,
    ]),
    sections: CATALOG_PRICES.cheeses.map((cheese) => ({
      heading:
        cheese.price500g != null
          ? `${cheese.name} (${formatEur(cheese.pricePerKg, 0)}/kg · 500 g ${formatEur(cheese.price500g)})`
          : `${cheese.name} (${formatEur(cheese.pricePerKg, 0)}/kg)`,
      body: cheese.description,
      bullets: [
        `Comportamiento térmico: ${cheese.meltProfile}.`,
        `Punto de sal: ${cheese.saltLevel}.`,
        `Aplicaciones recomendadas: ${cheese.bestFor}.`,
        cheese.public
          ? "Disponible al público en la web (pedido por WhatsApp)."
          : "Disponible bajo pedido; no es el foco de precio público actual.",
      ],
    })),
    faqs: [
      {
        question: "¿Por qué los tequeños auténticos llevan Queso Llanero Duro y no mozzarella?",
        answer: "La mozzarella suelta exceso de suero y se escapa durante la fritura o pierde firmeza al enfriarse. El Queso Llanero Duro mantiene el cuerpo lácteo, estira al morder y aporta el punto salado característico que contrasta con la masa ligeramente dulce.",
      },
      {
        question: "¿Puedo añadir queso por kilo a mi pedido de caja de tequeños?",
        answer: `Sí, puedes combinar tu Caja de ${CATALOG_PRICES.box50Units} tequeños (${formatEur(CATALOG_PRICES.box50Price)}) con piezas por kilo de Queso Llanero, de Mano o Guayanés en el mismo envío refrigerado.`,
      },
    ],
    ctaLabel: `Pedir Caja con Queso Llanero - ${formatEurShort(CATALOG_PRICES.box50Price)}`,
    updatedAt: UPDATED_AT,
    relatedPaths: [
      { label: "Precios al por mayor en Málaga", href: "/precios/tequenos-al-por-mayor-malaga" },
      { label: "Tequeños para eventos y bodas", href: "/eventos/tequenos-para-eventos-malaga" },
      { label: "Reparto en Fuengirola", href: "/zonas/fuengirola" },
    ],
  },
  {
    slug: ["eventos", "tequenos-para-eventos-malaga"],
    path: "/eventos/tequenos-para-eventos-malaga",
    category: "eventos",
    categoryLabel: "Eventos & Catering",
    title: `Tequeños para Eventos, Bodas y Cumpleaños en Málaga | ${SITE_CONFIG.brandName}`,
    metaDescription: `Calcula raciones y packs de tequeños para eventos en Málaga y Costa del Sol. Cajas de ${CATALOG_PRICES.box50Units} uds (${formatEur(CATALOG_PRICES.box50Price)}) y ${CATALOG_PRICES.box100Units} uds (${formatEur(CATALOG_PRICES.box100Price)}) con entrega en frío.`,
    h1: "Tequeños para eventos, bodas y cumpleaños en Málaga",
    directAnswer: `Para eventos en Málaga calcula de 4 a 6 tequeños por invitado: 1 Caja de ${CATALOG_PRICES.box50Units} uds (${formatEur(CATALOG_PRICES.box50Price)}) cubre 8-10 personas y 1 Caja de ${CATALOG_PRICES.box100Units} uds (${formatEur(CATALOG_PRICES.box100Price)}) cubre 18-22 personas con un coste desde ${formatEur(CATALOG_PRICES.box100Price / 20)} por invitado.`,
    heroBadge: "Catering & Celebraciones • Costa del Sol",
    keywords: [
      "tequeños para eventos málaga",
      "tequeños bodas marbella",
      "catering tequeños cumpleaños málaga",
      "raciones tequeños por persona",
    ],
    tableTitle: "Guía de raciones y packs por número de invitados",
    tableColumns: ["Invitados", "Ración/persona", "Pack Recomendado", "Total Tequeños", "Presupuesto"],
    tableRows: [
      [
        "8 – 10 personas",
        "5 – 6 uds",
        "1× Caja Premium",
        `${CATALOG_PRICES.box50Units} uds`,
        formatEur(CATALOG_PRICES.box50Price),
      ],
      [
        "18 – 22 personas",
        "5 uds",
        "1× Caja 100 uds",
        `${CATALOG_PRICES.box100Units} uds`,
        formatEur(CATALOG_PRICES.box100Price),
      ],
      [
        "40 – 50 personas",
        "4 – 5 uds",
        "2× Caja 100 uds (o HORECA)",
        `${CATALOG_PRICES.box100Units * 2} uds`,
        `${formatEur(CATALOG_PRICES.box100Price * 2)} (o ${formatEur(CATALOG_PRICES.horecaBox100Price * 2)} HORECA)`,
      ],
    ],
    sections: [
      {
        heading: "Cómo servirlos recién hechos en un evento sin estrés",
        body: "Los tequeños llegan crudos ultracongelados y se cocinan en tandas de 6 minutos en airfryer o 3-4 minutos en freidora/sartén justo antes de salir a bandeja. Así evitas que la masa se ablande esperando.",
        bullets: [
          "Incluye salsa tártara artesana en cada caja.",
          "Aguantan hasta 6 meses en congelador si sobran unidades.",
          "Entrega refrigerada programada en villas, fincas y domicilios de Málaga.",
        ],
      },
      {
        heading: "Ahorro frente a catering tradicional",
        body: `Mientras una ración en barra de evento suele superar los 1,80 €/unidad, con nuestra Caja de ${CATALOG_PRICES.box50Units} uds el coste baja a ${formatEur(BOX50_UNIT_PRICE)}/ud y con la Caja de ${CATALOG_PRICES.box100Units} uds a ${formatEur(BOX100_UNIT_PRICE)}/ud.`,
      },
    ],
    faqs: [
      {
        question: "¿Cuántos tequeños se calculan por persona en una boda o cóctel?",
        answer: "Como aperitivo dentro de un cóctel con más bocados, calcula 3 a 4 tequeños por persona. Si es el picoteo principal de un cumpleaños o reunión, calcula 5 a 6 por persona.",
      },
      {
        question: "¿Repartís a fincas y villas en Marbella, Mijas o Estepona?",
        answer: `El reparto público actual es ${SITE_CONFIG.deliverySchedule.toLowerCase()}. Para eventos o HORECA fuera de capital, consulta por WhatsApp.`,
      },
    ],
    ctaLabel: `Reservar Pack Evento - ${formatEurShort(CATALOG_PRICES.box50Price)}`,
    updatedAt: UPDATED_AT,
    relatedPaths: [
      { label: "Precios al por mayor en Málaga", href: "/precios/tequenos-al-por-mayor-malaga" },
      { label: "Reparto en Marbella", href: "/zonas/marbella" },
      { label: "Reparto en Benalmádena", href: "/zonas/benalmadena" },
    ],
  },
  ...zonePages,
];

export function getSeoPageBySlug(slug: string[]): SeoPageData | undefined {
  const normalized = slug.join("/").replace(/\/+$/, "");
  return SEO_PAGES.find((page) => page.slug.join("/") === normalized);
}
