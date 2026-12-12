"use client";

import React, { useState } from "react";
import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { PartyCalculator } from "@/components/PartyCalculator";
import { ProductAnatomy } from "@/components/ProductAnatomy";
import { PricingBundles } from "@/components/PricingBundles";
import { Testimonials } from "@/components/Testimonials";
import { FaqSection } from "@/components/FaqSection";
import { Footer } from "@/components/Footer";
import { StickyMobileBar } from "@/components/StickyMobileBar";
import { CheckoutModal } from "@/components/CheckoutModal";
import { ViewContentTracker } from "@/components/ViewContentTracker";
import { HomeJsonLd } from "@/components/aeo/JsonLd";
import {
  CATALOG_PRICES,
  CHECKOUT_PRODUCTS,
  type CheckoutProduct,
} from "@/config/catalog.config";

export default function Home() {
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<CheckoutProduct>(
    CHECKOUT_PRODUCTS.box50,
  );

  const handleOpenCheckout = (product?: CheckoutProduct) => {
    const validProduct =
      product && typeof product === "object" && "id" in product && product.id
        ? product
        : CHECKOUT_PRODUCTS.box50;
    setSelectedProduct(validProduct);
    setIsCheckoutOpen(true);
  };

  const handleCloseCheckout = () => {
    setIsCheckoutOpen(false);
  };

  return (
    <main className="min-h-screen bg-[#0A0E14] text-[#FFFDF5] selection:bg-[#FFB703] selection:text-black">
      <HomeJsonLd />
      <ViewContentTracker
        contentName={CHECKOUT_PRODUCTS.box50.name}
        contentIds={[CHECKOUT_PRODUCTS.box50.id, CHECKOUT_PRODUCTS.box100.id]}
        value={CATALOG_PRICES.box50Price}
      />
      <Navbar onOpenCheckout={handleOpenCheckout} />
      <Hero onOpenCheckout={handleOpenCheckout} />
      <PartyCalculator onOpenCheckout={handleOpenCheckout} />
      <ProductAnatomy />
      <PricingBundles onOpenCheckout={handleOpenCheckout} />
      <Testimonials />
      <FaqSection />
      <Footer />
      <StickyMobileBar onOpenCheckout={handleOpenCheckout} />
      {/* Home keeps the full multi-product cart */}
      <CheckoutModal
        isOpen={isCheckoutOpen}
        onClose={handleCloseCheckout}
        product={selectedProduct}
        catalog="all"
      />
    </main>
  );
}
