"use client";

import React from "react";
import { MessageCircle, ShoppingBag } from "lucide-react";
import {
  BOX50_PRODUCT,
  BOX50_UNIT_PRICE,
  CATALOG_PRICES,
  SITE_CONFIG,
  buildWhatsAppUrl,
  formatEur,
  formatEurShort,
} from "@/config/catalog.config";

interface StickyMobileBarProps {
  onOpenCheckout: () => void;
  /** Override WhatsApp prefill for product landings. */
  whatsappText?: string;
  titleLabel?: string;
  priceLabel?: string;
  unitLabel?: string;
  ctaLabel?: string;
}

export const StickyMobileBar: React.FC<StickyMobileBarProps> = ({
  onOpenCheckout,
  whatsappText,
  titleLabel = `Caja Premium ${CATALOG_PRICES.box50Units} Uds`,
  priceLabel = formatEur(CATALOG_PRICES.box50Price),
  unitLabel = `${formatEur(BOX50_UNIT_PRICE)}/ud`,
  ctaLabel = `Comprar - ${formatEurShort(CATALOG_PRICES.box50Price)}`,
}) => {
  const waHref = buildWhatsAppUrl(
    whatsappText ??
      `Hola, quiero pedir la ${BOX50_PRODUCT.name} por ${formatEurShort(CATALOG_PRICES.box50Price)} para el sábado en Málaga capital`,
  );

  return (
    <aside
      aria-label="Barra de compra rápida"
      className="fixed bottom-0 left-0 right-0 z-40 bg-[#080B10]/95 backdrop-blur-xl border-t border-white/10 px-3 pt-2.5 pb-[calc(0.65rem+env(safe-area-inset-bottom))] sm:hidden shadow-[0_-10px_30px_rgba(0,0,0,0.8)]"
    >
      <p className="text-[10px] text-emerald-400/90 font-semibold text-center mb-1.5 truncate">
        {SITE_CONFIG.paymentMethodShort} · Sábados Málaga
      </p>
      <div className="max-w-md mx-auto flex items-center justify-between gap-2">
        <div className="min-w-0">
          <span className="text-[10px] text-white/50 uppercase block font-semibold tracking-wider truncate">
            {titleLabel}
          </span>
          <div className="flex items-baseline gap-1.5">
            <span className="text-lg font-black text-[#FFB703] font-display">
              {priceLabel}
            </span>
            <span className="text-[11px] text-emerald-400 font-mono font-medium">
              {unitLabel}
            </span>
          </div>
        </div>

        <a
          href={waHref}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Pedir por WhatsApp"
          className="min-h-[44px] min-w-[44px] flex items-center justify-center rounded-xl border border-emerald-500/40 bg-emerald-950/50 text-emerald-300"
        >
          <MessageCircle className="w-5 h-5" />
        </a>

        <button
          onClick={onOpenCheckout}
          className="flex-1 max-w-[180px] min-h-[44px] flex items-center justify-center gap-1.5 bg-gradient-to-r from-[#FFB703] to-[#FB8500] active:scale-[0.98] text-black font-extrabold text-[11px] tracking-wider uppercase py-2.5 px-3 rounded-xl shadow-[0_4px_20px_rgba(255,183,3,0.35)] cursor-pointer transition-transform"
        >
          <ShoppingBag className="w-4 h-4 fill-black shrink-0" />
          <span className="whitespace-nowrap truncate">{ctaLabel}</span>
        </button>
      </div>
    </aside>
  );
};
