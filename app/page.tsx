"use client";

import React, { useState } from "react";
import { Navbar } from "@/components/Navbar";
import { HeroSection } from "@/components/HeroSection";
import { ProductCollections } from "@/components/ProductCollections";
import { VisualGallery } from "@/components/VisualGallery";
import { AboutSection } from "@/components/AboutSection";
import { PromoBanner } from "@/components/PromoBanner";
import { ContactSection } from "@/components/ContactSection";
import { Footer } from "@/components/Footer";
import { FloatingWhatsApp } from "@/components/FloatingWhatsApp";

import { PRODUCT_COLLECTIONS } from "@/lib/data";

export default function HomePage() {
  const [selectedProduct, setSelectedProduct] = useState<string>(
    PRODUCT_COLLECTIONS[0].title
  );

  return (
    <div className="relative min-h-screen flex flex-col bg-ivory text-charcoal overflow-x-clip">
      <Navbar />
      <main className="flex-1">
        <HeroSection />
        <ProductCollections onSelectProduct={setSelectedProduct} />
        <VisualGallery />
        <AboutSection />
        <PromoBanner />
        <ContactSection
          selectedProduct={selectedProduct}
          onSelectProduct={setSelectedProduct}
        />
      </main>
      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}
