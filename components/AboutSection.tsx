"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { Compass, Layers, Sparkles, SwatchBook } from "lucide-react";
import { WHY_CHOOSE_US } from "@/lib/data";

const PILLAR_ICONS = [Sparkles, SwatchBook, Layers, Compass];

export function AboutSection() {
  return (
    <section
      id="about"
      className="bg-ivory py-20 sm:py-28 px-5 sm:px-8 lg:px-10 overflow-hidden"
    >
      <div className="mx-auto max-w-7xl">
        {/* Split Editorial Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
          {/* Large Interior Photograph */}
          <motion.div
            initial={{ opacity: 1, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7"
          >
            <div className="relative aspect-[4/3] sm:aspect-[16/13] w-full overflow-hidden rounded-2xl shadow-[0_20px_50px_rgba(48,47,43,0.1)]">
              <Image
                src="/images/living-white-curtains.jpg"
                alt="Luxury contemporary living space framed with arched floor-to-ceiling sheer drapes"
                fill
                sizes="(max-width: 1024px) 100vw, 58vw"
                className="object-cover object-center transition-transform duration-700 hover:scale-104"
              />
            </div>
          </motion.div>

          {/* Minimal Professional Introduction */}
          <motion.div
            initial={{ opacity: 1, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.6, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5"
          >
            <p className="font-nav text-[11px] font-semibold uppercase tracking-[0.28em] text-taupe mb-4">
              Our Studio Philosophy
            </p>
            <h2 className="font-heading text-4xl sm:text-5xl font-medium leading-[1.08] text-sage">
              Details That Make Every Space Beautiful.
            </h2>

            <div className="mt-6 h-[1px] w-16 bg-champagne" />

            <p className="mt-6 font-body text-sm sm:text-base font-light leading-relaxed text-charcoal/80">
              At Amazing Curtains &amp; Blinds, we dress windows with calm
              precision—pairing timeless fabrics, architectural blinds, and
              tailored proportions for homes and interiors across Ludhiana.
            </p>
            <p className="mt-4 font-body text-sm sm:text-base font-light leading-relaxed text-charcoal/80">
              Every drape, sheer layer, and blind is thoughtfully selected to
              balance daylight, privacy, and warm tactile harmony.
            </p>

            <div className="mt-8 flex items-center gap-4">
              <a
                href="#contact"
                className="inline-flex items-center rounded-full bg-sage px-7 py-3.5 font-nav text-xs font-semibold uppercase tracking-[0.18em] text-ivory transition-colors duration-300 hover:bg-sage-deep"
              >
                Visit Our Showroom
              </a>
            </div>
          </motion.div>
        </div>

        {/* Why Choose Us — Four Minimal Feature Blocks */}
        <div className="mt-20 pt-16 border-t border-champagne/30">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
            {WHY_CHOOSE_US.map((item, idx) => {
              const Icon = PILLAR_ICONS[idx];
              return (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 1, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.1 }}
                  transition={{
                    duration: 0.5,
                    delay: idx * 0.05,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="rounded-2xl bg-ivory-soft p-6 sm:p-7 border border-champagne/20 transition-all duration-300 hover:border-champagne/60 hover:shadow-[0_12px_30px_rgba(48,47,43,0.05)]"
                >
                  <div className="mb-5 inline-flex h-11 w-11 items-center justify-center rounded-full bg-sage/10 text-sage">
                    <Icon className="h-5 w-5" strokeWidth={1.6} />
                  </div>
                  <h3 className="font-heading text-2xl sm:text-[26px] font-medium text-sage">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 font-body text-xs sm:text-sm font-light leading-relaxed text-charcoal/75">
                    {item.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
