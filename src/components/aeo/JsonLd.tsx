import React from "react";
import {
  BOX50_PRODUCT,
  BOX50_UNIT_PRICE,
  BOX100_PRODUCT,
  BOX100_UNIT_PRICE,
  CATALOG_PRICES,
  QUESO_LLANERO,
  SITE_CONFIG,
} from "@/config/catalog.config";
import type { SeoPageData } from "@/data/seo-pages";

const STORE_ID = `${SITE_CONFIG.siteUrl}/#store`;

function buildShippingDetails() {
  return {
    "@type": "OfferShippingDetails",
    shippingRate: {
      "@type": "MonetaryAmount",
      value: "0.00",
      currency: "EUR",
    },
    shippingDestination: {
      "@type": "DefinedRegion",
      addressCountry: "ES",
      addressRegion: "AN",
    },
    deliveryTime: {
      "@type": "ShippingDeliveryTime",
      handlingTime: {
        "@type": "QuantitativeValue",
        minValue: 0,
        maxValue: 6,
        unitCode: "DAY",
      },
      transitTime: {
        "@type": "QuantitativeValue",
        minValue: 0,
        maxValue: 1,
        unitCode: "DAY",
      },
    },
  };
}

function buildReturnPolicy() {
  return {
    "@type": "MerchantReturnPolicy",
    applicableCountry: "ES",
    returnPolicyCategory: "https://schema.org/MerchantReturnNotPermitted",
  };
}

function buildStoreNode() {
  return {
    "@type": ["Store", "FoodEstablishment"],
    "@id": STORE_ID,
    name: SITE_CONFIG.brandName,
    url: SITE_CONFIG.siteUrl,
    email: SITE_CONFIG.email,
    image: `${SITE_CONFIG.siteUrl}/images/hero-platter.jpg`,
    servesCuisine: "Venezolana",
    priceRange: "€€",
    areaServed: {
      "@type": "AdministrativeArea",
      name: SITE_CONFIG.region,
    },
    address: {
      "@type": "PostalAddress",
      addressLocality: "Málaga",
      addressRegion: "Andalucía",
      addressCountry: "ES",
    },
  };
}

export function HomeJsonLd() {
  const graph = {
    "@context": "https://schema.org",
    "@graph": [
      buildStoreNode(),
      {
        "@type": "WebSite",
        "@id": `${SITE_CONFIG.siteUrl}/#website`,
        url: SITE_CONFIG.siteUrl,
        name: SITE_CONFIG.brandName,
        inLanguage: "es-ES",
      },
      {
        "@type": "Product",
        "@id": `${SITE_CONFIG.siteUrl}/#product-box50`,
        name: BOX50_PRODUCT.name,
        description: `${CATALOG_PRICES.box50Units} tequeños crudos de queso blanco llanero auténtico (${formatUnitNote()}) sin freír, congelados para freír en casa. ${SITE_CONFIG.deliverySchedule}.`,
        image: `${SITE_CONFIG.siteUrl}/images/hero-platter.jpg`,
        brand: {
          "@type": "Brand",
          name: SITE_CONFIG.brandName,
        },
        offers: {
          "@type": "Offer",
          url: `${SITE_CONFIG.siteUrl}/#precios`,
          priceCurrency: "EUR",
          price: CATALOG_PRICES.box50Price.toFixed(2),
          availability: "https://schema.org/InStock",
          seller: { "@id": STORE_ID },
          shippingDetails: buildShippingDetails(),
          hasMerchantReturnPolicy: buildReturnPolicy(),
        },
      },
      {
        "@type": "Product",
        "@id": `${SITE_CONFIG.siteUrl}/#product-box100`,
        name: BOX100_PRODUCT.name,
        description: `${CATALOG_PRICES.box100Units} tequeños crudos de queso blanco llanero (${BOX100_UNIT_PRICE.toFixed(2).replace(".", ",")} €/ud). ${SITE_CONFIG.deliverySchedule}.`,
        image: `${SITE_CONFIG.siteUrl}/images/hero-platter.jpg`,
        brand: {
          "@type": "Brand",
          name: SITE_CONFIG.brandName,
        },
        offers: {
          "@type": "Offer",
          url: `${SITE_CONFIG.siteUrl}/#precios`,
          priceCurrency: "EUR",
          price: CATALOG_PRICES.box100Price.toFixed(2),
          availability: "https://schema.org/InStock",
          seller: { "@id": STORE_ID },
          shippingDetails: buildShippingDetails(),
          hasMerchantReturnPolicy: buildReturnPolicy(),
        },
      },
      {
        "@type": "Product",
        "@id": `${SITE_CONFIG.siteUrl}/#product-queso-llanero`,
        name: QUESO_LLANERO.name,
        description: QUESO_LLANERO.description,
        brand: {
          "@type": "Brand",
          name: SITE_CONFIG.brandName,
        },
        offers: {
          "@type": "AggregateOffer",
          url: `${SITE_CONFIG.siteUrl}/#precios`,
          priceCurrency: "EUR",
          lowPrice: (QUESO_LLANERO.price500g ?? QUESO_LLANERO.pricePerKg).toFixed(2),
          highPrice: QUESO_LLANERO.pricePerKg.toFixed(2),
          offerCount: 2,
          offers: [
            {
              "@type": "Offer",
              name: `${QUESO_LLANERO.name} 1 kg`,
              priceCurrency: "EUR",
              price: QUESO_LLANERO.pricePerKg.toFixed(2),
              availability: "https://schema.org/InStock",
              shippingDetails: buildShippingDetails(),
              hasMerchantReturnPolicy: buildReturnPolicy(),
            },
            {
              "@type": "Offer",
              name: `${QUESO_LLANERO.name} 500 g`,
              priceCurrency: "EUR",
              price: (QUESO_LLANERO.price500g ?? 0).toFixed(2),
              availability: "https://schema.org/InStock",
              shippingDetails: buildShippingDetails(),
              hasMerchantReturnPolicy: buildReturnPolicy(),
            },
          ],
        },
      },
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(graph) }}
    />
  );
}

function formatUnitNote(): string {
  return `${BOX50_UNIT_PRICE.toFixed(2).replace(".", ",")} €/ud`;
}

export function SeoPageJsonLd({ page }: { page: SeoPageData }) {
  const pageUrl = `${SITE_CONFIG.siteUrl}${page.path}`;

  const graph = {
    "@context": "https://schema.org",
    "@graph": [
      buildStoreNode(),
      {
        "@type": "Article",
        "@id": `${pageUrl}#article`,
        headline: page.h1,
        description: page.metaDescription,
        datePublished: page.updatedAt,
        dateModified: page.updatedAt,
        inLanguage: "es-ES",
        mainEntityOfPage: pageUrl,
        author: { "@id": STORE_ID },
        publisher: { "@id": STORE_ID },
        speakable: {
          "@type": "SpeakableSpecification",
          cssSelector: ["h1", '[data-aeo="direct-answer"]'],
        },
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${pageUrl}#breadcrumb`,
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Inicio",
            item: SITE_CONFIG.siteUrl,
          },
          {
            "@type": "ListItem",
            position: 2,
            name: page.categoryLabel,
            item: pageUrl,
          },
          {
            "@type": "ListItem",
            position: 3,
            name: page.h1,
            item: pageUrl,
          },
        ],
      },
      {
        "@type": "Product",
        "@id": `${pageUrl}#product`,
        name: `${SITE_CONFIG.brandName} · Cajas de Tequeños Artesanales`,
        description: page.directAnswer,
        image: `${SITE_CONFIG.siteUrl}/images/hero-platter.jpg`,
        brand: {
          "@type": "Brand",
          name: SITE_CONFIG.brandName,
        },
        offers: {
          "@type": "AggregateOffer",
          priceCurrency: "EUR",
          lowPrice: CATALOG_PRICES.box50Price.toFixed(2),
          highPrice: CATALOG_PRICES.box100Price.toFixed(2),
          offerCount: 3,
          offers: [
            {
              "@type": "Offer",
              name: BOX50_PRODUCT.name,
              priceCurrency: "EUR",
              price: CATALOG_PRICES.box50Price.toFixed(2),
              availability: "https://schema.org/InStock",
              shippingDetails: buildShippingDetails(),
              hasMerchantReturnPolicy: buildReturnPolicy(),
            },
            {
              "@type": "Offer",
              name: `Caja de ${CATALOG_PRICES.box100Units} tequeños crudos`,
              priceCurrency: "EUR",
              price: CATALOG_PRICES.box100Price.toFixed(2),
              availability: "https://schema.org/InStock",
              shippingDetails: buildShippingDetails(),
              hasMerchantReturnPolicy: buildReturnPolicy(),
            },
            {
              "@type": "Offer",
              name: `Caja HORECA ${CATALOG_PRICES.horecaBox100Units} tequeños crudos`,
              priceCurrency: "EUR",
              price: CATALOG_PRICES.horecaBox100Price.toFixed(2),
              availability: "https://schema.org/InStock",
              shippingDetails: buildShippingDetails(),
              hasMerchantReturnPolicy: buildReturnPolicy(),
            },
          ],
        },
      },
      {
        "@type": "FAQPage",
        "@id": `${pageUrl}#faq`,
        mainEntity: page.faqs.map((faq) => ({
          "@type": "Question",
          name: faq.question,
          acceptedAnswer: {
            "@type": "Answer",
            text: faq.answer,
          },
        })),
      },
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(graph) }}
    />
  );
}
