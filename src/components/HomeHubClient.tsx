"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Banknote,
  MapPin,
  MessageCircle,
  ShoppingBag,
  Sparkles,
} from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { StickyMobileBar } from "@/components/StickyMobileBar";
import { CheckoutModal } from "@/components/CheckoutModal";
import { CashOnDeliveryNote } from "@/components/CashOnDeliveryNote";
import { ViewContentTracker } from "@/components/ViewContentTracker";
import { HomeJsonLd } from "@/components/aeo/JsonLd";
import {
  CATALOG_PRICES,
  CHECKOUT_PRODUCTS,
  PAN_DE_JAMON_PRODUCT,
  QUESO_LLANERO,
  SITE_CONFIG,
  buildWhatsAppUrl,
  formatEur,
  formatEurShort,
  type CheckoutProduct,
} from "@/config/catalog.config";

const PRODUCTS: Array<{
  key: string;
  href: string;
  title: string;
  blurb: string;
  price: string;
  image: string;
  checkoutProduct: CheckoutProduct;
  cta: string;
}> = [
  {
    key: "tequenos",
    href: "/tequenos",
    title: "Tequeños crudos",
    blurb: "Ultracongelados · freír en 6 min · cajas 50 y 100",
    price: formatEurShort(CATALOG_PRICES.box50Price),
    image: "/images/hero-platter.jpg",
    checkoutProduct: CHECKOUT_PRODUCTS.box50,
    cta: "Ver tequeños",
  },
  {
    key: "quesos",
    href: "/quesos",
    title: QUESO_LLANERO.name,
    blurb: "Fresco al vacío · 500 g o 1 kg",
    price: `desde ${formatEurShort(QUESO_LLANERO.price500g ?? 8.5)}`,
    image: "/images/queso-llanero.jpg",
    checkoutProduct: CHECKOUT_PRODUCTS.queso1kg,
    cta: "Ver queso",
  },
  {
    key: "pan",
    href: "/pan-de-jamon",
    title: PAN_DE_JAMON_PRODUCT.name,
    blurb: `${PAN_DE_JAMON_PRODUCT.lengthCm} cm · listo para servir`,
    price: formatEurShort(PAN_DE_JAMON_PRODUCT.price),
    image: "/images/pan-de-jamon.jpg",
    checkoutProduct: CHECKOUT_PRODUCTS.panDeJamon,
    cta: "Ver pan de jamón",
  },
];

/** Multi-product hub — checkout can mix every SKU. */
export function HomeHubClient() {
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<CheckoutProduct>(
    CHECKOUT_PRODUCTS.box50,
  );

  const openCheckout = (product?: CheckoutProduct) => {
    setSelectedProduct(product ?? CHECKOUT_PRODUCTS.box50);
    setIsCheckoutOpen(true);
  };

  return (
    <main className="min-h-screen bg-[#0A0E14] text-[#FFFDF5] selection:bg-[#FFB703] selection:text-black">
      <HomeJsonLd />
      <ViewContentTracker
        contentName={`${SITE_CONFIG.brandName} · Pedido combinado`}
        contentIds={[
          CHECKOUT_PRODUCTS.box50.id,
          CHECKOUT_PRODUCTS.panDeJamon.id,
          CHECKOUT_PRODUCTS.queso1kg.id,
        ]}
        value={CATALOG_PRICES.box50Price}
      />

      <Navbar
        onOpenCheckout={() => openCheckout()}
        activeProduct="home"
        ctaLabel="Pedir combinado"
        announcementExtra="Pedido combinado · tequeños, queso y pan"
      />

      <section className="relative pt-10 pb-14 md:pt-16 md:pb-20 overflow-hidden">
        <div className="absolute top-1/4 left-1/3 -translate-x-1/2 -translate-y-1/2 w-[480px] h-[480px] bg-[#FFB703]/10 rounded-full blur-[140px] pointer-events-none" />
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/[0.04] border border-[#FFB703]/30 text-[#FFB703] text-xs font-bold tracking-wider uppercase mb-5">
            <MapPin className="w-3.5 h-3.5" />
            {SITE_CONFIG.deliverySchedule}
          </div>

          <h1 className="text-4xl sm:text-5xl md:text-6xl font-black font-display tracking-tight text-[#FFFDF7] leading-[1.08] mb-4">
            Tequeños{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#FFB703] via-[#FB8500] to-[#FFD166]">
              Málaga
            </span>
          </h1>

          <p className="text-sm sm:text-base text-white/70 max-w-xl mx-auto mb-3 leading-relaxed">
            Obrador artesanal: tequeños ultracongelados, queso llanero y pan de
            jamón. Un solo reparto los sábados en Málaga capital.
          </p>

          <p className="text-xs sm:text-sm text-emerald-400 font-semibold mb-8 flex flex-wrap items-center justify-center gap-x-2 gap-y-1">
            <Banknote className="w-4 h-4 shrink-0" />
            <span>{SITE_CONFIG.paymentMethodShort}</span>
            <span className="text-white/30">·</span>
            <span>{SITE_CONFIG.deliveryFeeNote}</span>
          </p>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3 mb-10">
            <button
              type="button"
              onClick={() => openCheckout()}
              className="inline-flex items-center justify-center gap-2 bg-gradient-to-r from-[#FFB703] to-[#FB8500] text-black font-extrabold text-sm px-7 py-3.5 rounded-xl shadow-[0_10px_35px_rgba(255,183,3,0.3)] cursor-pointer active:scale-[0.98]"
            >
              <ShoppingBag className="w-4 h-4" />
              Pedir varios productos
              <ArrowRight className="w-4 h-4" />
            </button>
            <a
              href={buildWhatsAppUrl(
                "Hola, quiero hacer un pedido combinado (tequeños / queso / pan) para el sábado en Málaga capital",
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl bg-white/[0.04] border border-white/10 text-white font-semibold text-sm"
            >
              <MessageCircle className="w-4 h-4 text-emerald-400" />
              WhatsApp
            </a>
          </div>
        </div>
      </section>

      <section className="pb-20 border-t border-white/5">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pt-12">
          <div className="text-center mb-8">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#10151E] border border-white/10 text-[#FFB703] text-xs font-bold uppercase tracking-wider mb-3">
              <Sparkles className="w-3.5 h-3.5 fill-[#FFB703]" />
              Elige producto o combina
            </div>
            <h2 className="text-2xl sm:text-3xl font-black font-display text-[#FFFDF7]">
              Tres landings · un solo reparto
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-5">
            {PRODUCTS.map((item) => (
              <article
                key={item.key}
                className="rounded-3xl bg-[#10151E] border border-white/10 overflow-hidden flex flex-col"
              >
                <div className="relative aspect-[4/3] bg-[#080B10]">
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover"
                  />
                </div>
                <div className="p-5 flex flex-col flex-1">
                  <h3 className="text-lg font-black font-display text-white mb-1">
                    {item.title}
                  </h3>
                  <p className="text-xs text-white/60 mb-3 flex-1">{item.blurb}</p>
                  <p className="text-2xl font-black text-[#FFB703] font-display mb-3">
                    {item.price}
                  </p>
                  <CashOnDeliveryNote variant="badge" className="mb-4 w-fit" />
                  <div className="flex flex-col gap-2 mt-auto">
                    <Link
                      href={item.href}
                      className="w-full text-center py-3 rounded-xl bg-[#FFB703] hover:bg-[#FB8500] text-black font-extrabold text-xs uppercase tracking-wider transition-colors"
                    >
                      {item.cta}
                    </Link>
                    <button
                      type="button"
                      onClick={() => openCheckout(item.checkoutProduct)}
                      className="w-full py-2.5 rounded-xl border border-white/15 text-white/80 hover:border-[#FFB703] hover:text-[#FFB703] font-bold text-xs uppercase tracking-wider cursor-pointer transition-colors"
                    >
                      Añadir al pedido combinado
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>

          <p className="text-[11px] text-white/40 text-center mt-8">
            Landings dedicadas evitan confusión. El checkout de inicio permite
            mezclar todo en el mismo sábado · {SITE_CONFIG.paymentMethod}
          </p>
        </div>
      </section>

      <Footer />

      <StickyMobileBar
        onOpenCheckout={() => openCheckout()}
        titleLabel="Pedido combinado"
        priceLabel={formatEur(CATALOG_PRICES.box50Price)}
        unitLabel="desde"
        ctaLabel="Pedir"
        whatsappText="Hola, quiero un pedido combinado para el sábado en Málaga capital"
      />

      <CheckoutModal
        isOpen={isCheckoutOpen}
        onClose={() => setIsCheckoutOpen(false)}
        product={selectedProduct}
        catalog="all"
      />
    </main>
  );
}
