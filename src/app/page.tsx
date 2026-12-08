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
import { HomeJsonLd } from "@/components/aeo/JsonLd";
import {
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
      {/* Navigation */}
      <Navbar onOpenCheckout={handleOpenCheckout} />

      {/* Hero Section */}
      <Hero onOpenCheckout={handleOpenCheckout} />

      {/* Signature: Party Guests & Cost Math Calculator */}
      <PartyCalculator onOpenCheckout={handleOpenCheckout} />

      {/* Quality, Zero Leaks & 6 Min Prep */}
      <ProductAnatomy />

      {/* Public pricing: tequeños packs (50/100) + queso llanero */}
      <PricingBundles onOpenCheckout={handleOpenCheckout} />

      {/* Social Proof & Customer Reviews */}
      <Testimonials />

      {/* Frequently Asked Questions */}
      <FaqSection />

      {/* Footer */}
      <Footer />

      {/* Persistent Bottom Bar for Mobile Viewports */}
      <StickyMobileBar onOpenCheckout={handleOpenCheckout} />

      {/* Checkout & Order Registration Modal */}
      <CheckoutModal
        isOpen={isCheckoutOpen}
        onClose={handleCloseCheckout}
        product={selectedProduct}
      />
    </main>
  );
}
