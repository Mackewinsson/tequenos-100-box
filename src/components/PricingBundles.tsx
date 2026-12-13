"use client";

import React from "react";
import Link from "next/link";
import {
  Sparkles,
  Check,
  ArrowRight,
  Truck,
  Gift,
  ShieldCheck,
} from "lucide-react";
import {
  BOX50_PRODUCT,
  BOX50_UNIT_PRICE,
  BOX100_PRODUCT,
  BOX100_UNIT_PRICE,
  CATALOG_PRICES,
  CHECKOUT_PRODUCTS,
  type CheckoutProduct,
  QUESO_LLANERO,
  SITE_CONFIG,
  formatEur,
  formatEurShort,
} from "@/config/catalog.config";
import { CashOnDeliveryNote } from "@/components/CashOnDeliveryNote";

interface PricingBundlesProps {
  onOpenCheckout: (product?: CheckoutProduct) => void;
  /** Show links to /quesos and /pan-de-jamon (tequeños landing). */
  showCrossLinks?: boolean;
  /** If true, claim this page's checkout can mix SKUs; if false, point to home. */
  combinedCheckoutHint?: boolean;
}

export const PricingBundles: React.FC<PricingBundlesProps> = ({
  onOpenCheckout,
  showCrossLinks = true,
  combinedCheckoutHint = false,
}) => {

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
            llanero por kilo. {SITE_CONFIG.deliverySchedule}.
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
                Tequeños sin freír de queso blanco llanero, congelados para freír en casa.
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
                  <span>{SITE_CONFIG.deliveryFeeNote}</span>
                </li>
                <li className="flex items-center gap-3">
                  <Gift className="w-4 h-4 text-[#FB8500] shrink-0" />
                  <span>Congelados, sin freír</span>
                </li>
                <li className="flex items-center gap-3">
                  <ShieldCheck className="w-4 h-4 text-[#FFB703] shrink-0" />
                  <span>Listos en 6 min (sin descongelar)</span>
                </li>
                <CashOnDeliveryNote />
              </ul>

              <button
                onClick={() => onOpenCheckout(CHECKOUT_PRODUCTS.box50)}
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
                  <span>{SITE_CONFIG.coldChainNote} · sábados</span>
                </li>
                <li className="flex items-center gap-3">
                  <Gift className="w-4 h-4 text-[#FB8500] shrink-0" />
                  <span>Congelados, listos para freír</span>
                </li>
                <CashOnDeliveryNote />
              </ul>

              <button
                type="button"
                onClick={() => onOpenCheckout(CHECKOUT_PRODUCTS.box100)}
                className="w-full py-4 px-6 rounded-2xl border-2 border-[#FFB703] text-[#FFB703] hover:bg-[#FFB703]/10 font-extrabold text-sm sm:text-base uppercase tracking-wider transition-all cursor-pointer active:scale-95 flex items-center justify-center gap-2"
              >
                <span>
                  Pedir Caja 100 - {formatEurShort(CATALOG_PRICES.box100Price)}
                </span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {showCrossLinks && (
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-[#FFB703] mb-5 text-center sm:text-left">
              Más del obrador
            </h3>
            <div className="grid sm:grid-cols-2 gap-4">
              <Link
                href="/quesos"
                className="rounded-3xl bg-gradient-to-r from-[#161D29] to-[#10151E] border border-white/10 p-6 hover:border-[#FFB703]/40 transition-colors block"
              >
                <h4 className="text-lg font-black font-display text-[#FFFDF7] mb-1">
                  {QUESO_LLANERO.name}
                </h4>
                <p className="text-xs text-white/60 mb-3">
                  Desde {formatEur(QUESO_LLANERO.price500g ?? 8.5)} · Landing
                  dedicada
                </p>
                <CashOnDeliveryNote variant="badge" />
                <span className="mt-4 inline-flex items-center gap-1 text-xs font-bold text-[#FFB703]">
                  Ver queso llanero <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </Link>
              <Link
                href="/pan-de-jamon"
                className="rounded-3xl bg-gradient-to-r from-[#161D29] to-[#10151E] border border-white/10 p-6 hover:border-[#FFB703]/40 transition-colors block"
              >
                <h4 className="text-lg font-black font-display text-[#FFFDF7] mb-1">
                  Pan de Jamón Artesanal
                </h4>
                <p className="text-xs text-white/60 mb-3">
                  {formatEurShort(CHECKOUT_PRODUCTS.panDeJamon.price)} · Landing
                  dedicada
                </p>
                <CashOnDeliveryNote variant="badge" />
                <span className="mt-4 inline-flex items-center gap-1 text-xs font-bold text-[#FFB703]">
                  Ver pan de jamón <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </Link>
            </div>
            <p className="text-[11px] text-white/45 text-center sm:text-left mt-4">
              {combinedCheckoutHint ? (
                <>
                  En el checkout de esta página puedes combinar tequeños, queso y
                  pan en el mismo pedido del sábado.
                </>
              ) : (
                <>
                  Este checkout es solo tequeños. Para combinar con queso o pan
                  de jamón, usa el{" "}
                  <Link href="/" className="text-[#FFB703] hover:underline">
                    pedido combinado en inicio
                  </Link>
                  .
                </>
              )}
            </p>
          </div>
        )}

        <p className="text-[11px] text-white/40 text-center mt-8">
          Sin suscripciones • {SITE_CONFIG.paymentMethod} • Precios públicos IVA
          incluido donde aplica
        </p>
      </div>
    </section>
  );
};
