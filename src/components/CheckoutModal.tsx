"use client";

import React, { useState, useEffect } from "react";
import {
  X,
  Clock,
  AlertCircle,
  MessageCircle,
  Truck,
  ArrowRight,
  Loader2,
  CheckCircle2,
  MapPin,
} from "lucide-react";
import {
  CHECKOUT_PRODUCTS,
  type CheckoutProduct,
  buildWhatsAppUrl,
  formatEur,
  formatEurShort,
} from "@/config/catalog.config";

interface CheckoutModalProps {
  isOpen: boolean;
  onClose: () => void;
  product?: CheckoutProduct;
}

const PRODUCT_OPTIONS: CheckoutProduct[] = [
  CHECKOUT_PRODUCTS.box50,
  CHECKOUT_PRODUCTS.box100,
  CHECKOUT_PRODUCTS.queso1kg,
  CHECKOUT_PRODUCTS.queso500g,
];

export const CheckoutModal: React.FC<CheckoutModalProps> = ({
  isOpen,
  onClose,
  product,
}) => {
  const [overrideProduct, setOverrideProduct] = useState<CheckoutProduct | null>(
    null,
  );
  const selectedProduct = overrideProduct ?? product ?? CHECKOUT_PRODUCTS.box50;
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [city, setCity] = useState("");
  const [notes, setNotes] = useState("");

  const [isLoading, setIsLoading] = useState(false);
  const [isRegistered, setIsRegistered] = useState(false);
  const [alreadyJoined, setAlreadyJoined] = useState(false);
  const [orderNumber, setOrderNumber] = useState<number>(18);
  const [errorMessage, setErrorMessage] = useState("");

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  const handleClose = () => {
    setIsRegistered(false);
    setAlreadyJoined(false);
    setErrorMessage("");
    setOverrideProduct(null);
    onClose();
  };

  if (!isOpen) return null;

  const handleSubmitLead = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage("");

    if (!name.trim()) {
      setErrorMessage("Por favor, introduce tu nombre.");
      return;
    }
    if (!phone.trim() && !email.trim()) {
      setErrorMessage(
        "Por favor, introduce al menos un teléfono móvil o email para confirmarte la entrega.",
      );
      return;
    }

    setIsLoading(true);

    try {
      const response = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          email,
          phone,
          city,
          product: selectedProduct.name,
          description: selectedProduct.description,
          price: selectedProduct.price,
          notes,
        }),
      });

      const data = await response.json();

      if (response.ok && data.success) {
        setOrderNumber(data.waitlistPosition || 18);
        setAlreadyJoined(Boolean(data.alreadyJoined));
        setIsRegistered(true);
      } else {
        setErrorMessage(
          data.error || "Hubo un problema. Por favor inténtalo de nuevo.",
        );
      }
    } catch (err) {
      console.error("Submission error:", err);
      setErrorMessage(
        "No pudimos conectar. Revisa tu conexión e inténtalo de nuevo.",
      );
    } finally {
      setIsLoading(false);
    }
  };

  const handleWhatsAppConfirm = () => {
    const text = `¡Hola! Acabo de registrar el pedido #${orderNumber} (${selectedProduct.name} - ${formatEurShort(selectedProduct.price)}) para entrega el sábado en Málaga capital${city ? ` (${city})` : ""}.`;
    window.open(buildWhatsAppUrl(text), "_blank");
  };

  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4 bg-black/85 backdrop-blur-md animate-in fade-in duration-200">
      <div className="relative w-full max-w-lg rounded-t-3xl sm:rounded-3xl bg-[#10151E] border-t sm:border border-white/10 p-5 sm:p-8 shadow-2xl overflow-y-auto max-h-[92vh] overscroll-contain pb-[calc(1.5rem+env(safe-area-inset-bottom))] sm:pb-8">
        <div className="w-12 h-1 bg-white/20 rounded-full mx-auto mb-4 sm:hidden" />

        <button
          onClick={handleClose}
          aria-label="Cerrar"
          className="absolute top-4 sm:top-5 right-4 sm:right-5 text-white/40 hover:text-white bg-white/5 hover:bg-white/10 rounded-full p-2 transition-colors cursor-pointer z-10"
        >
          <X className="w-5 h-5" />
        </button>

        {isRegistered ? (
          <div className="text-left py-1">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-950/80 border border-emerald-500/40 text-emerald-300 text-xs font-bold uppercase tracking-wider mb-4">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
              Pedido Registrado
            </div>

            <h3 className="text-2xl sm:text-3xl font-black font-display text-white mb-2 leading-tight">
              {alreadyJoined ? (
                <>
                  Ya teníamos tu pedido.{" "}
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#FFB703] to-[#FB8500]">
                    Sigue confirmado.
                  </span>
                </>
              ) : (
                <>
                  ¡Pedido registrado!{" "}
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#FFB703] to-[#FB8500]">
                    Nos vemos el sábado.
                  </span>
                </>
              )}
            </h3>

            <p className="text-xs sm:text-sm text-white/70 leading-relaxed mb-5">
              Hemos guardado tu solicitud y te enviamos la confirmación por email.
              Realizamos entregas exclusivamente en{" "}
              <strong className="text-white">Málaga capital los sábados</strong>.
            </p>

            <div className="rounded-2xl bg-[#080B10] border border-[#FFB703]/30 p-4 sm:p-5 mb-5 relative overflow-hidden shadow-inner">
              <div className="absolute top-0 right-0 w-32 h-32 bg-[#FFB703]/5 rounded-full blur-2xl pointer-events-none" />

              <div className="flex items-center justify-between border-b border-white/10 pb-3 mb-3">
                <div>
                  <span className="text-[10px] uppercase text-white/40 font-semibold block">
                    Referencia de pedido
                  </span>
                  <span className="text-lg sm:text-xl font-black text-[#FFB703] font-display">
                    Pedido #{orderNumber}
                  </span>
                </div>
                <div className="text-right">
                  <span className="text-[10px] uppercase text-emerald-400 font-bold block">
                    Total
                  </span>
                  <span className="text-sm font-black text-white font-mono">
                    {formatEur(selectedProduct.price)}
                  </span>
                </div>
              </div>

              <div className="space-y-2 text-xs">
                <div className="flex justify-between gap-2 text-white/80">
                  <span className="text-white/40">Producto:</span>
                  <span className="font-semibold text-white text-right">
                    {selectedProduct.name}
                  </span>
                </div>
                <div className="flex justify-between gap-2 text-white/80">
                  <span className="text-white/40">Detalle:</span>
                  <span className="font-semibold text-white text-right">
                    {selectedProduct.description}
                  </span>
                </div>
                <div className="flex justify-between gap-2 text-white/80">
                  <span className="text-white/40">Zona / Dirección:</span>
                  <span className="font-semibold text-white text-right truncate max-w-[220px]">
                    {city || "Málaga capital"}
                  </span>
                </div>
                <div className="flex items-start gap-2 text-emerald-400 bg-emerald-950/40 p-2.5 rounded-xl border border-emerald-500/20 mt-2">
                  <Truck className="w-4 h-4 shrink-0 mt-0.5" />
                  <span className="text-[11px] leading-snug">
                    <strong>Reparto en Málaga capital:</strong> entregas todos
                    los <strong>sábados</strong> en transporte refrigerado.
                  </span>
                </div>
              </div>
            </div>

            <p className="text-xs text-white/60 mb-5 flex items-center gap-2">
              <Clock className="w-4 h-4 text-[#FFB703] shrink-0" />
              <span>
                Te contactaremos por WhatsApp para confirmar la franja horaria
                del sábado.
              </span>
            </p>

            <div className="p-3.5 sm:p-4 rounded-2xl bg-white/[0.03] border border-white/10 mb-4">
              <button
                type="button"
                onClick={handleWhatsAppConfirm}
                className="w-full py-3 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 cursor-pointer transition-colors"
              >
                <MessageCircle className="w-4 h-4 fill-white" />
                <span>Confirmar franja del sábado por WhatsApp</span>
              </button>
            </div>

            <button
              type="button"
              onClick={handleClose}
              className="w-full py-3.5 rounded-xl bg-white/10 hover:bg-white/20 text-white font-bold text-xs uppercase tracking-wider transition-colors cursor-pointer"
            >
              Cerrar
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmitLead}>
            <div className="mb-4">
              <span className="text-xs font-bold text-[#FFB703] uppercase tracking-wider block mb-0.5">
                Registrar Pedido · Málaga Capital
              </span>
              <h3 className="text-xl sm:text-2xl font-black font-display text-white">
                {selectedProduct.name}
              </h3>
              <p className="text-xs text-white/60 mt-0.5 flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-[#FFB703] shrink-0" />
                Entrega exclusiva en Málaga capital los sábados.
              </p>
            </div>

            {errorMessage && (
              <div className="mb-3.5 p-3 rounded-xl bg-rose-950/80 border border-rose-500/40 text-rose-300 text-xs flex items-center gap-2">
                <AlertCircle className="w-4 h-4 shrink-0" />
                <span>{errorMessage}</span>
              </div>
            )}

            {/* Quick Product Switcher */}
            <div className="grid grid-cols-2 gap-2 mb-3">
              {PRODUCT_OPTIONS.map((option) => {
                const active = option.id === selectedProduct.id;
                return (
                  <button
                    key={option.id}
                    type="button"
                    onClick={() => setOverrideProduct(option)}
                    className={`text-left px-3 py-2 rounded-xl border text-xs transition-colors cursor-pointer ${
                      active
                        ? "bg-[#FFB703]/15 border-[#FFB703] text-white"
                        : "bg-[#080B10] border-white/10 text-white/60 hover:border-white/25"
                    }`}
                  >
                    <div className="font-bold truncate">{option.name}</div>
                    <div className="text-[11px] font-mono text-[#FFB703]">
                      {formatEur(option.price)}
                    </div>
                  </button>
                );
              })}
            </div>

            <div className="p-4 rounded-2xl bg-[#080B10] border border-[#FFB703]/30 mb-4 shadow-sm">
              <div className="flex items-start justify-between gap-3">
                <div>
                  {selectedProduct.badge && (
                    <div className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-md bg-[#FFB703]/10 text-[#FFB703] text-[10px] font-bold uppercase tracking-wider mb-1">
                      <CheckCircle2 className="w-3 h-3 text-[#FFB703]" />
                      {selectedProduct.badge}
                    </div>
                  )}
                  <h4 className="font-extrabold text-sm sm:text-base text-white font-display">
                    {selectedProduct.name}
                  </h4>
                  <p className="text-[11px] text-white/60 mt-0.5">
                    {selectedProduct.description}
                  </p>
                </div>
                <div className="text-right shrink-0">
                  <div className="font-display font-black text-xl text-[#FFB703]">
                    {formatEur(selectedProduct.price)}
                  </div>
                  <span className="text-[10px] text-emerald-400 font-semibold block">
                    Sábados · Málaga
                  </span>
                </div>
              </div>
            </div>

            <div className="space-y-3 mb-4">
              <div>
                <label className="text-[11px] text-white/70 font-semibold block mb-1">
                  Nombre completo <span className="text-[#FFB703]">*</span>
                </label>
                <input
                  type="text"
                  required
                  placeholder="Tu nombre y apellidos"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full bg-[#080B10] border border-white/10 rounded-xl px-3.5 py-2.5 text-base sm:text-xs text-white placeholder-white/30 focus:border-[#FFB703] focus:outline-none transition-colors"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                <div>
                  <label className="text-[11px] text-white/70 font-semibold block mb-1">
                    Teléfono móvil (WhatsApp){" "}
                    <span className="text-[#FFB703]">*</span>
                  </label>
                  <input
                    type="tel"
                    required
                    placeholder="Ej. 612 345 678"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full bg-[#080B10] border border-white/10 rounded-xl px-3.5 py-2.5 text-base sm:text-xs text-white placeholder-white/30 focus:border-[#FFB703] focus:outline-none transition-colors"
                  />
                </div>

                <div>
                  <label className="text-[11px] text-white/70 font-semibold block mb-1">
                    Correo electrónico <span className="text-[#FFB703]">*</span>
                  </label>
                  <input
                    type="email"
                    required
                    placeholder="tu@email.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full bg-[#080B10] border border-white/10 rounded-xl px-3.5 py-2.5 text-base sm:text-xs text-white placeholder-white/30 focus:border-[#FFB703] focus:outline-none transition-colors"
                  />
                </div>
              </div>

              <div>
                <label className="text-[11px] text-white/70 font-semibold block mb-1">
                  Barrio o dirección en Málaga capital:
                </label>
                <input
                  type="text"
                  placeholder="Ej. Teatinos, Centro, Carretera de Cádiz 29004"
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  className="w-full bg-[#080B10] border border-white/10 rounded-xl px-3.5 py-2.5 text-base sm:text-xs text-white placeholder-white/30 focus:border-[#FFB703] focus:outline-none transition-colors"
                />
              </div>

              <div>
                <label className="text-[11px] text-white/70 font-semibold block mb-1">
                  Notas para la entrega del sábado (opcional):
                </label>
                <input
                  type="text"
                  placeholder="Ej. Prefiero por la mañana / añadir 1 kg queso"
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  className="w-full bg-[#080B10] border border-white/10 rounded-xl px-3.5 py-2.5 text-base sm:text-xs text-white placeholder-white/30 focus:border-[#FFB703] focus:outline-none transition-colors"
                />
              </div>
            </div>

            <div className="bg-[#080B10] p-3.5 rounded-2xl border border-white/5 mb-4 text-xs space-y-1 shadow-inner">
              <div className="flex justify-between text-white/60">
                <span>Producto:</span>
                <span className="font-semibold text-white">
                  {selectedProduct.name}
                </span>
              </div>
              <div className="flex justify-between text-white/60">
                <span>Entrega en Málaga capital:</span>
                <span className="font-mono text-emerald-400 font-bold">
                  SÁBADOS
                </span>
              </div>
              <div className="flex justify-between text-sm font-bold text-white pt-1.5 border-t border-white/5">
                <span>Total:</span>
                <span className="text-[#FFB703] font-display text-lg font-black">
                  {formatEur(selectedProduct.price)}
                </span>
              </div>
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="w-full py-4 px-6 rounded-2xl bg-gradient-to-r from-[#FFB703] to-[#FB8500] hover:from-[#FB8500] hover:to-[#FFB703] text-black font-extrabold text-sm uppercase tracking-wider flex items-center justify-center gap-2 shadow-[0_10px_25px_rgba(255,183,3,0.3)] transition-all active:scale-[0.98] cursor-pointer disabled:opacity-50 mb-2.5"
            >
              {isLoading ? (
                <>
                  <Loader2 className="w-5 h-5 animate-spin" />
                  <span>Registrando pedido...</span>
                </>
              ) : (
                <>
                  <span>
                    Registrar Pedido - {formatEurShort(selectedProduct.price)}
                  </span>
                  <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>

            <p className="text-[11px] text-white/40 text-center">
              Entrega exclusiva en Málaga capital los sábados • Sin cargos por
              adelantado
            </p>
          </form>
        )}
      </div>
    </div>
  );
};
