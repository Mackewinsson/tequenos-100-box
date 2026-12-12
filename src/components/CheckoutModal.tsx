"use client";

import React, { useEffect, useMemo, useState } from "react";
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
  SITE_CONFIG,
  buildWhatsAppUrl,
  formatEur,
  formatEurShort,
  getCheckoutProductsForCatalog,
  type CheckoutCatalogKey,
} from "@/config/catalog.config";
import { CashOnDeliveryNote } from "@/components/CashOnDeliveryNote";
import { trackMetaEvent } from "@/lib/meta-pixel";

interface CheckoutModalProps {
  isOpen: boolean;
  onClose: () => void;
  product?: CheckoutProduct;
  /**
   * Scopes which SKUs appear in the modal.
   * - `all` (default on home): full multi-product cart
   * - `tequenos` / `panDeJamon` / `quesos`: product-landing only
   */
  catalog?: CheckoutCatalogKey;
}

export const CheckoutModal: React.FC<CheckoutModalProps> = ({
  isOpen,
  onClose,
  product,
  catalog = "all",
}) => {
  const productOptions = useMemo(
    () => getCheckoutProductsForCatalog(catalog),
    [catalog],
  );

  const [customQuantities, setCustomQuantities] = useState<Record<
    string,
    number
  > | null>(null);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [city, setCity] = useState("");
  const [notes, setNotes] = useState("");
  const [showNotes, setShowNotes] = useState(false);

  const [isLoading, setIsLoading] = useState(false);
  const [isRegistered, setIsRegistered] = useState(false);
  const [alreadyJoined, setAlreadyJoined] = useState(false);
  const [confirmationSent, setConfirmationSent] = useState(false);
  const [orderNumber, setOrderNumber] = useState<number>(18);
  const [errorMessage, setErrorMessage] = useState("");

  const initialProduct = useMemo(() => {
    const candidate =
      product && typeof product === "object" && "id" in product && product.id
        ? product
        : productOptions[0] ?? CHECKOUT_PRODUCTS.box50;
    const allowed = productOptions.some((p) => p.id === candidate.id);
    return allowed ? candidate : (productOptions[0] ?? CHECKOUT_PRODUCTS.box50);
  }, [product, productOptions]);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
      trackMetaEvent("InitiateCheckout", {
        content_name: initialProduct.name,
        content_ids: [initialProduct.id],
        content_type: "product",
        value: initialProduct.price,
        currency: "EUR",
        num_items: 1,
      });
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen, initialProduct.id, initialProduct.name, initialProduct.price]);

  const quantities = customQuantities ?? { [initialProduct.id]: 1 };

  const cartItems = productOptions
    .filter((option) => (quantities[option.id] ?? 0) > 0)
    .map((option) => ({
      product: option,
      qty: quantities[option.id] ?? 0,
    }));

  const totalPrice = cartItems.reduce(
    (sum, item) => sum + item.product.price * item.qty,
    0,
  );

  const summaryName =
    cartItems.length === 0
      ? initialProduct.name
      : cartItems.length === 1 && cartItems[0].qty === 1
        ? cartItems[0].product.name
        : cartItems.map((i) => `${i.qty}x ${i.product.name}`).join(" + ");

  const summaryDescription =
    cartItems.length === 0
      ? initialProduct.description
      : cartItems.length === 1 && cartItems[0].qty === 1
        ? cartItems[0].product.description
        : cartItems
            .map(
              (i) =>
                `${i.qty}x ${i.product.name} (${formatEur(i.product.price * i.qty)})`,
            )
            .join(" · ");

  const showProductPicker = productOptions.length > 1;
  const singleSkuMode = productOptions.length === 1;

  const updateQuantity = (productId: string, delta: number) => {
    setCustomQuantities((prev) => {
      const base = prev ?? { [initialProduct.id]: 1 };
      const nextQty = Math.max(0, (base[productId] ?? 0) + delta);
      if (nextQty === 0) {
        const rest = { ...base };
        delete rest[productId];
        // Keep at least one unit of the only SKU in single-product landings
        if (singleSkuMode && Object.keys(rest).length === 0) {
          return { [productId]: 1 };
        }
        return rest;
      }
      return { ...base, [productId]: nextQty };
    });
  };

  const handleClose = () => {
    setIsRegistered(false);
    setAlreadyJoined(false);
    setConfirmationSent(false);
    setErrorMessage("");
    setCustomQuantities(null);
    setShowNotes(false);
    onClose();
  };

  if (!isOpen) return null;

  const handleSubmitLead = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage("");

    if (cartItems.length === 0) {
      setErrorMessage("Por favor, selecciona al menos un producto.");
      return;
    }
    if (!name.trim()) {
      setErrorMessage("Por favor, introduce tu nombre.");
      return;
    }
    if (!phone.trim()) {
      setErrorMessage(
        "Por favor, introduce tu teléfono WhatsApp para confirmar la entrega.",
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
          product: summaryName,
          description: summaryDescription,
          price: totalPrice,
          notes,
          contentIds: cartItems.map((i) => i.product.id),
        }),
      });

      const data = await response.json();

      if (response.ok && data.success) {
        setOrderNumber(data.waitlistPosition || 18);
        setAlreadyJoined(Boolean(data.alreadyJoined));
        setConfirmationSent(Boolean(data.email?.confirmationSent));
        setIsRegistered(true);
        trackMetaEvent("Lead", {
          content_name: summaryName,
          content_ids: cartItems.map((i) => i.product.id),
          content_type: "product",
          value: totalPrice,
          currency: "EUR",
        });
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

  const whatsappPrefill = `Hola, quiero pedir ${summaryName} (${formatEurShort(totalPrice)}) para entrega el sábado en Málaga capital${city.trim() ? ` · ${city.trim()}` : ""}${name.trim() ? ` · Soy ${name.trim()}` : ""}.`;

  const handleWhatsAppOrder = () => {
    trackMetaEvent("InitiateCheckout", {
      content_name: summaryName,
      content_ids: cartItems.map((i) => i.product.id),
      value: totalPrice,
      currency: "EUR",
    });
    window.open(buildWhatsAppUrl(whatsappPrefill), "_blank");
  };

  const handleWhatsAppConfirm = () => {
    const text = `¡Hola! Acabo de registrar el pedido #${orderNumber} (${summaryName} - ${formatEurShort(totalPrice)}) para entrega el sábado en Málaga capital${city ? ` (${city})` : ""}.`;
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
              {confirmationSent
                ? "Hemos guardado tu solicitud y te enviamos la confirmación por email. "
                : "Hemos guardado tu solicitud. "}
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
                    {formatEur(totalPrice)}
                  </span>
                </div>
              </div>

              <div className="space-y-2 text-xs">
                <div className="flex justify-between gap-2 text-white/80">
                  <span className="text-white/40">Productos:</span>
                  <span className="font-semibold text-white text-right">
                    {summaryName}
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
                <div className="flex items-start gap-2 text-[#FFB703] bg-[#FFB703]/10 p-2.5 rounded-xl border border-[#FFB703]/25 mt-2">
                  <CashOnDeliveryNote
                    variant="inline"
                    className="text-[11px] leading-snug font-semibold text-[#FFB703]"
                  />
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
                Pedir · Málaga Capital
              </span>
              <h3 className="text-xl sm:text-2xl font-black font-display text-white pr-8">
                {summaryName}
              </h3>
              <p className="text-xs text-white/60 mt-0.5 flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-[#FFB703] shrink-0" />
                {SITE_CONFIG.deliverySchedule}. {SITE_CONFIG.paymentMethodShort}.
              </p>
            </div>

            {errorMessage && (
              <div className="mb-3.5 p-3 rounded-xl bg-rose-950/80 border border-rose-500/40 text-rose-300 text-xs flex items-center gap-2">
                <AlertCircle className="w-4 h-4 shrink-0" />
                <span>{errorMessage}</span>
              </div>
            )}

            {showProductPicker && (
              <div className="mb-3">
                <div className="flex items-center justify-between text-[11px] text-white/60 mb-1.5">
                  <span className="font-semibold">
                    {catalog === "all"
                      ? "Elige uno o varios productos:"
                      : "Elige formato:"}
                  </span>
                  <span>{cartItems.reduce((s, i) => s + i.qty, 0)} uds</span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {productOptions.map((option) => {
                    const qty = quantities[option.id] ?? 0;
                    const active = qty > 0;
                    return (
                      <div
                        key={option.id}
                        className={`flex items-center justify-between gap-2 px-3 py-2 rounded-xl border text-xs transition-colors ${
                          active
                            ? "bg-[#FFB703]/15 border-[#FFB703] text-white"
                            : "bg-[#080B10] border-white/10 text-white/65 hover:border-white/25"
                        }`}
                      >
                        <button
                          type="button"
                          onClick={() =>
                            updateQuantity(option.id, active ? -qty : 1)
                          }
                          className="min-w-0 flex-1 text-left cursor-pointer"
                        >
                          <div className="font-bold truncate">{option.name}</div>
                          <div className="text-[11px] font-mono text-[#FFB703]">
                            {formatEur(option.price)}
                          </div>
                        </button>

                        <div className="flex items-center gap-1.5 shrink-0">
                          {active ? (
                            <>
                              <button
                                type="button"
                                aria-label={`Quitar uno de ${option.name}`}
                                onClick={() => updateQuantity(option.id, -1)}
                                className="w-6 h-6 rounded-lg bg-white/10 hover:bg-white/20 text-white font-bold flex items-center justify-center cursor-pointer"
                              >
                                -
                              </button>
                              <span className="w-4 text-center font-mono font-bold text-white">
                                {qty}
                              </span>
                              <button
                                type="button"
                                aria-label={`Añadir uno más de ${option.name}`}
                                onClick={() => updateQuantity(option.id, 1)}
                                className="w-6 h-6 rounded-lg bg-[#FFB703] hover:bg-[#FB8500] text-black font-bold flex items-center justify-center cursor-pointer"
                              >
                                +
                              </button>
                            </>
                          ) : (
                            <button
                              type="button"
                              aria-label={`Añadir ${option.name}`}
                              onClick={() => updateQuantity(option.id, 1)}
                              className="px-2 py-1 rounded-lg bg-white/10 hover:bg-white/20 text-white text-[11px] font-bold cursor-pointer"
                            >
                              + Añadir
                            </button>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {singleSkuMode && (
              <div className="mb-3 flex items-center justify-between rounded-xl bg-[#080B10] border border-white/10 px-3 py-2.5">
                <div>
                  <div className="text-[10px] uppercase text-white/40 font-semibold">
                    Cantidad
                  </div>
                  <div className="text-sm font-bold text-white">
                    {formatEur(initialProduct.price)} / ud
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    aria-label="Quitar uno"
                    onClick={() => updateQuantity(initialProduct.id, -1)}
                    className="w-8 h-8 rounded-lg bg-white/10 hover:bg-white/20 text-white font-bold cursor-pointer"
                  >
                    -
                  </button>
                  <span className="w-6 text-center font-mono font-bold text-white">
                    {quantities[initialProduct.id] ?? 1}
                  </span>
                  <button
                    type="button"
                    aria-label="Añadir uno"
                    onClick={() => updateQuantity(initialProduct.id, 1)}
                    className="w-8 h-8 rounded-lg bg-[#FFB703] hover:bg-[#FB8500] text-black font-bold cursor-pointer"
                  >
                    +
                  </button>
                </div>
              </div>
            )}

            <div className="p-3.5 rounded-2xl bg-[#080B10] border border-[#FFB703]/30 mb-4">
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0">
                  <div className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-md bg-[#FFB703]/10 text-[#FFB703] text-[10px] font-bold uppercase tracking-wider mb-1">
                    <CheckCircle2 className="w-3 h-3 text-[#FFB703]" />
                    {cartItems[0]?.product.badge ?? "Pedido"}
                  </div>
                  <p className="text-[11px] text-white/60">{summaryDescription}</p>
                </div>
                <div className="text-right shrink-0">
                  <div className="font-display font-black text-xl text-[#FFB703]">
                    {formatEur(totalPrice)}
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
                  Nombre <span className="text-[#FFB703]">*</span>
                </label>
                <input
                  type="text"
                  required
                  autoComplete="name"
                  placeholder="Tu nombre"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full bg-[#080B10] border border-white/10 rounded-xl px-3.5 py-2.5 text-base sm:text-xs text-white placeholder-white/30 focus:border-[#FFB703] focus:outline-none transition-colors"
                />
              </div>

              <div>
                <label className="text-[11px] text-white/70 font-semibold block mb-1">
                  Teléfono WhatsApp <span className="text-[#FFB703]">*</span>
                </label>
                <input
                  type="tel"
                  required
                  autoComplete="tel"
                  inputMode="tel"
                  placeholder="Ej. 612 345 678"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full bg-[#080B10] border border-white/10 rounded-xl px-3.5 py-2.5 text-base sm:text-xs text-white placeholder-white/30 focus:border-[#FFB703] focus:outline-none transition-colors"
                />
              </div>

              <div>
                <label className="text-[11px] text-white/70 font-semibold block mb-1">
                  Barrio o dirección{" "}
                  <span className="text-white/40 font-normal">(opcional)</span>
                </label>
                <input
                  type="text"
                  autoComplete="street-address"
                  placeholder="Ej. Teatinos, Centro…"
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  className="w-full bg-[#080B10] border border-white/10 rounded-xl px-3.5 py-2.5 text-base sm:text-xs text-white placeholder-white/30 focus:border-[#FFB703] focus:outline-none transition-colors"
                />
              </div>

              {!showNotes ? (
                <button
                  type="button"
                  onClick={() => setShowNotes(true)}
                  className="text-[11px] text-[#FFB703] font-semibold hover:underline cursor-pointer"
                >
                  + Añadir email o nota (opcional)
                </button>
              ) : (
                <>
                  <div>
                    <label className="text-[11px] text-white/70 font-semibold block mb-1">
                      Email{" "}
                      <span className="text-white/40 font-normal">
                        (opcional)
                      </span>
                    </label>
                    <input
                      type="email"
                      autoComplete="email"
                      placeholder="tu@email.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full bg-[#080B10] border border-white/10 rounded-xl px-3.5 py-2.5 text-base sm:text-xs text-white placeholder-white/30 focus:border-[#FFB703] focus:outline-none transition-colors"
                    />
                  </div>
                  <div>
                    <label className="text-[11px] text-white/70 font-semibold block mb-1">
                      Notas para el sábado{" "}
                      <span className="text-white/40 font-normal">
                        (opcional)
                      </span>
                    </label>
                    <input
                      type="text"
                      placeholder="Ej. Prefiero por la mañana"
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      className="w-full bg-[#080B10] border border-white/10 rounded-xl px-3.5 py-2.5 text-base sm:text-xs text-white placeholder-white/30 focus:border-[#FFB703] focus:outline-none transition-colors"
                    />
                  </div>
                </>
              )}
            </div>

            <div className="bg-[#080B10] p-3.5 rounded-2xl border border-white/5 mb-4 text-xs space-y-1 shadow-inner">
              <div className="flex justify-between text-white/60">
                <span>Entrega:</span>
                <span className="font-mono text-emerald-400 font-bold">
                  SÁBADOS · MÁLAGA
                </span>
              </div>
              <div className="flex justify-between gap-2 text-white/60">
                <span>Pago:</span>
                <span className="font-semibold text-emerald-400 text-right">
                  Efectivo a la entrega
                </span>
              </div>
              <div className="flex justify-between text-sm font-bold text-white pt-1.5 border-t border-white/5">
                <span>Total:</span>
                <span className="text-[#FFB703] font-display text-lg font-black">
                  {formatEur(totalPrice)}
                </span>
              </div>
            </div>

            <button
              type="submit"
              disabled={isLoading || cartItems.length === 0}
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
                    Pedir caja · Pagas al recibir - {formatEurShort(totalPrice)}
                  </span>
                  <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>

            <button
              type="button"
              onClick={handleWhatsAppOrder}
              className="w-full py-3 px-4 rounded-xl border border-emerald-500/40 bg-emerald-950/40 hover:bg-emerald-900/50 text-emerald-300 font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 cursor-pointer transition-colors mb-2.5"
            >
              <MessageCircle className="w-4 h-4" />
              <span>Pedir en 1 toque por WhatsApp</span>
            </button>

            <p className="text-[11px] text-white/40 text-center">
              {SITE_CONFIG.deliverySchedule} • {SITE_CONFIG.paymentMethod}
            </p>
          </form>
        )}
      </div>
    </div>
  );
};
