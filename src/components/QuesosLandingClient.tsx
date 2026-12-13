"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Check,
  Clock,
  Flame,
  MapPin,
  MessageCircle,
  ShieldCheck,
  Sparkles,
  Truck,
} from "lucide-react";
import {
  CHECKOUT_PRODUCTS,
  type CheckoutProduct,
  QUESO_LLANERO,
  SITE_CONFIG,
  buildWhatsAppUrl,
  formatEur,
  formatEurShort,
} from "@/config/catalog.config";
import { CheckoutModal } from "@/components/CheckoutModal";
import { CashOnDeliveryNote } from "@/components/CashOnDeliveryNote";
import { Footer } from "@/components/Footer";
import { ViewContentTracker } from "@/components/ViewContentTracker";
import { StickyMobileBar } from "@/components/StickyMobileBar";

export function QuesosLandingClient() {
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<CheckoutProduct>(
    CHECKOUT_PRODUCTS.queso1kg,
  );

  const openCheckoutWith = (product: CheckoutProduct) => {
    setSelectedProduct(product);
    setIsCheckoutOpen(true);
  };

  return (
    <main className="min-h-screen bg-[#0A0E14] text-[#FFFDF5] selection:bg-[#FFB703] selection:text-black">
      <ViewContentTracker
        contentName={QUESO_LLANERO.name}
        contentIds={[
          CHECKOUT_PRODUCTS.queso1kg.id,
          CHECKOUT_PRODUCTS.queso500g.id,
        ]}
        value={QUESO_LLANERO.pricePerKg}
      />
      {/* Announcement Bar */}
      <div className="bg-gradient-to-r from-[#FFB703] via-[#FB8500] to-[#E63946] text-black font-semibold text-xs py-1.5 px-4 text-center">
        <span className="inline-flex items-center gap-1.5 font-bold tracking-tight">
          <Sparkles className="w-3.5 h-3.5 fill-black shrink-0" />
          {SITE_CONFIG.deliverySchedule} •{" "}
          <strong>
            {QUESO_LLANERO.name} desde{" "}
            {formatEurShort(QUESO_LLANERO.price500g ?? 8.5)}
          </strong>
        </span>
      </div>

      {/* Header */}
      <header className="sticky top-0 z-40 w-full backdrop-blur-xl bg-[#080B10]/85 border-b border-white/[0.08]">
        <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2.5 group">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#FFB703] via-[#FB8500] to-[#D97706] flex items-center justify-center font-black text-black text-sm">
              {SITE_CONFIG.brandShort}
            </div>
            <div className="flex flex-col">
              <span className="font-extrabold text-base tracking-tight font-display text-[#FFFDF7]">
                Tequeños <span className="text-[#FFB703]">Málaga</span>
              </span>
              <span className="text-[9px] text-white/50 uppercase tracking-widest -mt-1 font-semibold">
                Quesos & Obrador
              </span>
            </div>
          </Link>

          <div className="flex items-center gap-2.5">
            <Link
              href="/tequenos"
              className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold text-white/80 hover:text-[#FFB703] bg-white/[0.04] border border-white/10 transition-colors"
            >
              Ver Tequeños
            </Link>
            <Link
              href="/pan-de-jamon"
              className="hidden md:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold text-white/80 hover:text-[#FFB703] bg-white/[0.04] border border-white/10 transition-colors"
            >
              Pan de Jamón
            </Link>
            <a
              href={buildWhatsAppUrl(
                `Hola, quiero pedir ${QUESO_LLANERO.name} para entrega el sábado en Málaga capital`,
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold text-emerald-400 bg-emerald-950/60 border border-emerald-500/20 hover:bg-emerald-900/60 transition-colors"
            >
              <MessageCircle className="w-3.5 h-3.5" />
              WhatsApp
            </a>
            <button
              type="button"
              onClick={() => openCheckoutWith(CHECKOUT_PRODUCTS.queso1kg)}
              className="flex items-center gap-2 bg-[#FFB703] hover:bg-[#FB8500] text-black font-extrabold text-xs sm:text-sm px-4 py-2 rounded-xl transition-all cursor-pointer"
            >
              <span>Pedir Queso - {formatEurShort(QUESO_LLANERO.pricePerKg)}</span>
            </button>
          </div>
        </nav>
      </header>

      {/* Hero */}
      <section className="relative pt-12 pb-16 md:pt-20 md:pb-24 overflow-hidden">
        <div className="absolute top-1/4 left-1/3 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-[#FFB703]/10 rounded-full blur-[140px] pointer-events-none" />

        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/[0.04] border border-[#FFB703]/30 text-[#FFB703] text-xs font-bold tracking-wider uppercase mb-5">
            <MapPin className="w-3.5 h-3.5" />
            Entrega exclusiva los sábados en Málaga capital
          </div>

          <h1 className="text-3xl sm:text-5xl md:text-6xl font-black font-display tracking-tight text-[#FFFDF7] leading-[1.1] mb-5">
            Queso Llanero Fresco <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#FFB703] via-[#FB8500] to-[#FFD166]">
              en Málaga Capital.
            </span>
          </h1>

          <p className="text-sm sm:text-lg text-white/70 max-w-2xl mx-auto leading-relaxed mb-8">
            {QUESO_LLANERO.description} El mismo queso blanco prensado de pasta
            firme que usamos en nuestro obrador para arepas, cachapas, tequeños
            y rallado.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-3.5 mb-10">
            <button
              type="button"
              onClick={() => openCheckoutWith(CHECKOUT_PRODUCTS.queso1kg)}
              className="w-full sm:w-auto flex items-center justify-center gap-2 bg-gradient-to-r from-[#FFB703] to-[#FB8500] hover:from-[#FB8500] hover:to-[#FFB703] text-black font-extrabold text-sm sm:text-base px-7 py-4 rounded-xl shadow-[0_10px_35px_rgba(255,183,3,0.3)] transition-all cursor-pointer"
            >
              <span>
                Pedir 1 kg - {formatEurShort(QUESO_LLANERO.pricePerKg)}
              </span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <button
              type="button"
              onClick={() => openCheckoutWith(CHECKOUT_PRODUCTS.queso500g)}
              className="w-full sm:w-auto flex items-center justify-center gap-2 px-6 py-4 rounded-xl bg-[#10151E] hover:bg-white/[0.08] text-white font-bold text-sm border border-white/15 transition-colors cursor-pointer"
            >
              <span>
                Pedir 500 g - {formatEur(QUESO_LLANERO.price500g ?? 8.5)}
              </span>
            </button>
          </div>

          {/* Feature Pills */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 max-w-3xl mx-auto text-xs text-white/80">
            <div className="flex items-center justify-center gap-2 bg-[#10151E] px-3 py-3 rounded-xl border border-white/10">
              <Flame className="w-4 h-4 text-[#FFB703] shrink-0" />
              <span>No se escurre al freír</span>
            </div>
            <div className="flex items-center justify-center gap-2 bg-[#10151E] px-3 py-3 rounded-xl border border-white/10">
              <ShieldCheck className="w-4 h-4 text-[#FFB703] shrink-0" />
              <span>Envasado al vacío</span>
            </div>
            <div className="flex items-center justify-center gap-2 bg-[#10151E] px-3 py-3 rounded-xl border border-white/10">
              <Truck className="w-4 h-4 text-emerald-400 shrink-0" />
              <span>Reparto en frío</span>
            </div>
            <div className="flex items-center justify-center gap-2 bg-[#10151E] px-3 py-3 rounded-xl border border-white/10">
              <Clock className="w-4 h-4 text-[#FFB703] shrink-0" />
              <span>Solo sábados</span>
            </div>
          </div>

          {/* Product Photo Showcase */}
          <div className="mt-10 max-w-3xl mx-auto relative aspect-[16/9] rounded-3xl overflow-hidden border border-white/10 shadow-[0_25px_70px_rgba(0,0,0,0.65)]">
            <Image
              src="/images/queso-llanero.jpg"
              alt="Queso llanero blanco prensado artesanal cortado sobre pizarra"
              fill
              sizes="(max-width: 768px) 100vw, 768px"
              className="object-cover"
              priority
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-transparent pointer-events-none" />
            <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between text-xs text-white">
              <span className="bg-[#080B10]/80 backdrop-blur-md px-3 py-1.5 rounded-xl border border-white/10 font-semibold">
                Queso Llanero Duro · Envasado al vacío (1 kg y 500 g)
              </span>
              <span className="hidden sm:inline-flex bg-[#FFB703] text-black px-3 py-1.5 rounded-xl font-extrabold">
                Desde {formatEur(QUESO_LLANERO.price500g ?? 8.5)}
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Formats & Cross-Sell */}
      <section className="py-16 bg-[#0A0E15] border-t border-white/[0.06]">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-5 items-stretch">
            {/* 1 kg */}
            <div className="rounded-3xl bg-gradient-to-b from-[#18202D] via-[#121722] to-[#0E131B] border-2 border-[#FFB703] p-6 sm:p-7 flex flex-col">
              <span className="text-xs uppercase tracking-wider font-bold text-[#FFB703] mb-2">
                Formato Familiar · 1 kg
              </span>
              <h2 className="text-2xl font-black font-display text-white mb-2">
                {QUESO_LLANERO.name} (1 kg)
              </h2>
              <p className="text-xs sm:text-sm text-white/70 mb-5">
                {QUESO_LLANERO.meltProfile}. Ideal para{" "}
                {QUESO_LLANERO.bestFor.toLowerCase()}.
              </p>
              <div className="text-4xl font-black text-[#FFB703] font-display mb-5">
                {formatEur(QUESO_LLANERO.pricePerKg, 0)}
              </div>
              <ul className="space-y-2 text-xs text-white/85 mb-6 flex-1">
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-[#FFB703] shrink-0" />
                  <span>Bloque fresco de 1 kg al vacío</span>
                </li>
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-[#FFB703] shrink-0" />
                  <span>Sal tradicional equilibrada</span>
                </li>
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-[#FFB703] shrink-0" />
                  <span>Entrega el sábado en Málaga capital</span>
                </li>
                <CashOnDeliveryNote className="text-white/85" />
              </ul>
              <button
                type="button"
                onClick={() => openCheckoutWith(CHECKOUT_PRODUCTS.queso1kg)}
                className="w-full py-3.5 rounded-xl bg-[#FFB703] hover:bg-[#FB8500] text-black font-extrabold text-xs uppercase tracking-wider cursor-pointer transition-colors"
              >
                Registrar Pedido 1 kg
              </button>
            </div>

            {/* 500 g */}
            <div className="rounded-3xl bg-[#121722] border border-white/10 p-6 sm:p-7 flex flex-col">
              <span className="text-xs uppercase tracking-wider font-bold text-white/60 mb-2">
                Formato Prueba · 500 g
              </span>
              <h2 className="text-2xl font-black font-display text-white mb-2">
                {QUESO_LLANERO.name} (500 g)
              </h2>
              <p className="text-xs sm:text-sm text-white/70 mb-5">
                Mismo queso blanco prensado de pasta firme en formato medio
                kilo para desayunos y arepas de fin de semana.
              </p>
              <div className="text-4xl font-black text-white font-display mb-5">
                {formatEur(QUESO_LLANERO.price500g ?? 8.5)}
              </div>
              <ul className="space-y-2 text-xs text-white/85 mb-6 flex-1">
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-[#FFB703] shrink-0" />
                  <span>Cuña de 500 g envasada al vacío</span>
                </li>
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-[#FFB703] shrink-0" />
                  <span>Funde firme sin aguarse</span>
                </li>
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-[#FFB703] shrink-0" />
                  <span>Entrega el sábado en Málaga capital</span>
                </li>
                <CashOnDeliveryNote className="text-white/85" />
              </ul>
              <button
                type="button"
                onClick={() => openCheckoutWith(CHECKOUT_PRODUCTS.queso500g)}
                className="w-full py-3.5 rounded-xl border-2 border-[#FFB703] text-[#FFB703] hover:bg-[#FFB703]/10 font-extrabold text-xs uppercase tracking-wider cursor-pointer transition-colors"
              >
                Registrar Pedido 500 g
              </button>
            </div>

            {/* Cross-sell Tequeños */}
            <div className="rounded-3xl bg-[#10151E] border border-white/10 p-6 sm:p-7 flex flex-col">
              <span className="text-xs uppercase tracking-wider font-bold text-emerald-400 mb-2">
                Completa el sábado
              </span>
              <h2 className="text-2xl font-black font-display text-white mb-2">
                {CHECKOUT_PRODUCTS.box50.name}
              </h2>
              <p className="text-xs sm:text-sm text-white/70 mb-5">
                Aprovecha el mismo reparto del sábado en Málaga capital y añade
                50 tequeños hechos con este mismo queso.
              </p>
              <div className="text-4xl font-black text-white font-display mb-5">
                {formatEur(CHECKOUT_PRODUCTS.box50.price)}
              </div>
              <ul className="space-y-2 text-xs text-white/85 mb-6 flex-1">
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>50 tequeños crudos (1,25 kg)</span>
                </li>
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>Congelados, listos para freír</span>
                </li>
                <CashOnDeliveryNote className="text-white/85" />
              </ul>
              <Link
                href="/tequenos"
                className="w-full py-3.5 rounded-xl bg-white/10 hover:bg-white/20 text-white font-extrabold text-xs uppercase tracking-wider cursor-pointer transition-colors text-center block"
              >
                Ver landing de tequeños
              </Link>
            </div>
          </div>
        </div>
      </section>

      <Footer />

      <StickyMobileBar
        onOpenCheckout={() => openCheckoutWith(CHECKOUT_PRODUCTS.queso1kg)}
        titleLabel="Queso Llanero"
        priceLabel={formatEur(QUESO_LLANERO.pricePerKg, 0)}
        unitLabel="/kg"
        ctaLabel={`Pedir - ${formatEurShort(QUESO_LLANERO.pricePerKg)}`}
        whatsappText={`Hola, quiero pedir ${QUESO_LLANERO.name} para entrega el sábado en Málaga capital`}
      />

      <CheckoutModal
        isOpen={isCheckoutOpen}
        onClose={() => setIsCheckoutOpen(false)}
        product={selectedProduct}
        catalog="quesos"
      />
    </main>
  );
}
