"use client";

import React, { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { Expand, X } from "lucide-react";
import { GALLERY_ITEMS, type GalleryItem } from "@/lib/data";

const CATEGORIES = ["All", "Curtains", "Blinds", "Textures"] as const;

export function VisualGallery() {
  const [activeFilter, setActiveFilter] =
    useState<(typeof CATEGORIES)[number]>("All");
  const [lightboxItem, setLightboxItem] = useState<GalleryItem | null>(null);

  const filteredItems =
    activeFilter === "All"
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.category === activeFilter);

  return (
    <section
      id="gallery"
      className="relative bg-ivory-soft py-20 sm:py-28 px-5 sm:px-8 lg:px-10 border-y border-champagne/20"
    >
      <div className="mx-auto max-w-7xl">
        {/* Header & Category Tabs */}
        <motion.div
          initial={{ opacity: 1, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{ duration: 0.55 }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12"
        >
          <div>
            <p className="font-nav text-[11px] font-semibold uppercase tracking-[0.28em] text-taupe mb-3">
              Visual Lookbook
            </p>
            <h2 className="font-heading text-4xl sm:text-5xl font-medium leading-tight text-sage">
              Spaces Dressed in Daylight
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Filter gallery by category"
            className="flex flex-wrap items-center gap-2"
          >
            {CATEGORIES.map((category) => {
              const isActive = activeFilter === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveFilter(category)}
                  className={`rounded-full px-5 py-2 font-nav text-[11px] font-semibold uppercase tracking-[0.16em] transition-all duration-300 ${
                    isActive
                      ? "bg-sage text-ivory shadow-sm"
                      : "bg-ivory text-charcoal/75 border border-taupe/25 hover:border-champagne hover:text-sage"
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </motion.div>

        {/* Masonry Gallery */}
        <div className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6">
          {filteredItems.map((item, idx) => {
            const heightClass =
              item.aspect === "tall"
                ? "aspect-[3/4]"
                : item.aspect === "wide"
                  ? "aspect-[4/3]"
                  : "aspect-square";

            return (
              <motion.figure
                key={item.id}
                initial={{ opacity: 1, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.05 }}
                transition={{
                  duration: 0.45,
                  delay: (idx % 3) * 0.04,
                  ease: [0.22, 1, 0.36, 1],
                }}
                onClick={() => setLightboxItem(item)}
                className="group relative break-inside-avoid cursor-pointer overflow-hidden rounded-2xl bg-sage-deep/10 shadow-[0_12px_32px_rgba(48,47,43,0.06)]"
              >
                <div className={`relative w-full ${heightClass} overflow-hidden`}>
                  <Image
                    src={item.image}
                    alt={item.alt}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-charcoal/80 via-charcoal/10 to-transparent opacity-60 transition-opacity duration-500 group-hover:opacity-90" />

                  {/* Top right zoom badge */}
                  <span className="absolute top-4 right-4 flex h-9 w-9 items-center justify-center rounded-full bg-ivory/90 text-sage opacity-0 backdrop-blur-sm transition-all duration-300 group-hover:opacity-100">
                    <Expand className="h-4 w-4" />
                  </span>

                  <figcaption className="absolute inset-x-0 bottom-0 p-5">
                    <span className="font-nav text-[10px] font-semibold uppercase tracking-[0.22em] text-champagne-light block mb-1">
                      {item.category}
                    </span>
                    <h3 className="font-heading text-2xl sm:text-[26px] font-medium text-ivory">
                      {item.title}
                    </h3>
                  </figcaption>
                </div>
              </motion.figure>
            );
          })}
        </div>
      </div>

      {/* Editorial Lightbox Modal */}
      <AnimatePresence>
        {lightboxItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightboxItem(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-charcoal/90 p-4 sm:p-8 backdrop-blur-md"
          >
            <motion.div
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.94, opacity: 0 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-4xl overflow-hidden rounded-2xl bg-ivory shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setLightboxItem(null)}
                aria-label="Close lightbox"
                className="absolute top-4 right-4 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-charcoal/75 text-ivory transition-colors hover:bg-sage"
              >
                <X className="h-5 w-5" />
              </button>

              <div className="relative aspect-[4/3] w-full bg-charcoal">
                <Image
                  src={lightboxItem.image}
                  alt={lightboxItem.alt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 900px"
                  className="object-contain"
                />
              </div>

              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 px-6 py-4 bg-ivory border-t border-champagne/25">
                <div>
                  <span className="font-nav text-[10px] font-semibold uppercase tracking-[0.22em] text-taupe">
                    {lightboxItem.category}
                  </span>
                  <h4 className="font-heading text-2xl font-medium text-sage">
                    {lightboxItem.title}
                  </h4>
                </div>
                <p className="font-body text-xs text-charcoal/70 max-w-sm">
                  {lightboxItem.alt}
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
