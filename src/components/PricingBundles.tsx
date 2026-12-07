"use client";

import React from "react";
import {
  Sparkles,
  Check,
  ArrowRight,
  Truck,
  Gift,
  ShieldCheck,
  MessageCircle,
} from "lucide-react";
import {
  BOX50_PRODUCT,
  BOX50_UNIT_PRICE,
  BOX100_PRODUCT,
  BOX100_UNIT_PRICE,
  CATALOG_PRICES,
  QUESO_LLANERO,
  SITE_CONFIG,
  buildWhatsAppUrl,
  formatEur,
  formatEurShort,
} from "@/config/catalog.config";

interface PricingBundlesProps {
  onOpenCheckout: () => void;
}

export const PricingBundles: React.FC<PricingBundlesProps> = ({
  onOpenCheckout,
}) => {
  const queso1kgWhatsApp = buildWhatsAppUrl(
    `Hola, quiero pedir 1 kg de ${QUESO_LLANERO.name} a ${formatEurShort(QUESO_LLANERO.pricePerKg)}/kg`,
  );
  const queso500WhatsApp = buildWhatsAppUrl(
    `Hola, quiero pedir 500 g de ${QUESO_LLANERO.name} a ${formatEurShort(QUESO_LLANERO.price500g ?? 0)}`,
  );
  const box100WhatsApp = buildWhatsAppUrl(
    `Hola, quiero pedir la ${BOX100_PRODUCT.name} por ${formatEurShort(CATALOG_PRICES.box100Price)}`,
  );

  return (
    <section
      id="precios"
      className="scroll-mt-28 py-20 bg-[#0A0E15] border-t border-white/[0.06] relative"
    >
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#10151E] border border-white/10 text-[#FFB703] text-xs font-bold uppercase tracking-wider mb-3">
            <Sparkles className="w-3.5 h-3.5 fill-[#FFB703]" />
            Precios Públicos de Obrador
          </div>
          <h2 className="text-2xl sm:text-4xl md:text-5xl font-black font-display text-[#FFFDF7] mb-3">
            Packs de tequeños y queso llanero
          </h2>
          <p className="text-xs sm:text-base text-white/60">
            Estructura clara al público: cajas de tequeños de queso y queso
            llanero por kilo. Envío refrigerado en {SITE_CONFIG.region}.
          </p>
        </div>

        {/* Tequeños packs */}
        <div className="mb-14">
          <h3 className="text-sm font-bold uppercase tracking-wider text-[#FFB703] mb-5 text-center sm:text-left">
            Packs de tequeños (queso blanco)
          </h3>

          <div className="grid md:grid-cols-2 gap-5 items-stretch">
            {/* Pack 50 — primary */}
            <div className="rounded-3xl bg-gradient-to-b from-[#18202D] via-[#121722] to-[#0E131B] border-2 border-[#FFB703] p-6 sm:p-8 shadow-[0_20px_60px_rgba(255,183,3,0.18)] relative flex flex-col">
              <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-gradient-to-r from-[#FFB703] to-[#FB8500] text-black font-extrabold text-[11px] uppercase tracking-wider px-4 py-1 rounded-full shadow-lg flex items-center gap-1.5 whitespace-nowrap">
                <Sparkles className="w-3.5 h-3.5 fill-black" />
                Más pedida
              </div>

              <div className="flex justify-between items-center mb-3 mt-2">
                <span className="text-xs uppercase tracking-wider font-bold text-[#FFB703]">
                  {CATALOG_PRICES.box50Units} unidades
                </span>
                <span className="text-xs text-emerald-400 bg-emerald-950/80 border border-emerald-500/30 px-2.5 py-1 rounded-full font-bold">
                  Envío frío
                </span>
              </div>

              <h4 className="text-xl sm:text-2xl font-black font-display text-[#FFFDF7] mb-2">
                {BOX50_PRODUCT.name}
              </h4>
              <p className="text-xs sm:text-sm text-white/70 leading-relaxed mb-5">
                Tequeños crudos de queso blanco llanero, salsa tártara incluida.
                Ideal para 8–10 personas.
              </p>

              <div className="flex items-baseline gap-3 mb-2">
                <span className="text-4xl sm:text-5xl font-black text-[#FFB703] font-display">
                  {formatEur(CATALOG_PRICES.box50Price)}
                </span>
                <span className="text-xs line-through text-white/40">
                  {formatEur(CATALOG_PRICES.box50CompareAt)}
                </span>
              </div>

              <div className="bg-[#080B10] px-4 py-2.5 rounded-xl border border-[#FFB703]/30 text-xs font-mono text-[#FFB703] mb-5">
                {formatEur(BOX50_UNIT_PRICE)} / tequeño
              </div>

              <ul className="space-y-2.5 text-xs sm:text-sm text-white/90 mb-6 flex-1">
                <li className="flex items-center gap-3">
                  <Check className="w-4 h-4 text-[#FFB703] shrink-0" />
                  <span>Queso llanero auténtico</span>
                </li>
                <li className="flex items-center gap-3">
                  <Truck className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>Transporte refrigerado 24/48h</span>
                </li>
                <li className="flex items-center gap-3">
                  <Gift className="w-4 h-4 text-[#FB8500] shrink-0" />
                  <span>Salsa tártara de regalo</span>
                </li>
                <li className="flex items-center gap-3">
                  <ShieldCheck className="w-4 h-4 text-[#FFB703] shrink-0" />
                  <span>Listos en 6 min (sin descongelar)</span>
                </li>
              </ul>

              <button
                onClick={onOpenCheckout}
                className="w-full py-4 px-6 rounded-2xl bg-gradient-to-r from-[#FFB703] to-[#FB8500] hover:from-[#FB8500] hover:to-[#FFB703] text-black font-extrabold text-sm sm:text-base uppercase tracking-wider shadow-[0_10px_30px_rgba(255,183,3,0.3)] transition-all cursor-pointer active:scale-95 flex items-center justify-center gap-2"
              >
                <span>
                  Comprar Caja - {formatEurShort(CATALOG_PRICES.box50Price)}
                </span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

            {/* Pack 100 */}
            <div className="rounded-3xl bg-[#121722] border border-white/10 p-6 sm:p-8 flex flex-col">
              <div className="flex justify-between items-center mb-3 mt-2">
                <span className="text-xs uppercase tracking-wider font-bold text-white/70">
                  {CATALOG_PRICES.box100Units} unidades
                </span>
                <span className="text-xs text-[#FFB703] bg-[#FFB703]/10 border border-[#FFB703]/25 px-2.5 py-1 rounded-full font-bold">
                  Mejor €/ud
                </span>
              </div>

              <h4 className="text-xl sm:text-2xl font-black font-display text-[#FFFDF7] mb-2">
                {BOX100_PRODUCT.name}
              </h4>
              <p className="text-xs sm:text-sm text-white/70 leading-relaxed mb-5">
                Mismo tequeño de queso, formato fiesta. Ideal para 18–22
                personas. Ahorras frente a 2× cajas de 50.
              </p>

              <div className="flex items-baseline gap-3 mb-2">
                <span className="text-4xl sm:text-5xl font-black text-[#FFFDF7] font-display">
                  {formatEur(CATALOG_PRICES.box100Price)}
                </span>
              </div>

              <div className="bg-[#080B10] px-4 py-2.5 rounded-xl border border-white/10 text-xs font-mono text-white/80 mb-5">
                {formatEur(BOX100_UNIT_PRICE)} / tequeño
              </div>

              <ul className="space-y-2.5 text-xs sm:text-sm text-white/90 mb-6 flex-1">
                <li className="flex items-center gap-3">
                  <Check className="w-4 h-4 text-[#FFB703] shrink-0" />
                  <span>
                    {formatEurShort(CATALOG_PRICES.box100Price)} vs{" "}
                    {formatEurShort(CATALOG_PRICES.box50Price * 2)} en 2×50
                  </span>
                </li>
                <li className="flex items-center gap-3">
                  <Truck className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>Misma cadena de frío 24/48h</span>
                </li>
                <li className="flex items-center gap-3">
                  <Gift className="w-4 h-4 text-[#FB8500] shrink-0" />
                  <span>Salsa tártara incluida</span>
                </li>
              </ul>

              <a
                href={box100WhatsApp}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-4 px-6 rounded-2xl border-2 border-[#FFB703] text-[#FFB703] hover:bg-[#FFB703]/10 font-extrabold text-sm sm:text-base uppercase tracking-wider transition-all cursor-pointer active:scale-95 flex items-center justify-center gap-2"
              >
                <MessageCircle className="w-4 h-4" />
                <span>
                  Pedir por WhatsApp -{" "}
                  {formatEurShort(CATALOG_PRICES.box100Price)}
                </span>
              </a>
            </div>
          </div>
        </div>

        {/* Queso Llanero public */}
        <div>
          <h3 className="text-sm font-bold uppercase tracking-wider text-[#FFB703] mb-5 text-center sm:text-left">
            Queso Llanero (público)
          </h3>

          <div className="rounded-3xl bg-gradient-to-r from-[#161D29] to-[#10151E] border border-white/10 p-6 sm:p-8">
            <div className="flex flex-col lg:flex-row lg:items-center gap-6 lg:gap-10">
              <div className="flex-1">
                <h4 className="text-xl sm:text-2xl font-black font-display text-[#FFFDF7] mb-2">
                  {QUESO_LLANERO.name}
                </h4>
                <p className="text-xs sm:text-sm text-white/70 leading-relaxed mb-4 max-w-xl">
                  {QUESO_LLANERO.description}
                </p>
                <p className="text-xs text-white/50">
                  Fundido: {QUESO_LLANERO.meltProfile}. Ideal para{" "}
                  {QUESO_LLANERO.bestFor.toLowerCase()}.
                </p>
              </div>

              <div className="grid grid-cols-2 gap-3 w-full lg:w-auto lg:min-w-[320px]">
                <div className="rounded-2xl bg-[#080B10] border border-white/10 p-4 flex flex-col">
                  <span className="text-[11px] uppercase tracking-wider text-white/50 font-semibold mb-1">
                    1 kg
                  </span>
                  <span className="text-2xl font-black text-[#FFB703] font-display mb-3">
                    {formatEur(QUESO_LLANERO.pricePerKg, 0)}
                  </span>
                  <a
                    href={queso1kgWhatsApp}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-auto text-center text-xs font-bold uppercase tracking-wider py-2.5 rounded-xl bg-[#FFB703] text-black hover:bg-[#FB8500] transition-colors"
                  >
                    Pedir 1 kg
                  </a>
                </div>

                <div className="rounded-2xl bg-[#080B10] border border-white/10 p-4 flex flex-col">
                  <span className="text-[11px] uppercase tracking-wider text-white/50 font-semibold mb-1">
                    500 g
                  </span>
                  <span className="text-2xl font-black text-[#FFFDF7] font-display mb-3">
                    {formatEur(QUESO_LLANERO.price500g ?? 0)}
                  </span>
                  <a
                    href={queso500WhatsApp}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-auto text-center text-xs font-bold uppercase tracking-wider py-2.5 rounded-xl border border-white/20 text-white hover:border-[#FFB703] hover:text-[#FFB703] transition-colors"
                  >
                    Pedir 500 g
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>

        <p className="text-[11px] text-white/40 text-center mt-8">
          Sin suscripciones • Pago seguro al verificar la franja de entrega •
          Precios públicos IVA incluido donde aplica
        </p>
      </div>
    </section>
  );
};
