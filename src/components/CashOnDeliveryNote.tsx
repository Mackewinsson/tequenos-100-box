import React from "react";
import { Banknote } from "lucide-react";
import { SITE_CONFIG } from "@/config/catalog.config";

type CashOnDeliveryNoteProps = {
  /** Visual style for product feature lists vs compact footers. */
  variant?: "list-item" | "badge" | "inline";
  className?: string;
};

/**
 * Shared payment notice for every public product surface.
 */
export const CashOnDeliveryNote: React.FC<CashOnDeliveryNoteProps> = ({
  variant = "list-item",
  className = "",
}) => {
  const text = SITE_CONFIG.paymentMethod;

  if (variant === "badge") {
    return (
      <div
        className={`inline-flex items-center gap-1.5 rounded-full bg-emerald-950/70 border border-emerald-500/30 px-2.5 py-1 text-[11px] font-bold text-emerald-400 ${className}`}
      >
        <Banknote className="w-3.5 h-3.5 shrink-0" />
        <span>{text}</span>
      </div>
    );
  }

  if (variant === "inline") {
    return (
      <span className={`inline-flex items-center gap-1.5 ${className}`}>
        <Banknote className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
        <span>{text}</span>
      </span>
    );
  }

  return (
    <li className={`flex items-center gap-2 sm:gap-3 text-xs sm:text-sm ${className}`}>
      <Banknote className="w-4 h-4 text-emerald-400 shrink-0" />
      <span>{text}</span>
    </li>
  );
};
