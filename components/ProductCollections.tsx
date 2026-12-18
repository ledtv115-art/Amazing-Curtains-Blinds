"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowUpRight, MessageCircle } from "lucide-react";
import {
  buildWhatsAppProductLink,
  PRODUCT_COLLECTIONS,
  type ProductCollection,
} from "@/lib/data";

interface ProductCollectionsProps {
  onSelectProduct?: (productTitle: string) => void;
}

export function ProductCollections({
  onSelectProduct,
}: ProductCollectionsProps) {
  const handleEnquireForm = (product: ProductCollection) => {
    if (onSelectProduct) {
      onSelectProduct(product.title);
    }
    const contactEl = document.getElementById("contact");
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section
      id="products"
      className="relative bg-ivory py-20 sm:py-28 px-5 sm:px-8 lg:px-10"
    >
      <div className="mx-auto max-w-7xl">
        {/* Minimal Editorial Section Header */}
        <motion.div
          initial={{ opacity: 1, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{ duration: 0.55 }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14"
        >
          <div>
            <p className="font-nav text-[11px] font-semibold uppercase tracking-[0.28em] text-taupe mb-3">
              Curated Collections
            </p>
            <h2 className="font-heading text-4xl sm:text-5xl font-medium leading-tight text-sage">
              Drapery &amp; Architectural Blinds
            </h2>
          </div>
          <p className="max-w-md font-body text-sm font-light leading-relaxed text-charcoal/75">
            Tailored window coverings crafted to soften natural light, frame
            your architecture, and elevate every room.
          </p>
        </motion.div>

        {/* Large Image-Based Product Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-7">
          {PRODUCT_COLLECTIONS.map((product, index) => (
            <motion.article
              key={product.id}
              initial={{ opacity: 1, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.05 }}
              transition={{
                duration: 0.5,
                delay: (index % 4) * 0.05,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="group relative flex flex-col overflow-hidden rounded-2xl bg-ivory-soft shadow-[0_12px_36px_rgba(48,47,43,0.06)] border border-champagne/20"
            >
              {/* Tall editorial visual container */}
              <div className="relative aspect-[3/4] w-full overflow-hidden bg-sage-deep/10">
                <Image
                  src={product.image}
                  alt={product.alt}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
                />
                {/* Rich bottom scrim for crisp title & subtitle legibility over bright fabrics */}
                <div className="absolute inset-0 bg-gradient-to-t from-charcoal/90 via-charcoal/35 to-transparent opacity-90 transition-opacity duration-500 group-hover:opacity-95" />

                {/* Category pill */}
                <span className="absolute top-4 left-4 rounded-full bg-ivory/90 px-3 py-1 font-nav text-[10px] font-semibold uppercase tracking-[0.18em] text-sage backdrop-blur-sm">
                  {product.category}
                </span>

                {/* Bottom Overlay Title & Actions */}
                <div className="absolute inset-x-0 bottom-0 p-5 flex flex-col">
                  <p className="font-nav text-[10px] uppercase tracking-[0.2em] text-champagne-light mb-1">
                    {product.subtitle}
                  </p>
                  <h3 className="font-heading text-2xl sm:text-[28px] font-medium text-ivory leading-snug">
                    {product.title}
                  </h3>

                  <div className="mt-4 flex items-center gap-2 pt-3 border-t border-ivory/15">
                    <a
                      href={buildWhatsAppProductLink(product.title)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-full bg-champagne px-3.5 py-2 font-nav text-[10px] font-semibold uppercase tracking-[0.14em] text-charcoal transition-colors duration-300 hover:bg-ivory"
                    >
                      <MessageCircle className="h-3.5 w-3.5" />
                      <span>WhatsApp</span>
                    </a>
                    <button
                      type="button"
                      onClick={() => handleEnquireForm(product)}
                      aria-label={`Enquire about ${product.title}`}
                      className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-ivory/40 text-ivory transition-colors duration-300 hover:border-champagne hover:bg-sage"
                    >
                      <ArrowUpRight className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
