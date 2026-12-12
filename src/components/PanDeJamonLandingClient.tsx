"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Check,
  ChevronDown,
  Clock,
  Flame,
  MapPin,
  MessageCircle,
  ShieldCheck,
  Sparkles,
  Truck,
  UtensilsCrossed,
} from "lucide-react";
import {
  CHECKOUT_PRODUCTS,
  type CheckoutProduct,
  PAN_DE_JAMON_PRODUCT,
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

const PAN_FAQS = [
  {
    q: "¿Cuánto mide, pesa y para cuántas personas rinde el Pan de Jamón?",
    a: `Cada pan de jamón mide ${PAN_DE_JAMON_PRODUCT.lengthCm} cm de largo, pesa aproximadamente 1 kg y rinde de 8 a 10 raciones generosas como entrante o acompañamiento en reuniones y cenas.`,
  },
  {
    q: "¿Qué ingredientes lleva el relleno?",
    a: "Elaborado con masa artesanal suave ligeramente dulce, relleno generoso de jamón ahumado, tocineta ahumada, pasas y aceitunas verdes rellenas de pimiento, pincelado y horneado hasta lograr un dorado uniforme.",
  },
  {
    q: "¿Cómo se entrega y cómo se conserva?",
    a: `Horneamos bajo pedido para ${SITE_CONFIG.deliverySchedule.toLowerCase()}. Se entrega listo para consumir; si prefieres tomarlo tibio, basta con 5–8 minutos en horno a 160 °C. También admite congelación en porciones hasta 2 meses.`,
  },
  {
    q: "¿Puedo combinarlo con una caja de tequeños o queso llanero?",
    a: "Sí. Al hacer tu pedido para el reparto del sábado en Málaga capital puedes añadir tequeños o queso llanero en el mismo envío sin coste adicional de gestión.",
  },
  {
    q: "¿Cómo se paga el Pan de Jamón?",
    a: `${SITE_CONFIG.paymentMethod}. No cobramos por adelantado: pagas en mano cuando llega el reparto del sábado.`,
  },
];

export function PanDeJamonLandingClient() {
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<CheckoutProduct>(
    CHECKOUT_PRODUCTS.panDeJamon,
  );

  const openCheckoutWith = (product: CheckoutProduct) => {
    setSelectedProduct(product);
    setIsCheckoutOpen(true);
  };

  return (
    <main className="min-h-screen bg-[#0A0E14] text-[#FFFDF5] selection:bg-[#FFB703] selection:text-black">
      <ViewContentTracker
        contentName={PAN_DE_JAMON_PRODUCT.name}
        contentIds={[CHECKOUT_PRODUCTS.panDeJamon.id]}
        value={PAN_DE_JAMON_PRODUCT.price}
      />
      {/* Announcement Bar */}
      <div className="bg-gradient-to-r from-[#FFB703] via-[#FB8500] to-[#E63946] text-black font-semibold text-xs py-1.5 px-4 text-center">
        <span className="inline-flex items-center gap-1.5 font-bold tracking-tight">
          <Sparkles className="w-3.5 h-3.5 fill-black shrink-0" />
          {SITE_CONFIG.deliverySchedule} •{" "}
          <strong>
            {PAN_DE_JAMON_PRODUCT.name} por{" "}
            {formatEurShort(PAN_DE_JAMON_PRODUCT.price)}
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
                Panadería & Obrador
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
              href="/quesos"
              className="hidden md:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold text-white/80 hover:text-[#FFB703] bg-white/[0.04] border border-white/10 transition-colors"
            >
              Queso Llanero
            </Link>
            <a
              href={buildWhatsAppUrl(
                `Hola, quiero pedir un ${PAN_DE_JAMON_PRODUCT.name} (${formatEurShort(PAN_DE_JAMON_PRODUCT.price)}) para entrega el sábado en Málaga capital`,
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
              onClick={() => openCheckoutWith(CHECKOUT_PRODUCTS.panDeJamon)}
              className="flex items-center gap-2 bg-[#FFB703] hover:bg-[#FB8500] text-black font-extrabold text-xs sm:text-sm px-4 py-2 rounded-xl transition-all cursor-pointer"
            >
              <span>
                Pedir Pan - {formatEurShort(PAN_DE_JAMON_PRODUCT.price)}
              </span>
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
            Horneado bajo pedido · Entrega los sábados en Málaga capital
          </div>

          <h1 className="text-3xl sm:text-5xl md:text-6xl font-black font-display tracking-tight text-[#FFFDF7] leading-[1.1] mb-5">
            Pan de Jamón Artesanal <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#FFB703] via-[#FB8500] to-[#FFD166]">
              en Málaga Capital.
            </span>
          </h1>

          <p className="text-sm sm:text-lg text-white/70 max-w-2xl mx-auto leading-relaxed mb-8">
            Receta tradicional venezolana recién horneada en nuestro obrador:
            masa suave y esponjosa con relleno abundante de jamón ahumado,
            tocineta, pasas y aceitunas rellenas. Pieza de {PAN_DE_JAMON_PRODUCT.lengthCm} cm (~1 kg) por{" "}
            <strong className="text-[#FFB703]">
              {formatEur(PAN_DE_JAMON_PRODUCT.price, 0)}
            </strong>
            .
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-3.5 mb-10">
            <button
              type="button"
              onClick={() => openCheckoutWith(CHECKOUT_PRODUCTS.panDeJamon)}
              className="w-full sm:w-auto flex items-center justify-center gap-2 bg-gradient-to-r from-[#FFB703] to-[#FB8500] hover:from-[#FB8500] hover:to-[#FFB703] text-black font-extrabold text-sm sm:text-base px-7 py-4 rounded-xl shadow-[0_10px_35px_rgba(255,183,3,0.3)] transition-all cursor-pointer"
            >
              <span>
                Pedir Pan de Jamón -{" "}
                {formatEurShort(PAN_DE_JAMON_PRODUCT.price)}
              </span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <a
              href={buildWhatsAppUrl(
                `Hola, quiero encargar un ${PAN_DE_JAMON_PRODUCT.name} (${formatEurShort(PAN_DE_JAMON_PRODUCT.price)}) para el sábado en Málaga capital`,
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto flex items-center justify-center gap-2 px-6 py-4 rounded-xl bg-[#10151E] hover:bg-white/[0.08] text-white font-bold text-sm border border-white/15 transition-colors"
            >
              <MessageCircle className="w-4 h-4 text-emerald-400" />
              <span>Encargar por WhatsApp</span>
            </a>
          </div>

          {/* Feature Pills */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 max-w-3xl mx-auto text-xs text-white/80">
            <div className="flex items-center justify-center gap-2 bg-[#10151E] px-3 py-3 rounded-xl border border-white/10">
              <UtensilsCrossed className="w-4 h-4 text-[#FFB703] shrink-0" />
              <span>Pieza de {PAN_DE_JAMON_PRODUCT.lengthCm} cm (~1 kg)</span>
            </div>
            <div className="flex items-center justify-center gap-2 bg-[#10151E] px-3 py-3 rounded-xl border border-white/10">
              <Flame className="w-4 h-4 text-[#FFB703] shrink-0" />
              <span>Horneado al momento</span>
            </div>
            <div className="flex items-center justify-center gap-2 bg-[#10151E] px-3 py-3 rounded-xl border border-white/10">
              <Truck className="w-4 h-4 text-emerald-400 shrink-0" />
              <span>Reparto en Málaga</span>
            </div>
            <div className="flex items-center justify-center gap-2 bg-[#10151E] px-3 py-3 rounded-xl border border-white/10">
              <Clock className="w-4 h-4 text-[#FFB703] shrink-0" />
              <span>Entregas los sábados</span>
            </div>
          </div>

          {/* Product Photo Showcase */}
          <div className="mt-10 max-w-3xl mx-auto relative aspect-[4/3] sm:aspect-[16/10] rounded-3xl overflow-hidden border border-white/10 shadow-[0_25px_70px_rgba(0,0,0,0.65)]">
            <Image
              src="/images/pan-de-jamon.jpg"
              alt="Pan de jamón venezolano artesanal recién horneado con jamón ahumado, tocineta, pasas y aceitunas"
              fill
              sizes="(max-width: 768px) 100vw, 768px"
              className="object-cover"
              priority
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-transparent pointer-events-none" />
            <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between text-xs text-white">
              <span className="bg-[#080B10]/80 backdrop-blur-md px-3 py-1.5 rounded-xl border border-white/10 font-semibold">
                {PAN_DE_JAMON_PRODUCT.name} · {PAN_DE_JAMON_PRODUCT.lengthCm} cm (~1 kg · 8–10 raciones)
              </span>
              <span className="hidden sm:inline-flex bg-[#FFB703] text-black px-3 py-1.5 rounded-xl font-extrabold">
                {formatEurShort(PAN_DE_JAMON_PRODUCT.price)}
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Main Offer & Cross-Sell */}
      <section className="py-16 bg-[#0A0E15] border-t border-white/[0.06]">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-5 items-stretch">
            {/* Pan de Jamón — Primary */}
            <div className="rounded-3xl bg-gradient-to-b from-[#18202D] via-[#121722] to-[#0E131B] border-2 border-[#FFB703] p-6 sm:p-7 flex flex-col shadow-[0_20px_60px_rgba(255,183,3,0.16)]">
              <span className="text-xs uppercase tracking-wider font-bold text-[#FFB703] mb-2">
                Receta Tradicional · {PAN_DE_JAMON_PRODUCT.lengthCm} cm (~1 kg)
              </span>
              <h2 className="text-2xl font-black font-display text-white mb-2">
                {PAN_DE_JAMON_PRODUCT.name}
              </h2>
              <p className="text-xs sm:text-sm text-white/70 mb-5">
                8–10 raciones. Jamón ahumado, tocineta, pasas y aceitunas
                rellenas envueltos en masa tierna horneada.
              </p>
              <div className="text-4xl font-black text-[#FFB703] font-display mb-5">
                {formatEur(PAN_DE_JAMON_PRODUCT.price, 0)}
              </div>
              <ul className="space-y-2 text-xs text-white/85 mb-6 flex-1">
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-[#FFB703] shrink-0" />
                  <span>Jamón ahumado y tocineta en cada corte</span>
                </li>
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-[#FFB703] shrink-0" />
                  <span>Pasas dulces y aceitunas rellenas de pimiento</span>
                </li>
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-[#FFB703] shrink-0" />
                  <span>Horneado fresco para entrega el sábado</span>
                </li>
                <CashOnDeliveryNote className="text-white/85" />
              </ul>
              <button
                type="button"
                onClick={() => openCheckoutWith(CHECKOUT_PRODUCTS.panDeJamon)}
                className="w-full py-3.5 rounded-xl bg-[#FFB703] hover:bg-[#FB8500] text-black font-extrabold text-xs uppercase tracking-wider cursor-pointer transition-colors"
              >
                Registrar Pedido -{" "}
                {formatEurShort(PAN_DE_JAMON_PRODUCT.price)}
              </button>
            </div>

            {/* Cross-sell Tequeños */}
            <div className="rounded-3xl bg-[#121722] border border-white/10 p-6 sm:p-7 flex flex-col">
              <span className="text-xs uppercase tracking-wider font-bold text-emerald-400 mb-2">
                Completa la mesa
              </span>
              <h2 className="text-2xl font-black font-display text-white mb-2">
                {CHECKOUT_PRODUCTS.box50.name}
              </h2>
              <p className="text-xs sm:text-sm text-white/70 mb-5">
                Aprovecha el mismo reparto del sábado en Málaga capital y añade
                50 tequeños artesanales de queso blanco llanero.
              </p>
              <div className="text-4xl font-black text-white font-display mb-5">
                {formatEur(CHECKOUT_PRODUCTS.box50.price, 0)}
              </div>
              <ul className="space-y-2 text-xs text-white/85 mb-6 flex-1">
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>50 tequeños crudos (1,25 kg)</span>
                </li>
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>Salsa tártara artesana incluida</span>
                </li>
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>Listos en 6 minutos</span>
                </li>
                <CashOnDeliveryNote className="text-white/85" />
              </ul>
              <Link
                href="/tequenos"
                className="w-full py-3.5 rounded-xl border-2 border-[#FFB703] text-[#FFB703] hover:bg-[#FFB703]/10 font-extrabold text-xs uppercase tracking-wider cursor-pointer transition-colors text-center block"
              >
                Ver landing de tequeños
              </Link>
            </div>

            {/* Cross-sell Queso Llanero */}
            <div className="rounded-3xl bg-[#10151E] border border-white/10 p-6 sm:p-7 flex flex-col">
              <span className="text-xs uppercase tracking-wider font-bold text-white/60 mb-2">
                Añade queso fresco
              </span>
              <h2 className="text-2xl font-black font-display text-white mb-2">
                {QUESO_LLANERO.name} (1 kg)
              </h2>
              <p className="text-xs sm:text-sm text-white/70 mb-5">
                Queso blanco prensado de pasta firme y sabor lácteo intenso,
                envasado al vacío para arepas y cachapas.
              </p>
              <div className="text-4xl font-black text-white font-display mb-5">
                {formatEur(QUESO_LLANERO.pricePerKg, 0)}
              </div>
              <ul className="space-y-2 text-xs text-white/85 mb-6 flex-1">
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-[#FFB703] shrink-0" />
                  <span>Bloque de 1 kg al vacío</span>
                </li>
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-[#FFB703] shrink-0" />
                  <span>No se escurre al freír o planchar</span>
                </li>
                <CashOnDeliveryNote className="text-white/85" />
              </ul>
              <Link
                href="/quesos"
                className="w-full py-3.5 rounded-xl bg-white/10 hover:bg-white/20 text-white font-extrabold text-xs uppercase tracking-wider cursor-pointer transition-colors text-center block"
              >
                Ver landing de queso llanero
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Serving & Storage Guide */}
      <section className="py-16 border-t border-white/[0.06]">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <h2 className="text-2xl sm:text-3xl font-black font-display text-[#FFFDF7] mb-3">
              Listo para cortar o recalentar en minutos
            </h2>
            <p className="text-xs sm:text-base text-white/65">
              Horneado en nuestro obrador para que conserve la miga tierna y el
              relleno jugoso hasta el momento de servir.
            </p>
          </div>

          <div className="grid sm:grid-cols-3 gap-5">
            <div className="rounded-2xl bg-[#10151E] border border-white/10 p-6">
              <div className="text-xs font-bold uppercase tracking-wider text-[#FFB703] mb-2">
                1. A temperatura ambiente
              </div>
              <h3 className="text-lg font-bold text-white mb-2">
                Corte limpio y directo
              </h3>
              <p className="text-xs text-white/65 leading-relaxed">
                Llega horneado y listo para rebanar en rodajas de 2–3 cm con
                cuchillo de sierra.
              </p>
            </div>

            <div className="rounded-2xl bg-[#10151E] border border-white/10 p-6">
              <div className="text-xs font-bold uppercase tracking-wider text-[#FFB703] mb-2">
                2. Golpe de horno opcional
              </div>
              <h3 className="text-lg font-bold text-white mb-2">
                5–8 min a 160 °C
              </h3>
              <p className="text-xs text-white/65 leading-relaxed">
                Si quieres servirlo tibio y con la corteza crujiente, caliéntalo
                envuelto ligeramente en papel aluminio.
              </p>
            </div>

            <div className="rounded-2xl bg-[#10151E] border border-white/10 p-6">
              <div className="text-xs font-bold uppercase tracking-wider text-emerald-400 mb-2">
                3. Conservación
              </div>
              <h3 className="text-lg font-bold text-white mb-2">
                Nevera o congelador
              </h3>
              <p className="text-xs text-white/65 leading-relaxed">
                Aguanta 3–4 días bien cerrado en nevera o hasta 2 meses
                congelado en rebanadas.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-16 bg-[#0A0E15] border-t border-white/[0.06]">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/[0.04] border border-white/10 text-[#FFB703] text-xs font-bold uppercase tracking-wider mb-3">
              <ShieldCheck className="w-3.5 h-3.5" />
              Preguntas Frecuentes
            </div>
            <h2 className="text-2xl sm:text-3xl font-black font-display text-[#FFFDF7]">
              Dudas sobre el Pan de Jamón
            </h2>
          </div>

          <div className="space-y-3">
            {PAN_FAQS.map((item) => (
              <details
                key={item.q}
                className="group rounded-2xl bg-[#10151E] border border-white/10 px-5 py-4"
              >
                <summary className="flex items-center justify-between gap-4 cursor-pointer list-none font-bold text-sm text-white">
                  <span>{item.q}</span>
                  <ChevronDown className="w-4 h-4 text-[#FFB703] shrink-0 transition-transform group-open:rotate-180" />
                </summary>
                <p className="mt-3 text-xs sm:text-sm text-white/70 leading-relaxed">
                  {item.a}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <Footer />

      <StickyMobileBar
        onOpenCheckout={() => openCheckoutWith(CHECKOUT_PRODUCTS.panDeJamon)}
        titleLabel="Pan de Jamón"
        priceLabel={formatEur(PAN_DE_JAMON_PRODUCT.price)}
        unitLabel="pieza"
        ctaLabel={`Pedir - ${formatEurShort(PAN_DE_JAMON_PRODUCT.price)}`}
        whatsappText={`Hola, quiero pedir un ${PAN_DE_JAMON_PRODUCT.name} (${formatEurShort(PAN_DE_JAMON_PRODUCT.price)}) para entrega el sábado en Málaga capital`}
      />

      <CheckoutModal
        isOpen={isCheckoutOpen}
        onClose={() => setIsCheckoutOpen(false)}
        product={selectedProduct}
        catalog="panDeJamon"
      />
    </main>
  );
}
